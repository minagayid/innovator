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

test("node ingress registers both unified search routes", () => {
  const handlers = researchPreviewHandlers();
  assert.equal(handlers.has("/api/research"), true);
  assert.equal(handlers.has("/api/patent"), true);
  assert.equal(handlers.size, 2);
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
