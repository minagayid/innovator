import type { NextRequest } from "next/server";
import { researchResponse } from "./response";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return researchResponse(request.nextUrl.searchParams);
}
