import { parseResearchQuery } from "./input.ts";
import { searchPapers, searchPatents } from "../../lib/unified-search.ts";
import { patentCoverage } from "../../lib/patent-coverage.ts";
import { exactDate, publicationWindow } from "../../lib/publication-cutoff.ts";

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const EVIDENCE_BOUNDARY =
  "These are sourced records for research navigation, not peer-review, truth, novelty, or patentability determinations.";

/**
 * GET /api/research?q=...
 * Unified papers + patents search (Piece 1). Papers come from OpenAlex,
 * Crossref, Europe PMC, PubMed, Semantic Scholar, arXiv and CORE — all free,
 * no key. Patents come from Google Patents XHR (cached, best-effort) with
 * PATENTSCOPE / Espacenet / Google Patents link-outs.
 *
 * Failure contract (changed in Piece 1): an upstream failure is logged
 * server-side per source and reported in `sourceStatus`. If EVERY source
 * fails the route returns 503 — never a silent 200 with empty results.
 * Empty query still returns 400.
 */
export async function researchResponse(parameters: URLSearchParams) {
  const parsed = parseResearchQuery(parameters.get("q"));
  if (!parsed.ok) return json({ error: parsed.error }, 400);

  const cutoffParams = parameters.getAll("publishedThrough");
  const cutoffInput = cutoffParams[0];
  const cutoff = cutoffInput === undefined ? undefined : exactDate(cutoffInput);
  if (cutoff === null || cutoffParams.length > 1) {
    return json({ error: "Provide one valid publication date as YYYY-MM-DD." }, 400);
  }
  const englishInputs = parameters.getAll("englishPatentTopic");
  const english = englishInputs[0] === undefined ? undefined : parseResearchQuery(englishInputs[0]);
  if (englishInputs.length > 1 || (english && (!english.ok || !cutoff || !/[a-z]/i.test(english.query) || /\p{Script=Arabic}/u.test(english.query)))) {
    return json({ error: "Provide one English patent topic with a publication cutoff." }, 400);
  }
  const [
    { papers, statuses: paperStatuses, dateReview: paperDateReview },
    { patents, statuses: patentStatuses, dateReview: patentDateReview },
  ] = await Promise.all([
    searchPapers(parsed.query, cutoff),
    searchPatents(parsed.query, cutoff, english?.ok ? english.query : undefined),
  ]);
  const sourceStatus = [...paperStatuses, ...patentStatuses];
  const coverage = patentCoverage(patentStatuses);
  // Queries are returned to the requesting UI, not written to provider-status logs.
  const displayedSourceStatus = cutoff ? sourceStatus.map((entry) => {
    if (entry.source === "Google Patents") return { ...entry, query: parsed.query };
    if (entry.source === "EPO OPS" && !entry.error?.startsWith("english_topic_required") &&
       !entry.error?.startsWith("not_configured")) {
      return { ...entry, query: english?.ok ? english.query : parsed.query };
    }
    return entry;
  }) : sourceStatus;
  const liveSources = sourceStatus.filter((entry) => entry.ok);
  const failedSources = sourceStatus.filter((entry) => !entry.ok && !entry.error?.startsWith("not_configured"));

  if (liveSources.length === 0) {
    console.log("research search outage", JSON.stringify(sourceStatus));
    return json(
      {
        error: "The research indexes are temporarily unavailable.",
        query: parsed.query,
        publicationCutoff: cutoff ?? null,
        patentCoverage: coverage,
        results: [],
        papers: [],
        patents: [],
        sources: [],
        sourceStatus: displayedSourceStatus,
        evidenceBoundary: EVIDENCE_BOUNDARY,
      },
      503,
    );
  }

  if (failedSources.length > 0) {
    console.log("research search partial failure", JSON.stringify(failedSources));
  }

  // Backwards-compatible `results` keeps the old paper shape for the studio.
  const results = papers.map((item) => ({
    id: item.id,
    kind: "paper",
    title: item.title,
    authors: item.authors,
    year: item.year,
    publicationDate: item.publicationDate ?? (item.year ? String(item.year) : null),
    venue: item.venue,
    url: item.url,
    source: item.source,
    evidence: item.evidence,
  }));
  const patentResults = patents.map((item) => ({
    id: item.id,
    kind: "patent",
    title: item.title,
    authors: item.inventors,
    year: item.dates.publication ? Number.parseInt(item.dates.publication.slice(0, 4), 10) || null : null,
    publicationDate: publicationWindow(item.dates.publication, true)?.display ?? null,
    venue: item.assignee || "Patent record",
    url: item.url,
    source: item.source,
    evidence: item.evidence,
  }));

  return json({
    query: parsed.query,
    publicationCutoff: cutoff ?? null,
    patentCoverage: coverage,
    dateReview: cutoff ? { papers: paperDateReview ?? [], patents: patentDateReview ?? [] } : undefined,
    searchCoverage: cutoff ? {
      mode: "indexed_sample",
      publicationField: "source_publication_metadata",
      inclusive: true,
      providerDateHint: ["OpenAlex","Crossref","Europe PMC","PubMed","Semantic Scholar","Google Patents","EPO OPS"],
      locallyScreenedOnly: ["arXiv","CORE"],
      note: "Coverage is bounded by source access, ranking, and result limits. The date is a calendar-day filter, not a legal determination.",
    } : undefined,
    results: [...results, ...patentResults],
    papers,
    patents,
    sources: [...new Set([...papers.map((item) => item.source), ...patents.map((item) => item.source)])],
    sourceStatus: displayedSourceStatus,
    evidenceBoundary: EVIDENCE_BOUNDARY,
  });
}
