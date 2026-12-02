import { NextRequest, NextResponse } from "next/server";
import { lookupPaper } from "../../lib/research-index";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const input = (request.nextUrl.searchParams.get("paper") ?? "").trim();
  if (input.length < 3 || input.length > 300) {
    return NextResponse.json({ error: "Enter a DOI, paper URL, or title between 3 and 300 characters." }, { status: 400 });
  }
  const result = await lookupPaper(input);
  if (!result.paper) {
    return result.unavailable.length
      ? NextResponse.json({ error: "An index is unavailable, so this lookup is incomplete. Try again shortly." }, { status: 503 })
      : NextResponse.json({ error: "No indexed record matched that paper. Try the exact title or DOI." }, { status: 404 });
  }
  return NextResponse.json({
    paper: result.paper,
    related: result.related,
    source: result.paper.source,
    unavailable: result.unavailable,
    evidenceBoundary: "These are sourced index records for research navigation, not peer review or patentability determinations.",
  });
}
