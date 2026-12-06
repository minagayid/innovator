import { NextRequest, NextResponse } from "next/server";
import { parseResearchQuery } from "./input";
import { searchPapers, searchPatents } from "../../lib/unified-search";

export const dynamic = "force-dynamic";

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
export async function GET(request: NextRequest) {
  const parsed = parseResearchQuery(request.nextUrl.searchParams.get("q"));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const [{ papers, statuses: paperStatuses }, { patents, statuses: patentStatuses }] = await Promise.all([
    searchPapers(parsed.query),
    request.nextUrl.searchParams.get("scope") === "papers" ? Promise.resolve({ patents: [], statuses: [] }) : searchPatents(parsed.query),
  ]);
  const sourceStatus = [...paperStatuses, ...patentStatuses];
  const liveSources = sourceStatus.filter((entry) => entry.ok);
  const failedSources = sourceStatus.filter((entry) => !entry.ok && !entry.error?.startsWith("not_configured"));

  if (liveSources.length === 0) {
    console.log("research search outage", JSON.stringify(sourceStatus));
    return NextResponse.json(
      {
        error: "The research indexes are temporarily unavailable.",
        query: parsed.query,
        results: [],
        papers: [],
        patents: [],
        sources: [],
        sourceStatus,
        evidenceBoundary: EVIDENCE_BOUNDARY,
      },
      { status: 503 },
    );
  }

  if (failedSources.length > 0) {
    console.log("research search partial failure", JSON.stringify(failedSources));
  }

  // Backwards-compatible `results` keeps the old paper shape for the studio.
  const results = papers.map((item) => ({
    id: item.id,
    title: item.title,
    authors: item.authors,
    year: item.year,
    venue: item.venue,
    url: item.url,
    source: item.source,
    evidence: item.evidence,
  }));
  const patentResults = patents.map((item) => ({
    id: item.id,
    title: item.title,
    authors: item.inventors,
    year: item.dates.publication ? Number.parseInt(item.dates.publication.slice(0, 4), 10) || null : null,
    venue: item.assignee || "Patent record",
    url: item.url,
    source: item.source,
    evidence: item.evidence,
  }));

  return NextResponse.json({
    query: parsed.query,
    results: [...results, ...patentResults],
    papers,
    patents,
    sources: [...new Set([...papers.map((item) => item.source), ...patents.map((item) => item.source)])],
    sourceStatus,
    evidenceBoundary: EVIDENCE_BOUNDARY,
  });
}
