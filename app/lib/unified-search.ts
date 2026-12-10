/**
 * Unified free-source search for Innovator (Piece 1, expanded 2026-12-04).
 *
 * Papers: OpenAlex, Crossref, Europe PMC, PubMed (E-utilities), Semantic
 * Scholar (unauthenticated graph API), arXiv (server-only Atom feed),
 * CORE (metadata search, no key). Each paper source returns up to 10
 * records; the combined deduped total is capped at PAPER_TOTAL_LIMIT (40).
 *
 * Patents: Google Patents XHR (undocumented public endpoint — cached,
 * best-effort, NEVER the sole patent dependency) and EPO OPS (free-key
 * gated; live when EPO_OPS_CONSUMER_KEY / EPO_OPS_CONSUMER_SECRET are
 * set — see app/lib/epo-ops.ts), with PATENTSCOPE / Espacenet /
 * Google Patents detail link-outs. The XHR endpoint returns
 * 10 rows per page, so pages 0-2 are fetched and deduped, capped at
 * PATENT_TOTAL_LIMIT (20). PatentsView is NOT a source: its API was
 * retired 2025-05-01 (api.patentsview.org now 301s to the USPTO Open Data
 * Portal transition guide) and its successor, the USPTO Open Data Portal /
 * PatentSearch API, needs a free API key — same key Mina is registering
 * for USPTO PatentSearch (stub below). PQAI now needs a paid/academic
 * token; Lens needs a key and is excluded by the blueprint.
 *
 * Hard rules (see docs/wipo-patentscope-integration.md and the project
 * blueprint): never scrape Google Scholar (no official API), PATENTSCOPE
 * search, Espacenet, or Lens. Never invent citations — every record comes
 * from a live upstream response and carries its source URL.
 *
 * No source here needs a paid key. EPO OPS is free-key gated and live
 * when its env vars are set (app/lib/epo-ops.ts); USPTO PatentSearch is
 * still a clean, env-var-gated stub below until Mina registers the free
 * key (see usptoStatus).
 */

import { searchEpoOps } from "./epo-ops.ts";
import { classifyPublication, crossrefParts, nextDate, publicationWindow, pubmedDate } from "./publication-cutoff.ts";

export type SourceStatus = {
  source: string;
  ok: boolean;
  status?: number;
  error?: string;
  count: number;
  partial?: boolean;
};

export type PaperItem = {
  id: string;
  type: "paper";
  source: string;
  doi: string | null;
  title: string;
  abstract: string;
  authors: string[];
  year: number | null;
  publicationDate?: string | null;
  venue: string;
  url: string;
  rights: string;
  last_checked: string;
  relevance: number;
  evidence: "sourced";
};

export type PatentLinkouts = {
  googlePatents: string;
  patentscope: string;
  espacenet: string;
};

export type PatentItem = {
  id: string;
  type: "patent";
  source: "Google Patents" | "EPO OPS";
  publication_number: string;
  title: string;
  abstract: string;
  inventors: string[];
  assignee: string | null;
  dates: { priority: string | null; filing: string | null; publication: string | null; grant: string | null };
  classifications: { ipc: string[]; cpc: string[] };
  url: string;
  linkouts: PatentLinkouts;
  rights: string;
  last_checked: string;
  relevance: number;
  evidence: "sourced";
};

const UA = { Accept: "application/json", "User-Agent": "Innovator research studio" };
const NOW = () => new Date().toISOString();

// Result limits (raised 2026-12-04 — Mina asked for much more coverage).
// Papers: 7 sources x 10 each, combined deduped cap 40 (was 6 each / 14).
// Patents: Google Patents XHR paginated (10 rows/page x 3 pages), cap 20
// (was page 0 only / 8). The app runs in a container (no 10s serverless
// cap); all sources fetch in parallel under the 20s/15s race caps below,
// and every source stays inside its free quota.
export const PAPER_PER_SOURCE_LIMIT = 10;
export const PAPER_TOTAL_LIMIT = 40;
export const PATENT_TOTAL_LIMIT = 20;
export const GOOGLE_PATENTS_MAX_PAGES = 3;

export function clean(value: unknown, max = 300): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/&hellip;|&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

