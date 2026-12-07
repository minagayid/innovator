import { NextRequest, NextResponse } from "next/server";
import { parseResearchQuery } from "../research/input";
import { searchPatents } from "../../lib/unified-search";

export const dynamic = "force-dynamic";

const EVIDENCE_BOUNDARY =
  "These are sourced patent records for research navigation, not peer-review, truth, novelty, freedom-to-operate, or patentability determinations.";

/**
 * GET /api/patent?q=...  (singular "patent")
 * Patents-only endpoint (Piece 1). Same contract as /api/research:
 * empty query → 400; every upstream failure is logged server-side and
 * reported in `sourceStatus`; if every live patent source fails → 503,
 * never a silent 200 with empty results.
 *
 * Free sources only: Google Patents XHR (cached, best-effort — never the
 * sole dependency) and EPO OPS (live when its free key is registered;
 * degrades to not_configured without it) with PATENTSCOPE / Espacenet /
 * Google Patents link-outs per result. USPTO PatentSearch is still an
 * env-var-gated stub until its free key is registered (see
 * unified-search.ts). Never scraped: Google Scholar, PATENTSCOPE search,
 * Espacenet, Lens.
 */
export async function GET(request: NextRequest) {
  const parsed = parseResearchQuery(request.nextUrl.searchParams.get("q"));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const { patents, statuses } = await searchPatents(parsed.query);
  const liveSources = statuses.filter((entry) => entry.ok);
  const failedSources = statuses.filter((entry) => !entry.ok && !entry.error?.startsWith("not_configured"));

  if (liveSources.length === 0) {
    console.log("patent search outage", JSON.stringify(statuses));
    return NextResponse.json(
      {
        error: "The patent indexes are temporarily unavailable.",
        query: parsed.query,
        patents: [],
        sources: [],
        sourceStatus: statuses,
        evidenceBoundary: EVIDENCE_BOUNDARY,
      },
      { status: 503 },
    );
  }

  if (failedSources.length > 0) {
    console.log("patent search partial failure", JSON.stringify(failedSources));
  }

  return NextResponse.json({
    query: parsed.query,
    patents,
    sources: [...new Set(patents.map((item) => item.source))],
    sourceStatus: statuses,
    evidenceBoundary: EVIDENCE_BOUNDARY,
  });
}
