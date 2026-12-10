/**
 * EPO Open Patent Services (OPS) client — server-side only.
 *
 * Free as a non-paying user (registration 52399, approved 2026-12-06):
 * register at https://developers.epo.org/home-page, define an app, and set
 * EPO_OPS_CONSUMER_KEY / EPO_OPS_CONSUMER_SECRET (Vercel, Preview +
 * Production). Free tier is 4 GB/week of response data; bibliographic
 * search responses are small, so a 20-result search is far inside quota.
 *
 * Auth: POST https://ops.epo.org/3.2/auth/accesstoken with HTTP Basic
 * base64(key:secret) and a form body grant_type=client_credentials.
 * Returns { access_token, expires_in } — the token lives ~1200 s and is
 * cached in-process, refreshed 60 s before expiry (never one token per
 * search, never written to disk).
 *
 * Search: GET https://ops.epo.org/3.2/rest-services/published-data/
 * search/biblio?q=<CQL> with Bearer auth and X-OPS-Range: 1-20.
 * CQL is a title/abstract phrase search: ta="<query>". The /biblio
 * variant returns full bibliographic data per hit, so no second fetch
 * per patent is needed. Accept: application/json is requested; OPS
 * answers in BadgerFish JSON (text values wrapped in { $: ... },
 * attributes as @attr). If OPS answers XML anyway, the XML shape is
 * parsed as a fallback.
 *
 * The client never throws out of the search path: auth failure, 4xx/5xx,
 * timeout, quota (429/403) and malformed responses all degrade to
 * { source: "EPO OPS", ok: false, error, count: 0 } so the unified
 * search still returns Google Patents + paper results. One retry (1 s
 * delay) on 429/5xx; a 401 on search refreshes the token once and
 * retries the search once.
 *
 * Never called from the browser and never exposes the secret: the
 * consumer secret is only ever sent to ops.epo.org as a Basic auth
 * header, and credentials are read from process.env only.
 */

import type { PatentItem, SourceStatus } from "./unified-search";

export const EPO_OPS_MAX_RESULTS = 20;

const EPO_OPS_AUTH_URL = "https://ops.epo.org/3.2/auth/accesstoken";
const EPO_OPS_SEARCH_BASE = "https://ops.epo.org/3.2/rest-services/published-data/search/biblio";
const EPO_OPS_TIMEOUT_MS = 10000;
const EPO_OPS_RETRY_DELAY_MS = 1000;
/** Refresh the token this far before its stated expiry. */
const TOKEN_REFRESH_MARGIN_MS = 60 * 1000;

type OpsFetch = typeof fetch;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function cleanText(value: unknown, max = 300): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Normalise a value that OPS returns as either one object or a list. */
function asList(value: unknown): unknown[] {
  if (value === undefined || value === null) return [];
  return Array.isArray(value) ? value : [value];
}

/**
 * BadgerFish text: a plain string, { $: "..." }, or a nested wrapper such
 * as { name: { $: "..." } }. Returns the first text found, or "".
 */
function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) {
    for (const entry of value) {
      const text = textOf(entry);
      if (text) return text;
    }
    return "";
  }
  if (isRecord(value)) {
    if (typeof value.$ === "string") return value.$;
    if (value.name !== undefined) return textOf(value.name);
    return "";
  }
  return "";
}

/** OPS dates are YYYYMMDD; normalise to YYYY-MM-DD (pass ISO through). */
function normalizeOpsDate(value: unknown): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return trimmed.slice(0, 10);
  const match = /^(\d{4})(\d{2})(\d{2})/.exec(trimmed);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : "";
}

/* ---------------- CQL + URLs ---------------- */

/**
 * Title/abstract phrase search. Embedded backslashes and double quotes
 * are CQL-escaped so a user query can never break out of the phrase.
 */
import { exactDate } from "./publication-cutoff.ts";

export function buildEpoCql(query: string, cutoff?: string): string {
  const escaped = query.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const phrase = `ta="${escaped}"`;
  return cutoff && exactDate(cutoff) ? `${phrase} AND pd <= "${cutoff.replace(/-/g, "")}" AND pd > "00000000"` : phrase;
}

