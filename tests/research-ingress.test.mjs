import assert from "node:assert/strict";
import test from "node:test";
import { researchPreview, researchPreviewHandlers } from "../build/research-preview-plugin.ts";

function fakeServer() {
  const middlewares = [];
  return {
    middlewares: { use: (fn) => middlewares.push(fn) },
    captured: middlewares,
  };
}

function fakeResponse() {
  const headers = {};
  return {
    headers,
    statusCode: 200,
    body: "",
    setHeader: (name, value) => { headers[name] = value; },
    end: function (text) { this.body = text; },
  };
}

test("node ingress registers the unified search and Scholar routes", () => {
  const handlers = researchPreviewHandlers();
  assert.equal(handlers.has("/api/research"), true);
  assert.equal(handlers.has("/api/patent"), true);
  assert.equal(handlers.has("/api/scholar"), true);
  assert.equal(handlers.size, 3);
});

test("node ingress stays off without INNOVATOR_NODE_RESEARCH=1", () => {
  const prior = process.env.INNOVATOR_NODE_RESEARCH;
  delete process.env.INNOVATOR_NODE_RESEARCH;
  try {
    const server = fakeServer();
    researchPreview().configurePreviewServer(server);
    assert.equal(server.captured.length, 0);
  } finally {
    if (prior === undefined) delete process.env.INNOVATOR_NODE_RESEARCH;
    else process.env.INNOVATOR_NODE_RESEARCH = prior;
  }
});

test("node ingress passes non-search paths through and rejects empty queries with 400", async () => {
  const prior = process.env.INNOVATOR_NODE_RESEARCH;
  process.env.INNOVATOR_NODE_RESEARCH = "1";
  try {
    const server = fakeServer();
    researchPreview().configurePreviewServer(server);
    assert.equal(server.captured.length, 1);
    const middleware = server.captured[0];

    let nextCalled = false;
    await middleware({ url: "/other", method: "GET" }, fakeResponse(), () => { nextCalled = true; });
    assert.equal(nextCalled, true);

    for (const path of ["/api/research", "/api/patent"]) {
      const response = fakeResponse();
      await middleware({ url: path, method: "GET" }, response, () => { throw new Error("next() should not be called for a search route"); });
      assert.equal(response.statusCode, 400);
      assert.match(response.body, /research query is required/i);
    }
  } finally {
    if (prior === undefined) delete process.env.INNOVATOR_NODE_RESEARCH;
    else process.env.INNOVATOR_NODE_RESEARCH = prior;
  }
});

test("a timed-out OpenAlex preserves the Crossref record; an outage returns 503", async (t) => {
  const fixture = { DOI: "10.0000/fixture", title: ["Synthetic urban shade study"] };
  let crossrefAvailable = true;
  t.mock.method(globalThis, "fetch", async (input) => {
    const host = new URL(input).hostname;
    if (host === "api.openalex.org") throw new DOMException("Synthetic timeout", "TimeoutError");
    if (host === "api.crossref.org" && crossrefAvailable) {
      return Response.json({ message: { items: [fixture] } });
    }
    return new Response(null, { status: 403 });
  });
  const search = researchPreviewHandlers().get("/api/research");
  const parameters = new URLSearchParams({ q: "synthetic urban shade fixture" });
  const partial = await search(parameters);
  assert.equal(partial.status, 200);
  const data = await partial.json();
  assert.deepEqual(data.papers.map(({ source, doi }) => [source, doi]), [["Crossref", fixture.DOI]]);
  assert.match(data.sourceStatus.find((entry) => entry.source === "OpenAlex").error, /timed out/);
  crossrefAvailable = false;
  const outage = await search(parameters);
  assert.equal(outage.status, 503);
  assert.deepEqual((await outage.json()).results, []);
});