function relevanceFor(index: number): number {
  return Math.max(0.5, Math.round((1 - index * 0.05) * 100) / 100);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

type FetchOutcome = { ok: boolean; status?: number; error?: string; text: string };

async function fetchText(url: URL | string, timeoutMs = 9000, attempt = 0, maxAttempts = 2): Promise<FetchOutcome> {
  try {
    const response = await fetch(url, { headers: UA, signal: AbortSignal.timeout(timeoutMs) });
    const text = await response.text();
    if (!response.ok) {
      if ((response.status === 429 || response.status >= 500) && attempt + 1 < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return fetchText(url, timeoutMs, attempt + 1, maxAttempts);
      }
      return { ok: false, status: response.status, error: `upstream HTTP ${response.status}`, text: "" };
    }
    return { ok: true, status: response.status, text };
  } catch (cause) {
    const message = cause instanceof Error && ["TimeoutError", "AbortError"].includes(cause.name)
      ? "upstream request timed out" : "upstream request failed";
    if (attempt + 1 < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return fetchText(url, timeoutMs, attempt + 1, maxAttempts);
    }
    return { ok: false, error: message, text: "" };
  }
}

function parseJson(text: string): Record<string, unknown> | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return isRecord(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function reconstructAbstract(index: unknown, max = 1400): string {
  if (!isRecord(index)) return "";
  const positions: Array<[number, string]> = [];
  for (const [word, places] of Object.entries(index)) {
    if (!Array.isArray(places)) continue;
    for (const place of places) if (typeof place === "number") positions.push([place, word]);
  }
  positions.sort((a, b) => a[0] - b[0]);
  return positions.map(([, word]) => word).join(" ").slice(0, max);
}

/* ---------------- papers ---------------- */

async function openAlex(query: string, cutoff?: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  const url = new URL("https://api.openalex.org/works");
  url.searchParams.set("search", query);
  url.searchParams.set("per-page", String(PAPER_PER_SOURCE_LIMIT));
  url.searchParams.set("select", "id,title,publication_year,publication_date,authorships,primary_location,doi,cited_by_count,abstract_inverted_index");
  if (cutoff) url.searchParams.set("filter", `to_publication_date:${cutoff}`);
  // Optional free key (email registration, no payment) raises the shared
  // daily budget 10x. Without it the shared keyless budget can be exhausted
  // (HTTP 429) — that is reported, not hidden. Key is set as
  // OPENALEX_API_KEY in Vercel (Production + Preview) since 2026-12-04.
  const key = process.env.OPENALEX_API_KEY;
  if (key) url.searchParams.set("api_key", key);
  const out = await fetchText(url);
  if (!out.ok) {
    console.log("unified-search OpenAlex failed", out.status ?? "", out.error ?? "");
    return { items: [], status: { source: "OpenAlex", ok: false, status: out.status, error: out.error ?? "OpenAlex request failed", count: 0 } };
  }
  const payload = parseJson(out.text);
  const rows = Array.isArray(payload?.results) ? (payload.results as Array<Record<string, unknown>>) : [];
  const items = rows.flatMap((row, index) => {
    const location = isRecord(row.primary_location) ? row.primary_location : null;
    const source = location && isRecord(location.source) ? location.source : null;
    const authorships = Array.isArray(row.authorships) ? row.authorships : [];
    const authors = authorships.slice(0, 4).map((item) => {
      const rec = isRecord(item) ? item : null;
      const author = rec && isRecord(rec.author) ? rec.author : null;
      return clean(author?.display_name, 120);
    }).filter(Boolean);
    const title = clean(row.title, 300);
    const urlValue = clean(location?.landing_page_url || row.id, 500);
    if (!title || !urlValue) return [];
    const doi = clean(row.doi, 200).replace("https://doi.org/", "");
    return [{
      id: clean(row.id, 300) || urlValue, type: "paper" as const, source: "OpenAlex",
      doi: doi || null, title, abstract: reconstructAbstract(row.abstract_inverted_index),
      authors, publicationDate: publicationWindow(row.publication_date)?.display ?? null, year: typeof row.publication_year === "number" ? row.publication_year : null,
      venue: clean(source?.display_name || "OpenAlex record", 160), url: urlValue,
      rights: "CC0 metadata (OpenAlex)", last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    }];
  });
  return { items, status: { source: "OpenAlex", ok: true, status: out.status, count: items.length } };
}

async function crossref(query: string, cutoff?: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  const url = new URL("https://api.crossref.org/works");
  url.searchParams.set("query", query);
  url.searchParams.set("rows", String(PAPER_PER_SOURCE_LIMIT));
  url.searchParams.set("select", "DOI,title,author,published,container-title,URL,abstract");
  if (cutoff) url.searchParams.set("filter", `until-pub-date:${cutoff}`);
  url.searchParams.set("mailto", "research@innovator.local");
  const out = await fetchText(url);
  if (!out.ok) {
    console.log("unified-search Crossref failed", out.status ?? "", out.error ?? "");
    return { items: [], status: { source: "Crossref", ok: false, status: out.status, error: out.error ?? "Crossref request failed", count: 0 } };
  }
  const payload = parseJson(out.text);
  const message = isRecord(payload?.message) ? payload.message : null;
  const rows = message && Array.isArray(message.items) ? (message.items as Array<Record<string, unknown>>) : [];
  const items = rows.flatMap((row, index) => {
    const titles = Array.isArray(row.title) ? row.title : [];
    const title = clean(titles[0], 300);
    const authors = Array.isArray(row.author) ? row.author.slice(0, 4).map((item) => {
      const author = isRecord(item) ? item : null;
      return clean(`${author?.given || ""} ${author?.family || ""}`.trim(), 120);
    }).filter(Boolean) : [];
    const date = isRecord(row.published) ? row.published : undefined;
    const parts = date && Array.isArray(date["date-parts"]) ? (date["date-parts"] as unknown[]) : [];
    const year = Array.isArray(parts[0]) && typeof parts[0][0] === "number" ? (parts[0][0] as number) : null;
    const doi = clean(row.DOI, 200);
    const urlValue = clean(row.URL || (doi ? `https://doi.org/${doi}` : ""), 500);
    if (!title || !urlValue) return [];
    return [{
      id: doi || urlValue, type: "paper" as const, source: "Crossref", doi: doi || null, title,
      abstract: clean(row.abstract, 1400), authors, year, publicationDate: crossrefParts(parts[0]),
      venue: clean(Array.isArray(row["container-title"]) ? row["container-title"][0] : "Crossref record", 160),
      url: urlValue, rights: "Crossref metadata", last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    }];
  });
  return { items, status: { source: "Crossref", ok: true, status: out.status, count: items.length } };
}

async function europePmc(query: string, cutoff?: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  const url = new URL("https://www.ebi.ac.uk/europepmc/webservices/rest/search");
  url.searchParams.set("query", cutoff ? `(${query}) AND FIRST_PDATE:[* TO ${cutoff}]` : query);
  url.searchParams.set("format", "json");
  url.searchParams.set("pageSize", String(PAPER_PER_SOURCE_LIMIT));
  url.searchParams.set("resultType", "core");
  const out = await fetchText(url, 12000);
  if (!out.ok) {
    console.log("unified-search Europe PMC failed", out.status ?? "", out.error ?? "");
    return { items: [], status: { source: "Europe PMC", ok: false, status: out.status, error: out.error ?? "Europe PMC request failed", count: 0 } };
  }
  const payload = parseJson(out.text);
  const list = isRecord(payload?.resultList) ? payload.resultList : null;
  const rows = list && Array.isArray(list.result) ? (list.result as Array<Record<string, unknown>>) : [];
  const items = rows.flatMap((row, index) => {
    const title = clean(row.title, 300);
    const doi = clean(row.doi, 200);
    const pmid = clean(row.pmid, 100);
    const urlValue = clean(row.fullTextUrlList && isRecord(row.fullTextUrlList) && Array.isArray(row.fullTextUrlList.fullTextUrl)
      ? (row.fullTextUrlList.fullTextUrl as Array<Record<string, unknown>>)[0]?.url
      : doi ? `https://doi.org/${doi}` : pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` : "", 500);
    if (!title || !urlValue) return [];
    const journal = isRecord(row.journalInfo) ? row.journalInfo : null;
    const journalTitle = journal && isRecord(journal.journal) ? journal.journal : null;
    return [{
      id: doi || pmid || urlValue, type: "paper" as const, source: "Europe PMC", doi: doi || null, title,
      abstract: clean(row.abstractText, 1400),
      authors: clean(row.authorString, 400).split(/,\s*/).filter(Boolean).slice(0, 4),
      publicationDate: publicationWindow(row.electronicPublicationDate)?.display ?? null,
      year: typeof row.pubYear === "string" ? Number.parseInt(row.pubYear, 10) || null : null,
      venue: clean(journalTitle?.title || journalTitle?.isoabbreviation || "Europe PMC record", 160),
      url: urlValue, rights: clean(row.isOpenAccess === "Y" ? "Open access" : "Europe PMC metadata", 120),
      last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    }];
  });
  return { items, status: { source: "Europe PMC", ok: true, status: out.status, count: items.length } };
}

async function pubmed(query: string, cutoff?: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  const searchUrl = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi");
  searchUrl.searchParams.set("db", "pubmed");
  searchUrl.searchParams.set("term", query);
  if (cutoff) {
    searchUrl.searchParams.set("datetype", "pdat");
    searchUrl.searchParams.set("mindate", "0001/01/01");
    searchUrl.searchParams.set("maxdate", cutoff.replace(/-/g, "/"));
  }
  searchUrl.searchParams.set("retmode", "json");
  searchUrl.searchParams.set("retmax", String(PAPER_PER_SOURCE_LIMIT));
  searchUrl.searchParams.set("tool", "innovator");
  searchUrl.searchParams.set("email", "research@innovator.local");
  const search = await fetchText(searchUrl);
  if (!search.ok) {
    console.log("unified-search PubMed esearch failed", search.status ?? "", search.error ?? "");
    return { items: [], status: { source: "PubMed", ok: false, status: search.status, error: search.error ?? "PubMed search failed", count: 0 } };
  }
  const payload = parseJson(search.text);
  const result = isRecord(payload?.esearchresult) ? payload.esearchresult : null;
  const ids = result && Array.isArray(result.idlist) ? (result.idlist as unknown[]).map(String).filter(Boolean) : [];
  if (ids.length === 0) return { items: [], status: { source: "PubMed", ok: true, status: search.status, count: 0 } };
  const summaryUrl = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi");
  summaryUrl.searchParams.set("db", "pubmed");
  summaryUrl.searchParams.set("id", ids.join(","));
  summaryUrl.searchParams.set("retmode", "json");
  const summary = await fetchText(summaryUrl);
  if (!summary.ok) {
    console.log("unified-search PubMed esummary failed", summary.status ?? "", summary.error ?? "");
    return { items: [], status: { source: "PubMed", ok: false, status: summary.status, error: summary.error ?? "PubMed summary failed", count: 0 } };
  }
  const summaryPayload = parseJson(summary.text);
  const resultObj = isRecord(summaryPayload?.result) ? summaryPayload.result : null;
  const items = ids.flatMap((id, index) => {
    const row = resultObj && isRecord(resultObj[id]) ? (resultObj[id] as Record<string, unknown>) : null;
    if (!row) return [];
    const title = clean(row.title, 300);
    const urlValue = `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
    if (!title) return [];
    const authors = Array.isArray(row.authors) ? row.authors.slice(0, 4).map((item) => clean(isRecord(item) ? item.name : "", 120)).filter(Boolean) : [];
    const pubdate = clean(row.pubdate, 20);
    const year = /^\d{4}/.test(pubdate) ? Number.parseInt(pubdate.slice(0, 4), 10) : null;
    return [{
      id, type: "paper" as const, source: "PubMed", doi: clean(row.doi, 200) || null, title, abstract: "",
      authors, year, publicationDate: pubmedDate(pubdate), venue: clean(row.fulljournalname, 160), url: urlValue,
      rights: "PubMed metadata (NCBI)", last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    }];
  });
  return { items, status: { source: "PubMed", ok: true, status: summary.status, count: items.length } };
}

async function semanticScholar(query: string, cutoff?: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  const url = new URL("https://api.semanticscholar.org/graph/v1/paper/search");
  url.searchParams.set("query", query);
  url.searchParams.set("limit", String(PAPER_PER_SOURCE_LIMIT));
  if (cutoff) url.searchParams.set("publicationDateOrYear", `-${cutoff}`);
  url.searchParams.set("fields", "title,abstract,authors,year,publicationDate,venue,externalIds,url,citationCount");
  const out = await fetchText(url);
  if (!out.ok) {
    // Unauthenticated Semantic Scholar shares one global quota and is
    // routinely 429 on shared IPs; the free key is Gmail-gated, so this
    // source is best-effort until an institutional key exists.
    console.log("unified-search Semantic Scholar failed", out.status ?? "", out.error ?? "");
    return { items: [], status: { source: "Semantic Scholar", ok: false, status: out.status, error: out.error ?? "Semantic Scholar request failed", count: 0 } };
  }
  const payload = parseJson(out.text);
  const rows = Array.isArray(payload?.data) ? (payload.data as Array<Record<string, unknown>>) : [];
  const items = rows.flatMap((row, index) => {
    const title = clean(row.title, 300);
    const external = isRecord(row.externalIds) ? row.externalIds : null;
    const doi = clean(external?.DOI, 200);
    const urlValue = clean(row.url || (doi ? `https://doi.org/${doi}` : ""), 500);
    if (!title || !urlValue) return [];
    return [{
      id: clean(row.paperId, 200) || urlValue, type: "paper" as const, source: "Semantic Scholar",
      doi: doi || null, title, abstract: clean(row.abstract, 1400),
      authors: Array.isArray(row.authors) ? row.authors.slice(0, 4).map((item) => clean(isRecord(item) ? item.name : "", 120)).filter(Boolean) : [],
      publicationDate: publicationWindow(row.publicationDate)?.display ?? null,
      year: typeof row.year === "number" ? row.year : null, venue: clean(row.venue || "Semantic Scholar record", 160),
      url: urlValue, rights: "Semantic Scholar metadata", last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    }];
  });
  return { items, status: { source: "Semantic Scholar", ok: true, status: out.status, count: items.length } };
}

export function parseArxivXml(xml: string): Array<{ title: string; summary: string; authors: string[]; published: string; id: string }> {
  const entries: Array<{ title: string; summary: string; authors: string[]; published: string; id: string }> = [];
  for (const match of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const body = match[1];
    const pick = (tag: string): string => {
      const found = body.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
      return found ? found[1].replace(/\s+/g, " ").trim() : "";
    };
    const authors = [...body.matchAll(/<author>\s*<name>([\s\S]*?)<\/name>/g)].map((a) => a[1].replace(/\s+/g, " ").trim()).filter(Boolean);
    const id = pick("id");
    const title = pick("title");
    if (!title || !id) continue;
    entries.push({ title, summary: pick("summary"), authors, published: pick("published"), id });
  }
  return entries;
}

let lastArxivAt = 0;
async function arxiv(query: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  // arXiv allows 1 request per 3 seconds across all machines sharing an IP.
  const wait = Math.max(0, 3500 - (Date.now() - lastArxivAt));
  if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
  lastArxivAt = Date.now();
  const url = new URL("https://export.arxiv.org/api/query");
  const phrase = /^[a-z]+(?: [a-z]+){1,2}$/i.test(query.trim());
  url.searchParams.set("search_query", phrase ? `all:"${query.trim()}"` : `all:${query}`);
  url.searchParams.set("max_results", String(PAPER_PER_SOURCE_LIMIT));
  url.searchParams.set("sortBy", "relevance");
  // arXiv is slow and rate-limited (1 req/3s per IP): one attempt only,
  // 12s cap — it is best-effort and must never hold up the whole search.
  const out = await fetchText(url, 12000, 0, 1);
  if (!out.ok) {
    console.log("unified-search arXiv failed", out.status ?? "", out.error ?? "");
    return { items: [], status: { source: "arXiv", ok: false, status: out.status, error: out.error ?? "arXiv request failed", count: 0 } };
  }
  const entries = parseArxivXml(out.text);
  const items = entries.map((entry, index) => {
    const year = /^\d{4}/.test(entry.published) ? Number.parseInt(entry.published.slice(0, 4), 10) : null;
    return {
      id: entry.id, type: "paper" as const, source: "arXiv", doi: null, title: clean(entry.title, 300),
      abstract: clean(entry.summary, 1400), authors: entry.authors.slice(0, 4), year, publicationDate: publicationWindow(entry.published)?.display ?? null, venue: "arXiv preprint",
      url: entry.id, rights: "arXiv preprint (CC / arXiv licence)", last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    };
  });
  return { items, status: { source: "arXiv", ok: true, status: out.status, count: items.length } };
}

async function core(query: string): Promise<{ items: PaperItem[]; status: SourceStatus }> {
  const url = new URL("https://api.core.ac.uk/v3/search/works/");
  url.searchParams.set("q", query);
  url.searchParams.set("pageSize", String(PAPER_PER_SOURCE_LIMIT));
  // Optional free key (email registration) unlocks full text; metadata
  // search works without one. TODO: set CORE_API_KEY.
  const out = await fetchText(url);
  if (!out.ok) {
    console.log("unified-search CORE failed", out.status ?? "", out.error ?? "");
    return { items: [], status: { source: "CORE", ok: false, status: out.status, error: out.error ?? "CORE request failed", count: 0 } };
  }
  const payload = parseJson(out.text);
  const rows = Array.isArray(payload?.results) ? (payload.results as Array<Record<string, unknown>>) : [];
  const items = rows.flatMap((row, index) => {
    const title = clean(row.title, 300);
    const doi = clean(row.doi, 200);
    const urlValue = clean(row.downloadUrl || row.fullText || (doi ? `https://doi.org/${doi}` : ""), 500);
    if (!title || !urlValue) return [];
    const published = clean(row.publishedDate, 20);
    return [{
      id: doi || clean(row.id, 200) || urlValue, type: "paper" as const, source: "CORE", doi: doi || null, title,
      abstract: clean(row.abstract, 1400),
      authors: Array.isArray(row.authors) ? row.authors.slice(0, 4).map((item) => clean(isRecord(item) ? item.name : "", 120)).filter(Boolean) : [],
      publicationDate: publicationWindow(published)?.display ?? null,
      year: /^\d{4}/.test(published) ? Number.parseInt(published.slice(0, 4), 10) : null,
      venue: clean(row.publisher || "CORE record", 160), url: urlValue,
      rights: "CORE open-access metadata", last_checked: NOW(), relevance: relevanceFor(index), evidence: "sourced" as const,
    }];
  });
  return { items, status: { source: "CORE", ok: true, status: out.status, count: items.length } };
}

/* ---------------- patents ---------------- */

export function buildPatentLinkouts(publicationNumber: string): PatentLinkouts {
  const bare = publicationNumber.replace(/[/\s]/g, "");
  return {
    googlePatents: `https://patents.google.com/patent/${bare}/en`,
    // PATENTSCOPE detail link-out only (human link). Programmatic
    // PATENTSCOPE search is a fee-based SOAP service — never scraped.
    patentscope: `https://patentscope.wipo.int/search/en/detail.jsf?docId=${encodeURIComponent(bare)}`,
    // Espacenet has no API; this is a human search link-out per result.
    espacenet: `https://worldwide.espacenet.com/patent/search?q=${encodeURIComponent(publicationNumber)}`,
  };
}

export function parseGooglePatents(payload: Record<string, unknown>): PatentItem[] {
  const results = isRecord(payload.results) ? payload.results : null;
  const clusters = results && Array.isArray(results.cluster) ? (results.cluster as Array<Record<string, unknown>>) : [];
  const items: PatentItem[] = [];
  for (const cluster of clusters) {
    const rows = Array.isArray(cluster.result) ? (cluster.result as Array<Record<string, unknown>>) : [];
    for (const row of rows) {
      const patent = isRecord(row.patent) ? row.patent : null;
      if (!patent) continue;
      const publicationNumber = clean(patent.publication_number, 100);
      const title = stripHtml(clean(patent.title, 300));
      if (!publicationNumber || !title) continue;
      const inventor = clean(patent.inventor, 200);
      items.push({
        id: publicationNumber, type: "patent", source: "Google Patents", publication_number: publicationNumber,
        title, abstract: stripHtml(clean(patent.snippet, 1400)),
        inventors: inventor ? [inventor] : [], assignee: clean(patent.assignee, 200) || null,
        dates: {
          priority: clean(patent.priority_date, 20) || null,
          filing: clean(patent.filing_date, 20) || null,
          publication: clean(patent.publication_date, 20) || null,
          grant: clean(patent.grant_date, 20) || null,
        },
        classifications: { ipc: [], cpc: [] },
        url: `https://patents.google.com/patent/${publicationNumber}/en`,
        linkouts: buildPatentLinkouts(publicationNumber),
        rights: "Google Patents record (undocumented public endpoint — best-effort, cached)",
        last_checked: NOW(), relevance: relevanceFor(items.length), evidence: "sourced",
      });
    }
  }
  return items;
}

// Google Patents XHR cache: best-effort source, never the sole dependency.
// 60-minute TTL, max 50 queries, in-memory only (no PII, query text only).
// The long TTL matters because Google 503s this endpoint from Vercel's
// shared egress IPs when it is hit too often — a cached answer keeps the
// patent tab working through a throttle window.
const patentsCache = new Map<string, { at: number; items: PatentItem[] }>();
const PATENTS_CACHE_TTL_MS = 60 * 60 * 1000;

/**
 * One page of the Google Patents XHR query endpoint. The endpoint returns
 * 10 rows per page (verified live 2026-12-04: pages 0, 1 and 2 each return
 * 10 distinct publication numbers for "solar panels"). The `page` value
 * travels inside the `url` parameter, exactly as the Google Patents web
 * UI sends it.
 */
export function googlePatentsPageUrl(query: string, page: number, cutoff?: string): URL {
  const url = new URL("https://patents.google.com/xhr/query");
  const params = new URLSearchParams({ q: query, page: String(page) });
  const exclusiveEnd = cutoff ? nextDate(cutoff) : null;
  if (exclusiveEnd) params.set("before", `publication:${exclusiveEnd.replace(/-/g, "")}`);
  url.searchParams.set("url", params.toString());
  return url;
}

async function googlePatents(query: string, cutoff?: string): Promise<{ items: PatentItem[]; status: SourceStatus }> {
  const key = JSON.stringify([query.toLowerCase().trim(), cutoff ?? null]);
  const cached = patentsCache.get(key);
  if (cached && Date.now() - cached.at < PATENTS_CACHE_TTL_MS) {
    return { items: cached.items, status: { source: "Google Patents", ok: true, count: cached.items.length, error: "served from 60-minute cache" } };
  }
  // Fetch pages 0..GOOGLE_PATENTS_MAX_PAGES-1 sequentially: gentler on
  // Google's throttling than parallel bursts, and a short page (fewer
  // than 10 rows) means there is nothing more to fetch. A failure on
  // page 0 fails the source; a failure on a later page keeps the pages
  // already collected. 3 attempts per page — Google answers 503 from
  // Vercel egress IPs intermittently, and a retry sometimes gets through.
  const collected: PatentItem[] = [];
  let failure: FetchOutcome | null = null;
  let lastStatus: number | undefined;
  for (let page = 0; page < GOOGLE_PATENTS_MAX_PAGES; page++) {
    const out = await fetchText(googlePatentsPageUrl(query, page, cutoff), 12000, 0, 3);
    if (!out.ok) { failure = out; break; }
    const payload = parseJson(out.text);
    const results = isRecord(payload?.results) ? payload.results : null;
    if (!payload || !results || (!Array.isArray(results.cluster) && results.total_num_results !== 0)) {
      failure = { ok: false, status: out.status, error: "Google Patents returned malformed search results", text: "" };
      break;
    }
    lastStatus = out.status;
    const pageItems = parseGooglePatents(payload);
    collected.push(...pageItems);
    if (pageItems.length < 10) break;
  }

  if (failure && lastStatus === undefined) {
    console.log("unified-search Google Patents failed", failure.status ?? "", failure.error ?? "");
    if (cached && cached.items.length > 0) {
      return { items: cached.items, status: { source: "Google Patents", ok: true, partial: true, status: failure.status, count: cached.items.length, error: "served from cache — Google Patents is temporarily unavailable, showing last good results" } };
    }
    return { items: [], status: { source: "Google Patents", ok: false, status: failure.status, error: failure.error ?? "Google Patents request failed", count: 0 } };
  }

  const items = cutoff ? collected : dedupePatents(rankTopicRecords(query, collected)).slice(0, PATENT_TOTAL_LIMIT);
  if (failure) {
    const useCache = Boolean(cached && cached.items.length > items.length);
    const retained = useCache && cached ? cached.items : items;
    return { items: retained, status: {
      source: "Google Patents", ok: true, partial: true, status: failure.status, count: retained.length,
      error: useCache ? "served from cache — latest fetch was partial, showing last good results" :
        "Later Google Patents page failed; only earlier pages are shown",
    } };
  }
  if (items.length > 0) {
    patentsCache.set(key, { at: Date.now(), items });
    if (patentsCache.size > 50) patentsCache.delete(patentsCache.keys().next().value as string);
  }
  return { items, status: { source: "Google Patents", ok: true, status: lastStatus, count: items.length } };
}

/* ---- free-key gated patent stubs (NOT called until keys exist) ---- */

export function epoOpsStatus(): SourceStatus {
  // Config probe only — the live status comes from the search result in
  // searchPatents(). TODO (Mina — free registration, no payment):
  // register at https://developers.epo.org/home-page → define an app →
  // consumer key + secret → set EPO_OPS_CONSUMER_KEY /
  // EPO_OPS_CONSUMER_SECRET. Free as a non-paying user up to 4 GB/week;
  // above that €2,800/year.
  if (!process.env.EPO_OPS_CONSUMER_KEY || !process.env.EPO_OPS_CONSUMER_SECRET) {
    return { source: "EPO OPS", ok: false, error: "not_configured: free key not registered yet — https://developers.epo.org/home-page", count: 0 };
  }
  return { source: "EPO OPS", ok: false, error: "configured: credentials present — live status is reported by the patent search (app/lib/epo-ops.ts)", count: 0 };
}

export function usptoStatus(): SourceStatus {
  // TODO (Mina — free registration, no payment): register at
  // https://account.uspto.gov/api-manager/ → key as X-Api-Key.
  // Free, ~45 req/min. Successor to the discontinued PatentsView API.
  if (!process.env.USPTO_API_KEY) {
    return { source: "USPTO PatentSearch", ok: false, error: "not_configured: free key not registered yet — https://account.uspto.gov/api-manager/", count: 0 };
  }
  return { source: "USPTO PatentSearch", ok: false, error: "not_implemented: key present but the PatentSearch client is not built yet (Piece 1 stub)", count: 0 };
}

/* ---------------- combined search ---------------- */

// Short English topic searches require support in the visible citation metadata.
// Identifiers, other languages and long natural-language queries retain provider recall.
function topicWords(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  return new Set(words.map((word) => word.length > 4 && word.endsWith("s") ? word.slice(0, -1) : word));
}

export function rankTopicRecords<T extends { title: string; abstract: string; url: string; type?: string }>(query: string, records: T[]): T[] {
  if (!/^[a-z ]+$/i.test(query)) return records;
  const terms = [...topicWords(query)].filter((word) => !["a", "an", "the", "in", "of", "for", "and", "on"].includes(word));
  if (terms.length < 2 || terms.length > 3) return records;
  // Strict first: every term must appear in the title or abstract. That
  // keeps off-topic records out when the vocabulary lines up ("solar
  // panels"). But it misfires when a topic's vocabulary varies: live
  // 2026-12-06 it returned ZERO patents for "rainwater harvesting" because
  // real patents say "rainwater collection" and never mention "harvesting".
  // When strict would drop most of the set, fall back to any-term so the
  // search still shows real on-topic records. Records matching no term at
  // all (an off-topic grain lifter in a rainwater search) are dropped
  // either way; the rest sort by term evidence (title 3, abstract 1).
  const scored = records.map((record) => {
    const title = topicWords(record.title);
    const summary = topicWords(record.abstract);
    let score = 0;
    let matched = 0;
    for (const term of terms) {
      if (title.has(term)) { score += 3; matched++; }
      else if (summary.has(term)) { score += 1; matched++; }
    }
    return { record, score, matched };
  });
  const byEvidence = (items: Array<{ record: T; score: number }>) =>
    items.sort((a, b) => b.score - a.score || a.record.url.localeCompare(b.record.url)).map(({ record }) => record);
  const strict = scored.filter((item) => item.matched === terms.length);
  if (strict.length >= records.length / 2) return byEvidence(strict);
  return byEvidence(scored.filter((item) => item.score > 0));
}

export function dedupePapers(items: PaperItem[]): PaperItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = (item.doi || item.title).toLowerCase().trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function dedupePatents(items: PatentItem[]): PatentItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.publication_number.toLowerCase().trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function waitForSources(jobs: Promise<unknown>[], timeoutMs: number): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([Promise.allSettled(jobs), new Promise((resolve) => { timer = setTimeout(resolve, timeoutMs); })]);
  } finally {
    clearTimeout(timer);
  }
}

export async function searchPapers(query: string, cutoff?: string): Promise<{ papers: PaperItem[]; statuses: SourceStatus[]; dateReview?: PaperItem[] }> {
  const papers: PaperItem[] = [];
  const statuses: SourceStatus[] = [];
  const scheduled = [
    ["OpenAlex", openAlex(query, cutoff)], ["Crossref", crossref(query, cutoff)],
    ["Europe PMC", europePmc(query, cutoff)], ["PubMed", pubmed(query, cutoff)],
    ["Semantic Scholar", semanticScholar(query, cutoff)], ["arXiv", arxiv(query)], ["CORE", core(query)],
  ] as const;
  const jobs = scheduled.map(
    async ([source, job]) => {
      try {
        const result = await job;
        papers.push(...result.items);
        statuses.push(result.status);
      } catch (cause) {
        statuses.push({ source, ok: false, error: cause instanceof Error ? cause.message : String(cause), count: 0 });
      }
    },
  );
  // Hard 20s cap: return whatever succeeded so far instead of holding the
  // whole search hostage to one slow index. A 503 is only returned when
  // NOTHING succeeded (handled by the route).
  await waitForSources(jobs, 20000);
  const reported = [...statuses];
  for (const [source] of scheduled) if (!reported.some((item) => item.source === source)) {
    reported.push({ source, ok: false, error: "Source exceeded the search deadline", count: 0 });
  }
  const date = (item: PaperItem) => classifyPublication(item.publicationDate ?? (item.year ? String(item.year) : null), cutoff!);
  const included = cutoff ? papers.filter((item) => date(item) === "in_scope") : papers;
  const ranked = dedupePapers(rankTopicRecords(query, included)).slice(0, PAPER_TOTAL_LIMIT);
  const dateReview = cutoff ? dedupePapers(rankTopicRecords(query, papers.filter((item) => date(item) === "date_unverified"))).filter((item) => !ranked.some((match) => (match.doi || match.title).toLowerCase() === (item.doi || item.title).toLowerCase())).slice(0, 12) : undefined;
  if (cutoff) reported.forEach((entry) => { entry.count = included.filter((item) => item.source === entry.source).length; });
  return { papers: ranked, statuses: reported, dateReview };
}

export async function searchPatents(query: string, cutoff?: string, englishPatentTopic?: string): Promise<{ patents: PatentItem[]; statuses: SourceStatus[]; dateReview?: PatentItem[] }> {
  const patents: PatentItem[] = [];
  const statuses: SourceStatus[] = [usptoStatus()];
  // Google Patents and EPO OPS run in parallel; either may fail without
  // taking the other (or the papers) down. EPO OPS degrades to
  // not_configured when its env vars are absent, so the stub status it
  // used to contribute is now the live client's own status.
  const epoQuery = englishPatentTopic || query;
  const needsEnglish = cutoff && /[\p{Script=Arabic}]/u.test(epoQuery);
  const epo = needsEnglish ? Promise.resolve({
    items: [],
    status: { source: "EPO OPS", ok: false, error: "english_topic_required: EPO title/abstract search needs English text", count: 0 },
  }) : searchEpoOps(epoQuery, undefined, cutoff);
  const jobs = [googlePatents(query, cutoff), epo].map(async (job, index) => {
    try {
      const result = await job;
      patents.push(...result.items);
      statuses.unshift(result.status);
    } catch (cause) {
      statuses.unshift({ source: index === 0 ? "Google Patents" : "EPO OPS", ok: false, error: cause instanceof Error ? cause.message : String(cause), count: 0 });
    }
  });
  await waitForSources(jobs, 15000);
  const reported = [...statuses];
  for (const source of ["Google Patents", "EPO OPS"]) if (!reported.some((item) => item.source === source)) {
    reported.push({ source, ok: false, error: "Source exceeded the search deadline", count: 0 });
  }
  const date = (item: PatentItem) => classifyPublication(item.dates.publication, cutoff!, true);
  const included = cutoff ? patents.filter((item) => date(item) === "in_scope") : patents;
  // EPO can use a separately supplied English topic. Never rank those records against Arabic terms.
  const rank = (rows: PatentItem[]) => {
    if (!englishPatentTopic || englishPatentTopic === query) return rankTopicRecords(query, rows);
    const google = rankTopicRecords(query, rows.filter((row) => row.source !== "EPO OPS"));
    const epo = rankTopicRecords(epoQuery, rows.filter((row) => row.source === "EPO OPS"));
    return Array.from({ length: Math.max(google.length, epo.length) }, (_, i) =>
      [google[i], epo[i]].filter((row): row is PatentItem => Boolean(row))).flat();
  };
  const ranked = dedupePatents(rank(included)).slice(0, PATENT_TOTAL_LIMIT);
  const dateReview = cutoff ? dedupePatents(rank(patents.filter((item) => date(item) === "date_unverified"))).filter((item) => !ranked.some((match) => match.publication_number.toLowerCase() === item.publication_number.toLowerCase())).slice(0, 12) : undefined;
  if (cutoff) reported.forEach((entry) => { entry.count = included.filter((item) => item.source === entry.source).length; });
  return { patents: ranked, statuses: reported, dateReview };
}