export function epoOpsSearchUrl(query: string, cutoff?: string): URL {
  const url = new URL(EPO_OPS_SEARCH_BASE);
  url.searchParams.set("q", buildEpoCql(query, cutoff));
  return url;
}

/**
 * Stable per-publication link. Espacenet has no public API, but its
 * publicationDetails/biblio deep link (CC + NR + KC) is the long-standing
 * stable form for a single publication, unlike the family-search URL
 * which depends on the current UI routing.
 */
export function buildEpoOpsPublicationUrl(country: string, docNumber: string, kind: string): string {
  const params = new URLSearchParams({ CC: country, NR: docNumber, KC: kind, FT: "D" });
  return `https://worldwide.espacenet.com/publicationDetails/biblio?${params.toString()}`;
}

/** Same three detail link-outs every patent source carries. */
function epoLinkouts(publicationNumber: string): PatentItem["linkouts"] {
  const bare = publicationNumber.replace(/[/\s]/g, "");
  return {
    googlePatents: `https://patents.google.com/patent/${bare}/en`,
    patentscope: `https://patentscope.wipo.int/search/en/detail.jsf?docId=${encodeURIComponent(bare)}`,
    espacenet: `https://worldwide.espacenet.com/patent/search?q=${encodeURIComponent(publicationNumber)}`,
  };
}

/* ---------------- BadgerFish JSON parsing ---------------- */

type OpsDocId = { country: string; docNumber: string; kind: string; date: string; docdb: boolean };

function parseDocId(value: unknown): OpsDocId | null {
  if (!isRecord(value)) return null;
  const country = cleanText(value["@country"], 10);
  const docNumber = cleanText(value["@doc-number"], 40);
  if (!country || !docNumber) return null;
  return {
    country,
    docNumber,
    kind: cleanText(value["@kind"], 10),
    date: normalizeOpsDate(value["@date"]),
    docdb: value["@document-id-type"] === "docdb",
  };
}

function pickTitle(value: unknown): string {
  const entries = asList(value);
  for (const entry of entries) {
    if (isRecord(entry) && entry["@lang"] === "en") {
      const title = cleanText(textOf(entry), 300);
      if (title) return title;
    }
  }
  for (const entry of entries) {
    const title = cleanText(textOf(entry), 300);
    if (title) return title;
  }
  return "";
}

/** Abstract: { p: { $ } | [{ $ }] } or { $ } or a plain string. */
function pickAbstract(value: unknown): string {
  const parts: string[] = [];
  const collect = (node: unknown): void => {
    if (typeof node === "string") {
      if (node.trim()) parts.push(node.trim());
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(collect);
      return;
    }
    if (isRecord(node)) {
      if (typeof node.$ === "string") {
        if (node.$.trim()) parts.push(node.$.trim());
        return;
      }
      if (node.p !== undefined) collect(node.p);
    }
  };
  collect(value);
  return cleanText(parts.join(" "), 1400);
}

/**
 * Applicant / inventor names. Entries come in several @data-format
 * variants (docdb, epodoc, original); epodoc gives the cleanest names,
 * so it wins, and duplicates across formats are dropped.
 */
function partyNames(list: unknown, nameKey: string): string[] {
  const scored = asList(list).map((entry) => {
    if (!isRecord(entry)) return { name: "", preferred: false };
    return { name: cleanText(textOf(entry[nameKey]), 200), preferred: entry["@data-format"] === "epodoc" };
  });
  const seen = new Set<string>();
  const names: string[] = [];
  for (const { name } of [...scored].sort((a, b) => Number(b.preferred) - Number(a.preferred))) {
    if (name && !seen.has(name.toLowerCase())) {
      seen.add(name.toLowerCase());
      names.push(name);
    }
  }
  return names;
}

