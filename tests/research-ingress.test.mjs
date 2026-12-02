import assert from "node:assert/strict";
import test from "node:test";
import { researchPreview } from "../build/research-preview-plugin.ts";

function setup(fetcher, enabled = true) {
  let middleware;
  const prior = process.env.INNOVATOR_NODE_RESEARCH;
  if (enabled) process.env.INNOVATOR_NODE_RESEARCH = "1";
  else delete process.env.INNOVATOR_NODE_RESEARCH;
  try {
    researchPreview(fetcher).configurePreviewServer({ middlewares: { use(fn) { middleware = fn; } } });
  } finally {
    if (prior === undefined) delete process.env.INNOVATOR_NODE_RESEARCH;
    else process.env.INNOVATOR_NODE_RESEARCH = prior;
  }
  return middleware;
}

async function issue(middleware, url, method = "GET") {
  const response = { headers: {}, setHeader(key, value) { this.headers[key] = value; },
    end(body) { this.body = JSON.parse(body); } };
  await middleware({ url, method }, response, () => { response.delegated = true; });
  return response;
}

test("intercepts only configured read-only literature endpoints", async () => {
  let calls = 0;
  const fetcher = async () => { calls++; throw new Error("must not be called"); };
  assert.equal(setup(fetcher, false), undefined);
  const middleware = setup(fetcher);
  for (const p of ["/api/projects", "/api/research/other", "//site.test/api/research", "/research"]) {
    assert.equal((await issue(middleware, p)).delegated, true);
  }
  assert.equal((await issue(middleware, "/api/research", "POST")).delegated, true);
  assert.equal((await issue(middleware, "/api/research?q=")).statusCode, 400);
  assert.equal((await issue(middleware, "/api/research?q=" + "x".repeat(4096))).statusCode, 414);
  assert.equal(calls, 0);
});

test("returns both sourced DOI records and service failures accurately", async () => {
  const doi = "10.1038/nature13883";
  const middleware = setup(async (url, init) => {
    assert.equal(init.redirect, "error");
    assert.ok(["api.openalex.org", "api.crossref.org", "api.datacite.org"].includes(url.hostname));
    if (url.hostname !== "api.crossref.org") throw new Error("fixture offline");
    const record = { DOI: doi, title: ["Passive cooling"], URL: "https://doi.org/" + doi };
    return Response.json({ message: url.pathname === "/works" ? { items: [record] } : record });
  });
  const search = await issue(middleware, "/api/research?q=passive+cooling");
  assert.equal(search.statusCode, 200);
  assert.equal(search.body.results[0].doi, doi);
  assert.deepEqual(search.body.unavailable, ["OpenAlex"]);
  assert.equal(search.headers["Cache-Control"], "no-store");
  const exact = await issue(middleware, "/api/scholar?paper=" + encodeURIComponent(doi));
  assert.equal(exact.statusCode, 200);
  assert.equal(exact.body.paper.doi, doi);
  const offline = await issue(setup(async () => { throw new Error("fixture offline"); }), "/api/research?q=passive");
  assert.equal(offline.statusCode, 503);
  assert.deepEqual(offline.body.unavailable, ["OpenAlex", "Crossref"]);
});
