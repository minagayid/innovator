export type Provider = "OpenAlex" | "Crossref" | "DataCite";
export type Paper = {
  id: string;
  title: string;
  authors: string[];
  year: number | null;
  venue: string;
  url: string;
  doi: string | null;
  citedBy: number | null;
  abstract: string;
  source: Provider;
  evidence: "sourced";
  relatedIds?: string[];
};

type Row = Record<string, unknown>;
type SearchResult = { results: Paper[]; unavailable: Provider[]; sources: Provider[] };
type LookupResult = SearchResult & { paper: Paper | null; related: Paper[] };
type ProviderRequest = readonly [Provider, Promise<Paper[]>];

const metadata = "DOI,title,author,published,container-title,URL,is-referenced-by-count";
const alexFields = "id,doi,display_name,publication_year,authorships,primary_location,abstract_inverted_index,cited_by_count,related_works";
const headers = { Accept: "application/json", "User-Agent": "Innovator research studio" };

function row(value: unknown): Row {
  return value && typeof value === "object" && !Array.isArray(value) ? value as Row : {};
}

function list(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function clean(value: unknown, max = 300): string {
  return typeof value === "string" ? value.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
}

function year(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) ? value : null;
}

export function parseDoi(input: string): string | null {
  let value = input;
  try { value = decodeURIComponent(input); } catch { /* Use the original input. */ }
  const matches = value.trim().match(/^(?:doi:\s*|https?:\/\/(?:dx\.)?doi\.org\/)?(10\.\d{4,9}\/[^\s<>"?#]+)$/i);
  return matches?.[1].toLowerCase() ?? null;
}

function sourceUrl(value: unknown): string {
  const text = clean(value, 500);
  try {
    const url = new URL(text);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch { /* Fall back to the provider identifier. */ }
  return "";
}

function doiUrl(doi: string): string {
  return "https://doi.org/" + doi.split("/").map(encodeURIComponent).join("/");
}

function doiPath(doi: string): string {
  return doi.split("/").map(encodeURIComponent).join("/");
}

function abstractText(value: unknown): string {
  const entries: [number, string][] = [];
  for (const [word, positions] of Object.entries(row(value))) {
    for (const position of list(positions)) {
      if (typeof position === "number" && position >= 0 && position < 400) entries.push([position, word]);
    }
  }
  return clean(entries.sort(([a], [b]) => a - b).map(([, word]) => word).join(" "), 1400);
}

function fromOpenAlex(data: unknown): Paper | null {
  const value = row(data);
  const id = clean(value.id);
  const title = clean(value.display_name ?? value.title);
  const doi = parseDoi(clean(value.doi, 500));
  const location = row(value.primary_location);
  const url = sourceUrl(location.landing_page_url) || (doi ? doiUrl(doi) : sourceUrl(id));
  if (!id || !title || !url) return null;
  return {
    id, title, url, doi, source: "OpenAlex", evidence: "sourced",
    authors: list(value.authorships).slice(0, 5).map((item) => clean(row(row(item).author).display_name, 120)).filter(Boolean),
    year: year(value.publication_year), venue: clean(row(location.source).display_name, 160) || "OpenAlex record",
    citedBy: year(value.cited_by_count), abstract: abstractText(value.abstract_inverted_index),
    relatedIds: list(value.related_works).map((id) => clean(id, 90).match(/(?:^|\/)W(\d+)$/)?.[1]).filter(Boolean).slice(0, 8).map((id) => `W${id}`),
  };
}

function fromCrossref(data: unknown): Paper | null {
  const value = row(data);
  const title = clean(list(value.title)[0]);
  const doi = parseDoi(clean(value.DOI, 500));
  if (!title || !doi) return null;
  return {
    id: `doi:${doi}`, title, doi, url: sourceUrl(value.URL) || doiUrl(doi), source: "Crossref", evidence: "sourced",
    authors: list(value.author).slice(0, 5).map((person) => {
      const author = row(person);
      return clean([author.given, author.family].filter((name) => typeof name === "string").join(" ") || author.name, 120);
    }).filter(Boolean),
    year: year(list(list(row(value.published)["date-parts"])[0])[0]),
    venue: clean(list(value["container-title"])[0], 160) || "Crossref record",
    citedBy: year(value["is-referenced-by-count"]), abstract: "",
  };
}

function fromDataCite(data: unknown): Paper | null {
  const value = row(row(data).attributes);
  const title = clean(row(list(value.titles)[0]).title);
  const doi = parseDoi(clean(value.doi, 500));
  if (!title || !doi) return null;
  return {
    id: `doi:${doi}`, title, doi, url: sourceUrl(value.url) || doiUrl(doi), source: "DataCite", evidence: "sourced",
    authors: list(value.creators).slice(0, 5).map((author) => clean(row(author).name, 120)).filter(Boolean),
    year: year(value.publicationYear), venue: clean(value.publisher, 160) || "DataCite record", citedBy: null, abstract: "",
  };
}

async function getJson(fetcher: typeof fetch, url: URL, single = false): Promise<Row | null> {
  const response = await fetcher(url, { headers, signal: AbortSignal.timeout(6500), cache: "no-store", redirect: "error" });
  if (single && response.status === 404) return null;
  if (!response.ok) throw new Error(`Index request failed (${response.status}).`);
  const result: unknown = await response.json();
  if (row(result) !== result) throw new Error("Invalid index response.");
  return row(result);
}

function parseList(entries: unknown, parse: (entry: unknown) => Paper | null): Paper[] {
  if (!Array.isArray(entries)) throw new Error("Invalid index results.");
  return entries.map(parse).filter((item): item is Paper => item !== null);
}

async function openAlex(query: string, fetcher: typeof fetch, doi?: string): Promise<Paper[]> {
  const url = new URL("https://api.openalex.org/works");
  url.searchParams.set("select", alexFields);
  url.searchParams.set("per-page", doi ? "1" : "6");
  if (doi) url.searchParams.set("filter", `doi:${doi}`);
  else url.searchParams.set("search", query);
  const data = await getJson(fetcher, url);
  return parseList(data?.results, fromOpenAlex).filter((item) => !doi || item.doi === doi);
}

async function crossref(query: string, fetcher: typeof fetch, doi?: string): Promise<Paper[]> {
  const url = new URL("https://api.crossref.org/works");
  if (doi) url.pathname += "/" + doiPath(doi);
  else {
    url.searchParams.set("query.bibliographic", query);
    url.searchParams.set("rows", "6");
    url.searchParams.set("select", metadata);
  }
  const data = await getJson(fetcher, url, Boolean(doi));
  if (!doi) return parseList(row(data?.message).items, fromCrossref);
  const paper = fromCrossref(data?.message);
  if (data && !paper) throw new Error("Invalid DOI record.");
  return paper?.doi === doi ? [paper] : [];
}

async function dataCite(doi: string, fetcher: typeof fetch): Promise<Paper[]> {
  const data = await getJson(fetcher, new URL("https://api.datacite.org/dois/" + doiPath(doi)), true);
  const paper = fromDataCite(data?.data);
  if (data && !paper) throw new Error("Invalid DOI record.");
  return paper?.doi === doi ? [paper] : [];
}

export function deduplicatePapers(items: Paper[]): Paper[] {
  const keyed = new Map<string, Paper>();
  const doiTitles = new Set(items.filter((item) => item.doi).map(titleKey));
  for (const paper of items) {
    const title = titleKey(paper);
    if (!paper.doi && doiTitles.has(title)) continue;
    const key = paper.doi || title;
    if (!keyed.has(key)) keyed.set(key, paper);
  }
  return [...keyed.values()];
}

function titleKey(paper: Paper): string {
  return paper.title.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
}

async function collect(requests: ProviderRequest[]): Promise<SearchResult> {
  const values = await Promise.allSettled(requests.map(([, request]) => request));
  const unavailable: Provider[] = [];
  const sources: Provider[] = [];
  const results: Paper[] = [];
  for (const [index, [provider]] of requests.entries()) {
    const result = values[index];
    if (result.status === "fulfilled") {
      sources.push(provider);
      results.push(...result.value);
    } else unavailable.push(provider);
  }
  return { results: deduplicatePapers(results), sources, unavailable };
}

export async function searchPapers(query: string, fetcher: typeof fetch = fetch): Promise<SearchResult> {
  const result = await collect([["OpenAlex", openAlex(query, fetcher)], ["Crossref", crossref(query, fetcher)]]);
  return { ...result, results: result.results.slice(0, 10).map((item) => ({ ...item, abstract: "", relatedIds: undefined })) };
}

export async function lookupPaper(input: string, fetcher: typeof fetch = fetch): Promise<LookupResult> {
  const doi = parseDoi(input);
  const initial = doi
    ? await collect([["OpenAlex", openAlex(input, fetcher, doi)], ["Crossref", crossref(input, fetcher, doi)], ["DataCite", dataCite(doi, fetcher)]])
    : await collect([["OpenAlex", openAlex(input, fetcher)], ["Crossref", crossref(input, fetcher)]]);
  const [paper, ...matches] = initial.results;
  if (!paper) return { ...initial, paper: null, related: [] };
  let relatedWork: Paper[] = [];
  if (paper.relatedIds?.length) {
    const url = new URL("https://api.openalex.org/works");
    url.searchParams.set("filter", `ids.openalex:${paper.relatedIds.join("|")}`);
    url.searchParams.set("select", alexFields);
    url.searchParams.set("per-page", "8");
    const result = await collect([["OpenAlex", getJson(fetcher, url).then((data) => parseList(data?.results, fromOpenAlex))]]);
    relatedWork = result.results;
  }
  const neighbors = doi && !relatedWork.length ? await searchPapers(paper.title, fetcher) : null;
  const related = (relatedWork.length ? relatedWork : neighbors?.results ?? matches)
    .filter((item) => paper.doi && item.doi ? item.doi !== paper.doi : titleKey(item) !== titleKey(paper))
    .slice(0, 8).map((item) => ({ ...item, abstract: "", relatedIds: undefined }));
  return { ...initial, paper: { ...paper, relatedIds: undefined }, related };
}