function parseClassifications(value: unknown): { ipc: string[]; cpc: string[] } {
  const ipc: string[] = [];
  const cpc: string[] = [];
  for (const entry of asList(value)) {
    if (!isRecord(entry)) continue;
    const schemeNode = entry["classification-scheme"];
    const scheme = (textOf(schemeNode) || (isRecord(schemeNode) ? cleanText(schemeNode["@scheme"], 10) : "")).toUpperCase();
    const symbol = cleanText(textOf(entry["classification-symbol"]), 40) || buildClassificationSymbol(entry);
    if (!symbol) continue;
    if (scheme === "CPC" || scheme === "CPCI") cpc.push(symbol);
    else if (scheme === "IPC" || scheme === "IPCR") ipc.push(symbol);
  }
  const dedupe = (list: string[]): string[] => [...new Set(list)];
  return { ipc: dedupe(ipc), cpc: dedupe(cpc) };
}

function buildClassificationSymbol(entry: Record<string, unknown>): string {
  const section = textOf(entry.section);
  const klass = textOf(entry.class);
  const subclass = textOf(entry.subclass);
  const mainGroup = textOf(entry["main-group"]);
  const subgroup = textOf(entry.subgroup);
  if (!section || !klass || !subclass) return "";
  const base = `${section}${klass}${subclass}${mainGroup}`;
  return subgroup ? `${base}/${subgroup}` : base;
}

function relevanceFor(index: number): number {
  return Math.max(0.5, Math.round((1 - index * 0.05) * 100) / 100);
}

function docToPatent(doc: unknown, index: number): PatentItem | null {
  if (!isRecord(doc)) return null;
  const biblio = isRecord(doc["bibliographic-data"]) ? doc["bibliographic-data"] : null;
  const pubRef = biblio && isRecord(biblio["publication-reference"]) ? biblio["publication-reference"] : null;
  const pubIds = pubRef ? asList(pubRef["document-id"]).map(parseDocId).filter((d): d is OpsDocId => d !== null) : [];
  const pubId = pubIds.find((d) => d.docdb) ?? pubIds[0] ?? null;
  const fallbackId = parseDocId({ "@country": doc["@country"], "@doc-number": doc["@doc-number"], "@kind": doc["@kind"] });
  const chosen = pubId ?? fallbackId;
  if (!chosen) return null;
  const publicationNumber = `${chosen.country}${chosen.docNumber}${chosen.kind}`;
  const title = biblio ? pickTitle(biblio["invention-title"]) : "";
  if (!title) return null;

  const appRef = biblio && isRecord(biblio["application-reference"]) ? biblio["application-reference"] : null;
  const appIds = appRef ? asList(appRef["document-id"]).map(parseDocId).filter((d): d is OpsDocId => d !== null) : [];
  const priorityClaims = biblio && isRecord(biblio["priority-claims"]) ? biblio["priority-claims"] : null;
  const claims = priorityClaims ? asList(priorityClaims["priority-claim"]) : [];
  let priority: string | null = null;
  for (const claim of claims) {
    if (!isRecord(claim)) continue;
    const claimIds = asList(claim["document-id"]).map(parseDocId).filter((d): d is OpsDocId => d !== null);
    if (claimIds[0]?.date) {
      priority = claimIds[0].date;
      break;
    }
  }
  const publication = chosen.date || null;
  const parties = biblio && isRecord(biblio.parties) ? biblio.parties : null;
  const applicantList = parties
    ? (isRecord(parties.applicants) ? parties.applicants.applicant : parties.applicants)
    : undefined;
  const inventorList = parties
    ? (isRecord(parties.inventors) ? parties.inventors.inventor : parties.inventors)
    : undefined;
  const applicants = partyNames(applicantList, "applicant-name");
  const classifications = biblio ? parseClassifications(
    isRecord(biblio["patent-classifications"]) ? biblio["patent-classifications"]["patent-classification"] : undefined,
  ) : { ipc: [], cpc: [] };
  const abstract = biblio ? pickAbstract(biblio.abstract) || pickAbstract(doc.abstract) : "";

  return {
    id: publicationNumber,
    type: "patent",
    source: "EPO OPS",
    publication_number: publicationNumber,
    title,
    abstract,
    inventors: partyNames(inventorList, "inventor-name"),
    assignee: applicants[0] ?? null,
    dates: {
      priority,
      filing: appIds[0]?.date || null,
      publication,
      // A granted (kind B) publication's publication date is its grant date.
      grant: chosen.kind.startsWith("B") ? publication : null,
    },
    classifications,
    url: buildEpoOpsPublicationUrl(chosen.country, chosen.docNumber, chosen.kind),
    linkouts: epoLinkouts(publicationNumber),
    rights: "EPO OPS bibliographic record (free non-paying tier)",
    last_checked: new Date().toISOString(),
    relevance: relevanceFor(index),
    evidence: "sourced",
  };
}

