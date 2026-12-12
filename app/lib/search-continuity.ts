export type Paper = { id: string; title: string; authors: string[]; year: number | null; venue: string; url: string; source: string; doi?: string | null; abstract?: string };
export type Patent = { id: string; publication_number: string; title: string; abstract: string; inventors: string[]; assignee: string | null; url: string; linkouts: { googlePatents: string; patentscope: string; espacenet: string }; source: string };
export type Group = "papers" | "patents";
type RecordFor = { papers: Paper; patents: Patent };
export type SearchState<G extends Group> = {
  rows: RecordFor[G][];
  phase: "loading" | "ready" | "partial" | "unavailable";
  failed: string[];
  cached: string[];
  limited: string[];
};

function object(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}
function link(v: unknown): boolean {
  if (typeof v !== "string") return false;
  try { return ["http:", "https:"].includes(new URL(v).protocol); }
  catch { return false; }
}
const names = (v: unknown) => Array.isArray(v) && v.every(name => typeof name === "string");
function valid<G extends Group>(v: unknown, group: G): v is RecordFor[G] {
  if (!object(v) || !link(v.url) || ![v.id, v.title, v.source].every(s => typeof s === "string" && s.trim())
    || (v.abstract != null && typeof v.abstract !== "string")) return false;
  if (group === "papers") return names(v.authors) && typeof v.venue === "string" &&
    (v.year === null || Number.isFinite(v.year)) && (v.doi == null || typeof v.doi === "string") && !("publication_number" in v);
  return names(v.inventors) && typeof v.publication_number === "string" && !!v.publication_number &&
    (v.assignee === null || typeof v.assignee === "string") && object(v.linkouts) &&
    link(v.linkouts.patentscope) && link(v.linkouts.espacenet);
}

export function pending<G extends Group>(rows: RecordFor[G][] = []): SearchState<G> {
  return { rows, phase: "loading", failed: [], cached: [], limited: [] };
}

// Do not echo upstream diagnostics or user input into status labels.
export async function readGroup<G extends Group>(group: G, query: string, signal: AbortSignal, previous: RecordFor[G][] = []): Promise<SearchState<G>> {
  const state = pending<G>(previous);
  const endpoint = group === "papers" ? "/api/research?scope=papers&q=" : "/api/patent?q=";
  try {
    const response = await fetch(endpoint + encodeURIComponent(query), { signal });
    const data: unknown = await response.json();
    if (!object(data)) throw Error();
    if (Array.isArray(data.sourceStatus)) {
      for (const entry of data.sourceStatus) {
        if (!object(entry) || typeof entry.source !== "string") continue;
        const error = typeof entry.error === "string" ? entry.error : "";
        if (error.startsWith("not_configured")) continue;
        if (entry.ok && /cache/i.test(error)) state.cached.push(entry.source);
        if (!entry.ok && entry.status === 429) state.limited.push(entry.source);
        else if (!entry.ok) state.failed.push(entry.source);
      }
    }
    const items = data[group];
    if (!response.ok || !Array.isArray(items)) throw Error();
    const rows = items.filter((item): item is RecordFor[G] => valid(item, group));
    const partial = rows.length !== items.length || !!(state.failed.length || state.limited.length || state.cached.length);
    if (partial && !rows.length) throw Error();
    // Only retries pass previous rows, scoped to this query. New records win.
    if (partial && previous.length) {
      const unavailable = new Set([...state.failed, ...state.limited]);
      for (const prior of previous) {
        if (!unavailable.has(prior.source)) continue;
        if (rows.some(row => row.url === prior.url ||
          (row.source === prior.source && row.id === prior.id))) continue;
        rows.push(prior);
        if (!state.cached.includes(prior.source)) state.cached.push(prior.source);
      }
    }
    return { ...state, rows, phase: partial ? "partial" : "ready" };
  } catch {
    return { ...state, phase: "unavailable" };
  }
}

export function referenceLines(records: (Paper | Patent)[]) {
  return records.map(record => [
    record.source, "publication_number" in record ? record.publication_number : record.id,
    "doi" in record ? record.doi : null, record.title, record.url,
  ].filter(Boolean).join(" · ").replace(/[\r\n]+/g, " "));
}

export function exportBrief(contents: string, records: (Paper | Patent)[]) {
  const lines = referenceLines(records);
  return lines.length ? contents + "\n\nSELECTED SOURCES:\n" + lines.join("\n") : contents;
}
