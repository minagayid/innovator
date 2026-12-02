import type { Plugin } from "vite";
import { getResearchResponse, getScholarResponse } from "../app/lib/research-http.ts";

type ResearchHandler = typeof getResearchResponse;

export function researchPreview(fetcher: typeof fetch = fetch): Plugin {
  const handlers = new Map<string, ResearchHandler>([
    ["/api/research", getResearchResponse],
    ["/api/scholar", getScholarResponse],
  ]);
  let active = 0;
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
        if (!handler || request.method !== "GET") return next();
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.setHeader("Cache-Control", "no-store");
        response.setHeader("X-Content-Type-Options", "nosniff");
        if (target.length > 4096 || active >= 16) {
          const tooLong = target.length > 4096;
          response.statusCode = tooLong ? 414 : 503;
          if (!tooLong) response.setHeader("Retry-After", "5");
          response.end(JSON.stringify({ error: tooLong ? "URL is too long." : "Search is busy. Try again shortly." }));
          return;
        }
        active++;
        try {
          const params = new URLSearchParams(queryStart < 0 ? "" : target.slice(queryStart + 1));
          const result = await handler(params, fetcher);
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