/**
 * Parse an OPS biblio-search JSON payload (BadgerFish). Returns [] when
 * the envelope is present but holds no usable documents; never throws.
 */
export function parseEpoOpsBiblio(payload: unknown): PatentItem[] {
  if (!isRecord(payload)) return [];
  const root = payload["ops:world-patent-data"];
  if (!isRecord(root)) return [];
  const search = root["ops:biblio-search"];
  if (!isRecord(search)) return [];
  const result = search["ops:search-result"];
  if (!isRecord(result)) return [];
  const items: PatentItem[] = [];
  for (const wrapper of asList(result["exchange-documents"])) {
    if (!isRecord(wrapper)) continue;
    const docs = asList(wrapper["exchange-document"]);
    const doc = docs.find((d) => isRecord(d));
    if (!doc) continue;
    const item = docToPatent(doc, items.length);
    if (item) items.push(item);
  }
  return items.slice(0, EPO_OPS_MAX_RESULTS);
}

/* ---------------- XML fallback parsing ---------------- */

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function stripXmlTags(value: string): string {
  return decodeXmlEntities(value.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function xmlAttr(attrs: string, name: string): string {
  const match = new RegExp(`${name}\\s*=\\s*"([^"]*)"`).exec(attrs);
  return match ? decodeXmlEntities(match[1]) : "";
}

function xmlTagContents(body: string, tag: string): Array<{ attrs: string; content: string }> {
  const out: Array<{ attrs: string; content: string }> = [];
  const pattern = new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, "g");
  for (const match of body.matchAll(pattern)) out.push({ attrs: match[1], content: match[2] });
  return out;
}

function xmlSection(body: string, tag: string): string {
  const found = xmlTagContents(body, tag);
  return found[0]?.content ?? "";
}

function xmlDocIds(section: string): OpsDocId[] {
  const ids: OpsDocId[] = [];
  for (const match of section.matchAll(/<document-id\b([^>]*?)\/?>/g)) {
    const parsed = parseDocId({
      "@country": xmlAttr(match[1], "country"),
      "@doc-number": xmlAttr(match[1], "doc-number"),
      "@kind": xmlAttr(match[1], "kind"),
      "@date": xmlAttr(match[1], "date"),
      "@document-id-type": xmlAttr(match[1], "document-id-type"),
    });
    if (parsed) ids.push(parsed);
  }
  return ids;
}

function xmlPartyNames(body: string, partyTag: string, nameTag: string): string[] {
  const scored: Array<{ name: string; preferred: boolean }> = [];
  for (const party of xmlTagContents(body, partyTag)) {
    const nameSection = xmlSection(party.content, nameTag);
    const name = cleanText(stripXmlTags(xmlSection(nameSection, "name") || nameSection), 200);
    if (name) scored.push({ name, preferred: xmlAttr(party.attrs, "data-format") === "epodoc" });
  }
  const seen = new Set<string>();
  const names: string[] = [];
  for (const { name } of [...scored].sort((a, b) => Number(b.preferred) - Number(a.preferred))) {
    if (!seen.has(name.toLowerCase())) {
      seen.add(name.toLowerCase());
      names.push(name);
    }
  }
  return names;
}

function xmlDocToPatent(attrs: string, body: string, index: number): PatentItem | null {
  const pubIds = xmlDocIds(xmlSection(body, "publication-reference"));
  const pubId = pubIds.find((d) => d.docdb) ?? pubIds[0] ?? null;
  const fallbackId = parseDocId({
    "@country": xmlAttr(attrs, "country"),
    "@doc-number": xmlAttr(attrs, "doc-number"),
    "@kind": xmlAttr(attrs, "kind"),
  });
  const chosen = pubId ?? fallbackId;
  if (!chosen) return null;
  const publicationNumber = `${chosen.country}${chosen.docNumber}${chosen.kind}`;
  const titles = xmlTagContents(body, "invention-title");
  const titleEntry = titles.find((t) => xmlAttr(t.attrs, "lang") === "en") ?? titles[0];
  const title = cleanText(titleEntry ? stripXmlTags(titleEntry.content) : "", 300);
  if (!title) return null;

  const appIds = xmlDocIds(xmlSection(body, "application-reference"));
  const prioritySection = xmlSection(body, "priority-claims");
  const claimIds = prioritySection ? xmlDocIds(xmlSection(prioritySection, "priority-claim")) : [];
  const publication = chosen.date || null;
  const abstractSection = xmlSection(body, "abstract");
  const abstract = cleanText(
    xmlTagContents(abstractSection, "p").map((p) => stripXmlTags(p.content)).join(" ") ||
      stripXmlTags(abstractSection),
    1400,
  );
  const applicants = xmlPartyNames(body, "applicant", "applicant-name");
  const ipc: string[] = [];
  const cpc: string[] = [];
  for (const entry of xmlTagContents(body, "patent-classification")) {
    const schemeTag = /<classification-scheme\b([^>]*?)\/?>/.exec(entry.content);
    const scheme = xmlAttr(schemeTag?.[1] ?? "", "scheme").toUpperCase();
    const symbolMatch = /<classification-symbol>([\s\S]*?)<\/classification-symbol>/.exec(entry.content);
    const symbol = cleanText(symbolMatch ? stripXmlTags(symbolMatch[1]) : "", 40) ||
      cleanText(
        [
          stripXmlTags(xmlSection(entry.content, "section")),
          stripXmlTags(xmlSection(entry.content, "class")),
          stripXmlTags(xmlSection(entry.content, "subclass")),
          stripXmlTags(xmlSection(entry.content, "main-group")),
        ].join("") +
          (stripXmlTags(xmlSection(entry.content, "subgroup"))
            ? `/${stripXmlTags(xmlSection(entry.content, "subgroup"))}`
            : ""),
        40,
      );
    if (!symbol) continue;
    if (scheme === "CPC" || scheme === "CPCI") cpc.push(symbol);
    else if (scheme === "IPC" || scheme === "IPCR") ipc.push(symbol);
  }

  return {
    id: publicationNumber,
    type: "patent",
    source: "EPO OPS",
    publication_number: publicationNumber,
    title,
    abstract,
    inventors: xmlPartyNames(body, "inventor", "inventor-name"),
    assignee: applicants[0] ?? null,
    dates: {
      priority: claimIds[0]?.date || null,
      filing: appIds[0]?.date || null,
      publication,
      grant: chosen.kind.startsWith("B") ? publication : null,
    },
    classifications: { ipc: [...new Set(ipc)], cpc: [...new Set(cpc)] },
    url: buildEpoOpsPublicationUrl(chosen.country, chosen.docNumber, chosen.kind),
    linkouts: epoLinkouts(publicationNumber),
    rights: "EPO OPS bibliographic record (free non-paying tier)",
    last_checked: new Date().toISOString(),
    relevance: relevanceFor(index),
    evidence: "sourced",
  };
}

/**
 * Parse an OPS biblio-search XML payload (used when OPS answers XML
 * despite Accept: application/json). Same record shape as the JSON
 * parser; never throws.
 */
export function parseEpoOpsBiblioXml(xml: string): PatentItem[] {
  const items: PatentItem[] = [];
  try {
    for (const match of xml.matchAll(/<exchange-document\b([^>]*)>([\s\S]*?)<\/exchange-document>/g)) {
      const item = xmlDocToPatent(match[1], match[2], items.length);
      if (item) items.push(item);
    }
  } catch {
    return items;
  }
  return items.slice(0, EPO_OPS_MAX_RESULTS);
}

/* ---------------- auth (token cached in-process) ---------------- */

function readCredentials(): { key: string; secret: string } | null {
  const key = process.env.EPO_OPS_CONSUMER_KEY;
  const secret = process.env.EPO_OPS_CONSUMER_SECRET;
  if (!key || !secret) return null;
  return { key, secret };
}

let cachedToken: { token: string; expiresAt: number } | null = null;
let tokenRequest: Promise<string> | null = null;

/** Test-only reset so mocked-fetch tests start with a cold token cache. */
export function resetEpoOpsTokenCache(): void {
  cachedToken = null;
  tokenRequest = null;
}

async function requestAccessToken(fetchImpl: OpsFetch): Promise<{ token: string; expiresIn: number }> {
  const creds = readCredentials();
  if (!creds) throw new Error("not_configured");
  const basic = Buffer.from(`${creds.key}:${creds.secret}`).toString("base64");
  const response = await fetchImpl(EPO_OPS_AUTH_URL, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    signal: AbortSignal.timeout(EPO_OPS_TIMEOUT_MS),
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`auth HTTP ${response.status}`);
  let payload: unknown;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error("auth malformed response");
  }
  if (!isRecord(payload) || typeof payload.access_token !== "string" || !payload.access_token) {
    throw new Error("auth malformed response");
  }
  return {
    token: payload.access_token,
    expiresIn: typeof payload.expires_in === "number" && payload.expires_in >= 0 ? payload.expires_in : 1200,
  };
}

