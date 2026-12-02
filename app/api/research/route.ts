import type { NextRequest } from "next/server";
import { getResearchResponse } from "../../lib/research-http";

export const dynamic = "force-dynamic";
export const GET = (request: NextRequest) => getResearchResponse(request.nextUrl.searchParams);
