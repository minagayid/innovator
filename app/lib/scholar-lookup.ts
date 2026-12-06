export type ScholarPaper = {
  source: "OpenAlex" | "Crossref";
  id: string;
  title: string;
  authors: string[];
  year: number | null;
  venue: string;
  url: string;
  doi: string | null;
  citedBy: number | null;
  abstract: string;
};

const UA = { Accept: "application/json", "User-Agent": "Innovator research studio (mailto:research@innovator.local)" };

function clean(value: unknown, max = 300): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
}

function safeHttps(raw: unknown): string {
  const value = clean(raw, 500);
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch { return ""; }
}

function reconstructAbstract(index: unknown, max = 1400): string {
  if (!index || typeof index !== "object" || Array.isArray(index)) return "";
  const positions: Array<[number, string]> = [];
  for (const [word, places] of Object.entries(index as Record<string, unknown>)) {
    if (!Array.isArray(places)) continue;
    for (const place of places) if (typeof place === "number") positions.push([place, word]);
  }
  positions.sort((a, b) => a[0] - b[0]);
  const text = positions.map(([, word]) => word).join(" ");
  return text.slice(0, max);
}

function toPaper(row: Record<string, unknown>, withAbstract: boolean): ScholarPaper | null {
  const title = clean(row.display_name ?? row.title, 300);
  const id = clean(row.id, 300);
  if (!title || !id) return null;
  const location = row.primary_location as Record<string, unknown> | null;
  const source = location?.source as Record<string, unknown> | null;
  const authorships = Array.isArray(row.authorships) ? row.authorships : [];
  const authors = authorships.slice(0, 5).map((item) => {
    const record = item as Record<string, unknown>;
    return clean(record.author && (record.author as Record<string, unknown>).display_name, 120);
  }).filter(Boolean);
  const doiValue = clean(row.doi, 200);
  const oa = row.open_access as Record<string, unknown> | null;
  const url = [oa?.oa_url, location?.landing_page_url, doiValue, id].map(safeHttps).find(Boolean);
  if (!url) return null;
  return {
    id,
    source: "OpenAlex",
    title,
    authors,
    year: typeof row.publication_year === "number" ? row.publication_year : null,
    venue: clean(source?.display_name || "Indexed record", 160),
    url,
    doi: doiValue ? doiValue.replace("https://doi.org/", "") : null,
    citedBy: typeof row.cited_by_count === "number" ? row.cited_by_count : null,
    abstract: withAbstract ? reconstructAbstract(row.abstract_inverted_index) : "",
  };
}

type Json = Record<string, unknown>;
type FetchResult = { state: "ok"; data: Json } | { state: "not-found" | "unavailable"; data: null };
async function fetchRecord(url: URL, fetcher: typeof fetch): Promise<FetchResult> {
  try {
    const key = process.env.OPENALEX_API_KEY;
    if (key && url.origin === "https://api.openalex.org") url.searchParams.set("api_key", key);
    const response = await fetcher(url, { headers: UA, signal: AbortSignal.timeout(4500), cache: "no-store" });
    if (response.status === 404) return { state: "not-found", data: null };
    if (!response.ok) return { state: "unavailable", data: null };
    const data = await response.json();
    return data && typeof data === "object" && !Array.isArray(data)
      ? { state: "ok", data: data as Json } : { state: "unavailable", data: null };
  } catch {
    return { state: "unavailable", data: null };
  }
}

function extractRelatedIds(row: Record<string, unknown>): string[] {
  const related = Array.isArray(row.related_works) ? row.related_works : [];
  return related.slice(0, 8).map((item) => clean(item, 60).replace("https://openalex.org/", "")).filter(Boolean);
}