/**
 * Cached token, refreshed 60 s before expiry. Concurrent callers share
 * one in-flight token request. One retry on 429/5xx from the auth
 * endpoint; anything else fails fast so the search degrades cleanly.
 */
async function getAccessToken(fetchImpl: OpsFetch, forceRefresh = false): Promise<string> {
  if (!forceRefresh && cachedToken && Date.now() < cachedToken.expiresAt) return cachedToken.token;
  if (forceRefresh) tokenRequest = null;
  if (!tokenRequest) {
    tokenRequest = (async () => {
      try {
        let lastError: unknown = new Error("auth failed");
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const { token, expiresIn } = await requestAccessToken(fetchImpl);
            cachedToken = { token, expiresAt: Date.now() + expiresIn * 1000 - TOKEN_REFRESH_MARGIN_MS };
            return token;
          } catch (cause) {
            lastError = cause;
            const retryable = cause instanceof Error && /auth HTTP (429|5\d\d)/.test(cause.message);
            if (retryable && attempt === 0) {
              await sleep(EPO_OPS_RETRY_DELAY_MS);
              continue;
            }
            throw cause;
          }
        }
        throw lastError;
      } finally {
        tokenRequest = null;
      }
    })();
  }
  return tokenRequest;
}

/* ---------------- search ---------------- */