test("Scholar uses the Node ingress and retains an exact Crossref record", async (t) => {
  const previous = process.env.INNOVATOR_NODE_RESEARCH;
  process.env.INNOVATOR_NODE_RESEARCH = "1";
  let crossrefRequests = 0;
  t.mock.method(globalThis, "fetch", async (input) => {
    const url = new URL(input);
    if (url.hostname === "api.openalex.org") return new Response(null, {status: 429});
    assert.equal(url.hostname, "api.crossref.org");
    crossrefRequests++;
    return url.pathname === "/works" ? Response.json({message: {items: []}}) :
      Response.json({message: {DOI: "10.0000/fixture", title: ["Synthetic urban shade study"]}});
  });
  try {
    const server = fakeServer();
    researchPreview().configurePreviewServer(server);
    const response = fakeResponse();
    await server.captured[0]({url: "/api/scholar?paper=10.0000%2Ffixture", method: "GET"}, response,
      () => { throw new Error("Scholar should not fall through to Workerd"); });
    assert.equal(response.statusCode, 200);
    assert.equal(JSON.parse(response.body).paper.doi, "10.0000/fixture");
    assert.equal(JSON.parse(response.body).source, "Crossref");
    assert.equal(crossrefRequests, 2);
    assert.equal(response.headers["Cache-Control"], "no-store");
  } finally {
    if (previous === undefined) delete process.env.INNOVATOR_NODE_RESEARCH;
    else process.env.INNOVATOR_NODE_RESEARCH = previous;
  }
});

function googlePatentsFixturePage(start) {
  return {
    results: {
      cluster: Array.from({ length: 10 }, (_, i) => ({
        result: [{
          patent: {
            title: `Solar panel widget ${start + i}`,
            snippet: "A solar panel device for testing.",
            publication_number: `US100000${start + i}B2`,
            inventor: "Test Inventor",
            assignee: "Test Assignee",
            priority_date: "2020-01-01",
            filing_date: "2020-06-01",
            publication_date: "2021-01-01",
            grant_date: "2021-06-01",
          },
        }],
      })),
    },
  };
}

test("Google Patents serves the last good cache when it 503s, and a partial fetch never downgrades it", async (t) => {
  const query = "solar panels cache fixture";
  let mode = "ok"; // "ok" | "down" | "partial"
  t.mock.method(globalThis, "fetch", async (input) => {
    const url = new URL(input);
    if (url.hostname !== "patents.google.com") return new Response(null, { status: 403 });
    if (mode === "down") return new Response(null, { status: 503 });
    const pageNumber = Number(new URLSearchParams(url.searchParams.get("url") ?? "").get("page") ?? 0);
    if (mode === "partial" && pageNumber > 0) return new Response(null, { status: 503 });
    return Response.json(googlePatentsFixturePage(pageNumber * 10));
  });
  const search = researchPreviewHandlers().get("/api/patent");
  const parameters = new URLSearchParams({ q: query });

  // Warm the cache: 3 pages x 10 rows, capped at 20 patents.
  const warm = await search(parameters);
  assert.equal(warm.status, 200);
  assert.equal((await warm.json()).patents.length, 20);

  // Move past the 60-minute TTL, then take Google down: the stale cache serves.
  const realNow = Date.now;
  Date.now = () => realNow() + 61 * 60 * 1000;
  try {
    mode = "down";
    const stale = await search(parameters);
    assert.equal(stale.status, 200);
    const staleData = await stale.json();
    assert.equal(staleData.patents.length, 20);
    assert.match(staleData.sourceStatus.find((entry) => entry.source === "Google Patents").error, /temporarily unavailable/);

    // A partial fetch (page 0 only) must not downgrade the cached 20.
    mode = "partial";
    const kept = await search(parameters);
    assert.equal(kept.status, 200);
    const keptData = await kept.json();
    assert.equal(keptData.patents.length, 20);
    assert.match(keptData.sourceStatus.find((entry) => entry.source === "Google Patents").error, /partial/);
  } finally {
    Date.now = realNow;
  }
});
