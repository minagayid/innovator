import assert from "node:assert/strict";
import { Readable } from "node:stream";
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

test("the Node disclosure route requires consent and returns Cloudflare provenance", async (t) => {
  const prior = process.env.INNOVATOR_NODE_RESEARCH;
  process.env.INNOVATOR_NODE_RESEARCH = "1";
  t.after(() => {
    if (prior === undefined) delete process.env.INNOVATOR_NODE_RESEARCH;
    else process.env.INNOVATOR_NODE_RESEARCH = prior;
  });
  const gateway = t.mock.method(globalThis, "fetch", async (url, { headers, body }) => {
    assert.equal(url, "https://project-ai-gateway.minagayid.workers.dev/v1/chat/completions");
    assert.equal(headers.Origin, "https://innovator-proxy.vercel.app");
    assert.equal(JSON.parse(body).project, "innovator");
    assert.equal(JSON.parse(body).consent, true);
    return Response.json({ choices: [{ message: { content: "A synthetic draft." } }] });
  });
  const server = fakeServer();
  researchPreview().configurePreviewServer(server);
  const [middleware] = server.captured;
  let delegated = false;
  await middleware({ url: "/api/disclosure", method: "POST" }, fakeResponse(), () => { delegated = true; });
  assert.equal(delegated, true);

  async function send(flags) {
    const body = Buffer.from(JSON.stringify({ notes: "A test design brief", ...flags }));
    const request = Object.assign(Readable.from([body]), {
      url: "/api/disclosure?provider=cloudflare",
      method: "POST",
      headers: { "content-length": String(body.byteLength) },
    });
    const response = fakeResponse();
    await middleware(request, response, () => { throw new Error("Cloudflare disclosure was not routed through Node"); });
    return response;
  }

  assert.equal((await send({})).statusCode, 400);
  assert.equal(gateway.mock.callCount(), 0);
  const response = await send({ cloudflareConsent: true });
  assert.equal(response.statusCode, 200);
  const result = JSON.parse(response.body);
  assert.equal(result.mode, "cloudflare-free-live");
  assert.equal(result.provenance.provider, "Cloudflare Workers AI");
  assert.equal(gateway.mock.callCount(), 1);
});