function failureReason(cause: unknown): string {
  if (cause instanceof Error) {
    if (cause.name === "TimeoutError" || cause.name === "AbortError") return "upstream request timed out";
    return cause.message;
  }
  return String(cause);
}

async function fetchBiblio(query: string, token: string, fetchImpl: OpsFetch, cutoff?: string): Promise<{ ok: boolean; status: number; text: string }> {
  const response = await fetchImpl(epoOpsSearchUrl(query, cutoff), {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
      "X-OPS-Range": `1-${EPO_OPS_MAX_RESULTS}`,
    },
    signal: AbortSignal.timeout(EPO_OPS_TIMEOUT_MS),
  });
  return { ok: response.ok, status: response.status, text: await response.text() };
}

/** One search attempt, with a single retry (1 s delay) on 429/5xx. */
async function attemptSearch(query: string, token: string, fetchImpl: OpsFetch, cutoff?: string): Promise<{ ok: boolean; status: number; text: string }> {
  let last: { ok: boolean; status: number; text: string } = { ok: false, status: 0, text: "" };
  for (let attempt = 0; attempt < 2; attempt++) {
    last = await fetchBiblio(query, token, fetchImpl, cutoff);
    if (last.ok) return last;
    if ((last.status === 429 || last.status >= 500) && attempt === 0) {
      await sleep(EPO_OPS_RETRY_DELAY_MS);
      continue;
    }
    return last;
  }
  return last;
}