function toCrossref(row: Json): ScholarPaper | null {
  const title = clean(Array.isArray(row.title) ? row.title[0] : "", 300);
  const doi = clean(row.DOI, 200);
  if (!title || !/^10\.\d{4,9}\/[^\s<>"?#]+$/i.test(doi)) return null;
  const authors = Array.isArray(row.author) ? row.author.slice(0, 5).map((a) => {
    const n = a && typeof a === "object" ? a as Json : {};
    return clean([clean(n.given), clean(n.family)].filter(Boolean).join(" "), 120);
  }).filter(Boolean) : [];
  const published = row.published as Json | undefined;
  const parts = published?.["date-parts"];
  const year = Array.isArray(parts) && Array.isArray(parts[0]) && typeof parts[0][0] === "number" ? parts[0][0] : null;
  return { source: "Crossref", id: `doi:${doi}`, title, authors, year,
    venue: clean(Array.isArray(row["container-title"]) ? row["container-title"][0] : "", 160) || "Crossref record",
    url: safeHttps(row.URL) || `https://doi.org/${doi}`, doi, citedBy: null, abstract: "" };
}

function rows(input: unknown): Json[] {
  return Array.isArray(input) ? input.filter(x => x && typeof x === "object") as Json[] : [];
}
type Seed = { state: "ok"; paper: ScholarPaper; relatedIds: string[] } | { state: "not-found" | "unavailable" };
async function resolvePaper(input: string, fetcher: typeof fetch): Promise<Seed> {
  const doi = input.match(/10\.\d{4,9}\/[^\s"<>?#]+/i)?.[0].replace(/[.,;)]*$/, "").toLowerCase();
  const oaUrl = new URL(doi ? `https://api.openalex.org/works/doi:${encodeURIComponent(doi)}` : "https://api.openalex.org/works");
  oaUrl.searchParams.set("select", "id,display_name,publication_year,authorships,primary_location,abstract_inverted_index,related_works,doi,cited_by_count,open_access");
  if (!doi) {
    oaUrl.searchParams.set("search", input);
    oaUrl.searchParams.set("per-page", "3");
  }
  const oa = await fetchRecord(oaUrl, fetcher);
  const oaRows = doi ? oa.data ? [oa.data] : [] : rows(oa.data?.results);
  for (const row of oaRows) {
    const paper = toPaper(row, true);
    if (paper && (!doi || paper.doi?.toLowerCase() === doi)) return { state: "ok", paper, relatedIds: extractRelatedIds(row) };
  }
  const crUrl = new URL(doi ? `https://api.crossref.org/works/${encodeURIComponent(doi)}` : "https://api.crossref.org/works");
  if (!doi) {
    crUrl.searchParams.set("query.title", input);
    crUrl.searchParams.set("rows", "3");
  }
  const cr = await fetchRecord(crUrl, fetcher);
  const msg = cr.data?.message as Json | undefined;
  for (const row of doi ? msg ? [msg] : [] : rows(msg?.items)) {
    const paper = toCrossref(row);
    if (paper && (!doi || paper.doi?.toLowerCase() === doi)) return { state: "ok", paper, relatedIds: [] };
  }
  const unexplained = !doi && ((oa.state === "ok" && !Array.isArray(oa.data?.results)) || (cr.state === "ok" && !Array.isArray(msg?.items)));
  return {state: unexplained || oa.state === "unavailable" || cr.state === "unavailable" ? "unavailable" : "not-found"};
}

async function fetchRelated(ids: string[], fetcher: typeof fetch): Promise<ScholarPaper[]> {
  if (ids.length === 0) return [];
  const url = new URL("https://api.openalex.org/works");
  url.searchParams.set("filter", `ids.openalex:${ids.join("|")}`);
  url.searchParams.set("per-page", "8");
  url.searchParams.set("select", "id,display_name,publication_year,authorships,primary_location,doi,cited_by_count,open_access");
  const {data} = await fetchRecord(url, fetcher);
  const results = rows(data?.results);
  return results.flatMap((row) => {
    const paper = toPaper(row as Record<string, unknown>, false);
    return paper ? [paper] : [];
  });
}

async function crossrefFallback(title: string, excludeDoi: string | null, fetcher: typeof fetch): Promise<ScholarPaper[]> {
  const url = new URL("https://api.crossref.org/works");
  url.searchParams.set("query.bibliographic", title);
  url.searchParams.set("rows", "8");
  url.searchParams.set("select", "DOI,title,author,published,container-title,URL");
  const {data} = await fetchRecord(url, fetcher);
  const msg = data?.message as Json | undefined;
  const seen = new Set([excludeDoi?.toLowerCase()]);
  return rows(msg?.items).flatMap((row) => {
    const paper = toCrossref(row);
    const doi = paper?.doi?.toLowerCase();
    if (!paper || !doi || seen.has(doi)) return [];
    seen.add(doi);
    return [paper];
  });
}

export async function lookupScholar(raw: string, fetcher: typeof fetch = fetch) {
  const input = clean(raw, 300);
  if (input.length < 3) return { status: 400, body: {error: "Give me a DOI, a paper URL, or at least a few words of the title."}};
  const seed = await resolvePaper(input, fetcher);
  if (seed.state === "unavailable") return { status: 503, body: {error: "Research indexes are temporarily unavailable. Try again later."}};
  if (seed.state !== "ok") return { status: 404, body: {error: "No indexed record matched that paper. Try the exact title or DOI."}};
  const {paper, relatedIds} = seed;
  let related = await fetchRelated(relatedIds, fetcher).then(rs => rs.filter(r => r.id !== paper.id && (!paper.doi || r.doi?.toLowerCase() !== paper.doi.toLowerCase())));
  if (!related.length) related = await crossrefFallback(paper.title, paper.doi, fetcher);
  return {status: 200, body: {paper, related, source: paper.source,
    evidenceBoundary: "These are sourced index records for research navigation - not peer review, truth, novelty, or patentability determinations."}};
}
