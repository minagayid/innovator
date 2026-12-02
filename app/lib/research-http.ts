// Framework-neutral, shared by the native Worker and the Vercel Node ingress.
import { lookupPaper, searchPapers } from "./research-index.ts";
import { parseResearchQuery } from "../api/research/input.ts";

const evidenceBoundary = "These are sourced index records for research navigation, not peer review or patentability determinations.";
const unavailable = "The research indexes are temporarily unavailable. Try again shortly.";
const json = (body: unknown, status = 200) => Response.json(body, {
  status, headers: { "Cache-Control": "no-store" },
});

export async function getResearchResponse(parameters: URLSearchParams, fetcher: typeof fetch = fetch) {
  const parsed = parseResearchQuery(parameters.get("q"));
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  const result = await searchPapers(parsed.query, fetcher);
  if (!result.sources.length) return json({ error: unavailable, ...result }, 503);
  return json({ query: parsed.query, ...result, evidenceBoundary });
}

export async function getScholarResponse(parameters: URLSearchParams, fetcher: typeof fetch = fetch) {
  const input = (parameters.get("paper") ?? "").trim();
  if (input.length < 3 || input.length > 300) {
    return json({ error: "Enter a DOI, paper URL, or title between 3 and 300 characters." }, 400);
  }
  const result = await lookupPaper(input, fetcher);
  if (!result.paper) return result.unavailable.length
    ? json({ error: unavailable, unavailable: result.unavailable }, 503)
    : json({ error: "No indexed record matched that paper. Try the exact title or DOI." }, 404);
  return json({ paper: result.paper, related: result.related, source: result.paper.source, unavailable: result.unavailable, evidenceBoundary });
}