/**
 * Parse a biblio-search response body. JSON first (that is what was
 * requested); XML fallback when OPS answers XML anyway. Returns null
 * when the body is neither a recognisable OPS envelope nor OPS XML.
 */
function parseBiblioResponse(text: string): PatentItem[] | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  try {
    const payload: unknown = JSON.parse(trimmed);
    if (isRecord(payload) && payload["ops:world-patent-data"] !== undefined) {
      return parseEpoOpsBiblio(payload);
    }
  } catch {
    // Not JSON — fall through to the XML attempt below.
  }
  if (trimmed.includes("world-patent-data") || trimmed.includes("exchange-document")) {
    return parseEpoOpsBiblioXml(trimmed);
  }
  return null;
}

function searchErrorReason(status: number): string {
  if (status === 401) return "auth_failed: EPO OPS rejected the access token (401)";
  if (status === 403) return "quota_exceeded: EPO OPS refused the request (403) — free-tier quota may be exhausted";
  if (status === 429) return "quota_throttled: EPO OPS rate limit (429) — free-tier quota, try again shortly";
  return `upstream HTTP ${status}`;
}

/**
 * Search EPO OPS for a query. Never throws: every failure degrades to
 * { items: [], status: { source: "EPO OPS", ok: false, error, count: 0 } }.
 * `fetchImpl` exists so tests can inject a mocked fetch; production
 * always uses the global fetch.
 */
export async function searchEpoOps(
  query: string,
  fetchImpl: OpsFetch = globalThis.fetch,
  cutoff?: string,
): Promise<{ items: PatentItem[]; status: SourceStatus }> {
  if (!readCredentials()) {
    return {
      items: [],
      status: { source: "EPO OPS", ok: false, error: "not_configured: free key not registered yet — https://developers.epo.org/home-page", count: 0 },
    };
  }
  try {
    let token = await getAccessToken(fetchImpl);
    let result = await attemptSearch(query, token, fetchImpl, cutoff);
    if (result.status === 401) {
      // The token may have expired mid-flight: refresh once, retry once.
      token = await getAccessToken(fetchImpl, true);
      result = await attemptSearch(query, token, fetchImpl, cutoff);
    }
    if (!result.ok) {
      const reason = searchErrorReason(result.status);
      console.log("unified-search EPO OPS failed", result.status, reason);
      return { items: [], status: { source: "EPO OPS", ok: false, status: result.status, error: reason, count: 0 } };
    }
    const items = parseBiblioResponse(result.text);
    if (items === null) {
      console.log("unified-search EPO OPS failed", "malformed response");
      return { items: [], status: { source: "EPO OPS", ok: false, error: "malformed_response: EPO OPS returned data this client cannot parse", count: 0 } };
    }
    return { items, status: { source: "EPO OPS", ok: true, status: result.status, count: items.length } };
  } catch (cause) {
    const reason = failureReason(cause);
    console.log("unified-search EPO OPS failed", reason);
    const error = reason.startsWith("auth HTTP 401")
      ? "auth_failed: EPO OPS rejected the credentials (401) — check the consumer key/secret"
      : reason.startsWith("auth HTTP 429")
        ? "quota_throttled: EPO OPS rate limit (429) — free-tier quota, try again shortly"
        : reason.startsWith("auth HTTP 403")
          ? "quota_exceeded: EPO OPS refused the request (403) — free-tier quota may be exhausted"
          : reason.startsWith("auth HTTP")
            ? `auth_failed: EPO OPS auth unavailable (${reason})`
            : reason.startsWith("auth ")
              ? `auth_failed: ${reason}`
              : reason;
    return { items: [], status: { source: "EPO OPS", ok: false, error, count: 0 } };
  }
}
