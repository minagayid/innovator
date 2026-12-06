import { NextRequest, NextResponse } from "next/server";
import { lookupScholar } from "../../lib/scholar-lookup";
export const dynamic = "force-dynamic";
export async function GET(request: NextRequest) {
  const {status, body} = await lookupScholar(request.nextUrl.searchParams.get("paper") ?? "");
  return NextResponse.json(body, {status});
}
