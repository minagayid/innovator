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
