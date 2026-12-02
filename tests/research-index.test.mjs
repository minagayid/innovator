import { test } from "node:test";
import assert from "node:assert/strict";
import { parseDoi, searchPapers, lookupPaper } from "../app/lib/research-index.ts";

const doi = "10.48550/arxiv.1706.03762";
const title = "Attention Is All You Need";
const crossref = (value = doi) => ({ DOI: value, title: [title], URL: "javascript:alert(0)" });

test("search reports provider failures without discarding usable indexed results", async () => {
  const result = await searchPapers(title, async (url) => url.host === "api.openalex.org"
    ? new Response("", { status: 429 })
    : Response.json({ message: { items: [crossref(), crossref(), crossref("10.1126/example")] } }));
  assert.deepEqual(result.unavailable, ["OpenAlex"]);
  assert.deepEqual(result.sources, ["Crossref"]);
  assert.equal(result.results.length, 2);
  assert.equal(result.results[0].url, `https://doi.org/${doi}`);
});

test("distinguishes empty indexes from malformed or unavailable indexes", async () => {
  const result = await searchPapers("nothing", async (url) => url.host === "api.openalex.org"
    ? Response.json({ unexpected: [] })
    : Response.json({ message: { items: [] } }));
  assert.deepEqual(result, { results: [], unavailable: ["OpenAlex"], sources: ["Crossref"] });
});

test("exact DOI lookup resolves a DataCite DOI during an OpenAlex outage", async () => {
  const result = await lookupPaper("https://doi.org/10.48550/arXiv.1706.03762", async (url) => {
    if (url.host === "api.openalex.org") throw new Error("network unavailable");
    if (url.host === "api.datacite.org") return Response.json({ data: { attributes: {
      doi, titles: [{ title }], creators: [{ name: "Ashish Vaswani" }], publicationYear: 2017, publisher: "arXiv",
    } } });
    if (url.pathname.includes("/10.")) return new Response("", { status: 404 });
    return Response.json({ message: { items: [] } });
  });
  assert.equal(result.paper?.source, "DataCite");
  assert.equal(result.paper?.doi, doi);
  assert.equal(result.paper?.title, title);
  assert.deepEqual(result.related, []);
  assert.equal(parseDoi("https://invalid.example/" + doi), null);
});

test("public index recovery sends no app credentials or referrer and confines the request to indexes", async () => {
  const { publicIndexFetch } = await import("../app/lib/public-research-client.ts");
  const call = publicIndexFetch(async (url, options) => {
    assert.equal(url.host, "api.crossref.org");
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    assert.deepEqual(options.headers, { Accept: "application/json" });
    return Response.json({ message: { items: [] } });
  });
  await assert.rejects(call("https://unlisted.example/index"), /unavailable/);
  await call("https://api.crossref.org/works", { headers: { Authorization: "example" } });
});
