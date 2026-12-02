import type { NextRequest } from "next/server";
import { getScholarResponse } from "../../lib/research-http";

export const dynamic = "force-dynamic";
export const GET = (request: NextRequest) => getScholarResponse(request.nextUrl.searchParams);
