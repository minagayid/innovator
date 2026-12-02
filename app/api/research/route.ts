import { NextRequest, NextResponse } from "next/server";
import { searchPapers } from "../../lib/research-index";
import { parseResearchQuery } from "./input";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const parsed = parseResearchQuery(request.nextUrl.searchParams.get("q"));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  const result = await searchPapers(parsed.query);
  if (result.sources.length === 0) {
    return NextResponse.json({ error: "The research indexes are temporarily unavailable. Try again shortly.", ...result }, { status: 503 });
  }
  return NextResponse.json({
    query: parsed.query,
    ...result,
    evidenceBoundary: "These are sourced records for research navigation, not peer review or patentability determinations.",
  });
}
