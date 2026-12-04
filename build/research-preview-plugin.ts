import type { IncomingMessage } from "node:http";
import { Readable } from "node:stream";
import type { Plugin } from "vite";
import { cloudflareFreeDisclosure } from "../app/api/disclosure/cloudflare-provider.ts";
import { parseDisclosureBody, readBoundedBody, RequestBodyTooLargeError } from "../app/api/disclosure/input.ts";
import { parseResearchQuery } from "../app/api/research/input.ts";
import { searchPapers, searchPatents } from "../app/lib/unified-search.ts";

const EVIDENCE_BOUNDARY =
  "These are sourced records for research navigation, not peer-review, truth, novelty, or patentability determinations.";
const PATENT_BOUNDARY =
  "These are sourced patent records for research navigation, not peer-review, truth, novelty, freedom-to-operate, or patentability determinations.";
const UNAVAILABLE = "The research indexes are temporarily unavailable.";
const PATENT_UNAVAILABLE = "The patent indexes are temporarily unavailable.";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

async function researchResponse(parameters: URLSearchParams): Promise<Response> {
  const parsed = parseResearchQuery(parameters.get("q"));
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  const [{ papers, statuses: paperStatuses }, { patents, statuses: patentStatuses }] = await Promise.all([
    searchPapers(parsed.query),
    searchPatents(parsed.query),
  ]);
  const sourceStatus = [...paperStatuses, ...patentStatuses];
  if (!sourceStatus.some((entry) => entry.ok)) {
    console.log("research search outage", parsed.query, JSON.stringify(sourceStatus));
    return json({ error: UNAVAILABLE, query: parsed.query, results: [], papers: [], patents: [], sources: [], sourceStatus, evidenceBoundary: EVIDENCE_BOUNDARY }, 503);
  }
  const results = papers.map((item) => ({
    id: item.id, title: item.title, authors: item.authors, year: item.year, venue: item.venue, url: item.url, source: item.source, evidence: item.evidence,
  }));
  const patentResults = patents.map((item) => ({
    id: item.id, title: item.title, authors: item.inventors,
    year: item.dates.publication ? Number.parseInt(item.dates.publication.slice(0, 4), 10) || null : null,
    venue: item.assignee || "Patent record", url: item.url, source: item.source, evidence: item.evidence,
  }));
  return json({
    query: parsed.query,
    results: [...results, ...patentResults],
    papers,
    patents,
    sources: [...new Set([...papers.map((item) => item.source), ...patents.map((item) => item.source)])],
    sourceStatus,
    evidenceBoundary: EVIDENCE_BOUNDARY,
  });
}

async function patentResponse(parameters: URLSearchParams): Promise<Response> {
  const parsed = parseResearchQuery(parameters.get("q"));
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  const { patents, statuses } = await searchPatents(parsed.query);
  if (!statuses.some((entry) => entry.ok)) {
    console.log("patent search outage", parsed.query, JSON.stringify(statuses));
    return json({ error: PATENT_UNAVAILABLE, query: parsed.query, patents: [], sources: [], sourceStatus: statuses, evidenceBoundary: PATENT_BOUNDARY }, 503);
  }
  return json({
    query: parsed.query,
    patents,
    sources: [...new Set(patents.map((item) => item.source))],
    sourceStatus: statuses,
    evidenceBoundary: PATENT_BOUNDARY,
  });
}

export function researchPreviewHandlers(): Map<string, (parameters: URLSearchParams) => Promise<Response>> {
  return new Map([
    ["/api/research", researchResponse],
    ["/api/patent", patentResponse],
  ]);
}

async function disclosureResponse(request: IncomingMessage): Promise<Response> {
  let body: string;
  try {
    body = await readBoundedBody({
      headers: new Headers({ "Content-Length": request.headers["content-length"] ?? "" }),
      body: Readable.toWeb(request) as unknown as ReadableStream<Uint8Array>,
    });
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) return json({ error: "Request body is too large." }, 413);
    return json({ error: "Request body must be valid JSON." }, 400);
  }
  const parsed = parseDisclosureBody(body);
  if (!parsed.ok) return json({ error: parsed.error }, parsed.status);
  if (!parsed.value.cloudflareConsent) return json({ error: "Explicit Cloudflare consent is required." }, 400);
  return json(await cloudflareFreeDisclosure(parsed.value.notes, parsed.value.category));
}

/**
 * Node ingress for unified search and opted-in Cloudflare disclosures.
 *
 * Why this exists: the app runs under Workerd (vite preview), and Workerd's
 * fetch cannot do outbound TLS through an egress proxy — it fails every
 * external call with `WRONG_VERSION_NUMBER`, which is exactly the silent
 * empty-results failure production showed. Node's fetch honours the proxy
 * and has working TLS, so search requests and the explicit Cloudflare route are intercepted
 * here, in the Node preview-server process, before they reach Workerd.
 * All other traffic stays in Workerd. Gated by INNOVATOR_NODE_RESEARCH=1
 * (set in Dockerfile.vercel, mirroring the release/server-research-dec02
 * branch); without it the Workerd route files answer instead, with the
 * same 400/503 contract.
 */
export function researchPreview(): Plugin {
  const handlers = researchPreviewHandlers();
  let active = 0;
  let activeDisclosures = 0;
  return {
    name: "innovator-research-node-ingress",
    enforce: "pre",
    configurePreviewServer(server) {
      if (process.env.INNOVATOR_NODE_RESEARCH !== "1") return;
      server.middlewares.use(async (request, response, next) => {
        // Accept only exact origin-relative paths. All other app traffic stays in Workerd.
        const target = request.url ?? "";
        if (!target.startsWith("/") || target.startsWith("//")) return next();
        const queryStart = target.indexOf("?");
        const path = queryStart < 0 ? target : target.slice(0, queryStart);
        const handler = handlers.get(path);
        const query = queryStart < 0 ? "" : target.slice(queryStart + 1);
        const isDisclosure = request.method === "POST" && path === "/api/disclosure"
          && new URLSearchParams(query).get("provider") === "cloudflare";
        if (!isDisclosure && (!handler || request.method !== "GET")) return next();
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.setHeader("Cache-Control", "no-store");
        response.setHeader("X-Content-Type-Options", "nosniff");
        if (target.length > 4096 || (isDisclosure ? activeDisclosures >= 4 : active >= 16)) {
          const tooLong = target.length > 4096;
          response.statusCode = tooLong ? 414 : 503;
          if (!tooLong) response.setHeader("Retry-After", "5");
          response.end(JSON.stringify({ error: tooLong ? "URL is too long." : "The service is busy. Try again shortly." }));
          return;
        }
        if (isDisclosure) {
          activeDisclosures++;
          try {
            const result = await disclosureResponse(request);
            response.statusCode = result.status;
            response.end(await result.text());
          } catch {
            response.statusCode = 503;
            response.end(JSON.stringify({ error: "Cloudflare disclosure is temporarily unavailable." }));
          } finally {
            activeDisclosures--;
          }
          return;
        }
        if (!handler) return next();
        active++;
        try {
          const params = new URLSearchParams(query);
          const result = await handler(params);
          response.statusCode = result.status;
          response.end(await result.text());
        } catch {
          response.statusCode = 503;
          response.end(JSON.stringify({ error: "The research indexes are temporarily unavailable. Try again shortly." }));
        } finally {
          active--;
        }
      });
    },
  };
}
