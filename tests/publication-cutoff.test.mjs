import assert from "node:assert/strict";
import test from "node:test";
import { classifyPublication, crossrefParts, exactDate, nextDate, publicationWindow, pubmedDate } from "../app/lib/publication-cutoff.ts";
import { researchPreviewHandlers } from "../build/research-preview-plugin.ts";
import { googlePatentsPageUrl } from "../app/lib/unified-search.ts";
import { buildEpoCql } from "../app/lib/epo-ops.ts";

test("strict Gregorian parsing and inclusive day", () => {
  assert.equal(exactDate("2024-02-29"), "2024-02-29");
  for (const value of ["0000-01-01","2023-02-29","2024-13-01","2024-2-29","2024-02-30","2024-02-29T00:00:00Z"]) assert.equal(exactDate(value), null);
  assert.equal(nextDate("2024-02-29"), "2024-03-01");
  assert.equal(classifyPublication("2024-02-29", "2024-02-29"),"in_scope");
  assert.equal(classifyPublication("2024-03-01", "2024-02-29"),"after");
});

test("month and year precision are never filled in to fabricate eligibility", () => {
  assert.equal(publicationWindow("2024-02")?.through, "2024-02-29");
  assert.equal(classifyPublication("2024-02", "2024-02-15"), "date_unverified");
  assert.equal(classifyPublication("2024", "2024-02-29"), "date_unverified");
  assert.equal(classifyPublication("2023", "2024-02-29"), "in_scope");
  assert.equal(classifyPublication(null, "2024-02-29"), "date_unverified");
  assert.equal(crossrefParts([2024,2]),"2024-02");
  assert.equal(crossrefParts([2023,2,29]),null);
  assert.equal(pubmedDate("2024 Feb 29"),"2024-02-29");
  assert.equal(pubmedDate("2024 Winter"),"2024");
});

test("patent upstream constraints target publication (not filing or priority)", () => {
  const url = googlePatentsPageUrl("rotary filter", 0, "2024-02-29");
  assert.equal(new URLSearchParams(url.searchParams.get("url")).get("before"),"publication:20240301");
  assert.match(buildEpoCql('rotary "filter"', "2024-02-29"), /AND pd <= "20240229"/);
  assert.match(buildEpoCql('rotary "filter"', "2024-02-29"), /ta="rotary \\"filter\\""/);
});

test("same-day matches, newer rows excluded before ranking, uncertainty separate in actual Node ingress", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (input) => {
    const url = new URL(input); requests.push(url);
    if (url.hostname === "api.crossref.org") {
      const paper = (id, ...date) => ({ DOI: `10.0000/${id}`, title: [`Rotary filter ${id}`], published: {"date-parts":[date]} });
      return Response.json({message: {items:[paper("next", 2024,3,1),paper("same", 2024,2,29),paper("partial",2024),paper("old",2023)]}});
    }
    if (url.hostname === "patents.google.com") {
      const patent = (id, date) => ({result:[{patent:{title:`Rotary filter ${id}`,publication_number:id,publication_date:date, filing_date:"2021-01-01",priority_date:"2020-01-01"}}]});
      return Response.json({results:{cluster:[patent("US1","20240301"),patent("US2","20240229"),patent("US3",null)]}});
    }
    return new Response(null, {status: 403});
  });
  const search = researchPreviewHandlers().get("/api/research");
  const result = await search(new URLSearchParams({ q:"rotary filter", publishedThrough:"2024-02-29" }));
  assert.equal(result.status,200);
  const data = await result.json();
  assert.equal(data.publicationCutoff,"2024-02-29");
  assert.deepEqual(data.results.map(x=>x.id).sort(),["10.0000/old","10.0000/same","US2"]);
  assert.equal(data.results.find(x=>x.id==="US2").publicationDate,"2024-02-29");
  assert.deepEqual(data.dateReview.papers.map(x=>x.id),["10.0000/partial"]);
  assert.deepEqual(data.dateReview.patents.map(x=>x.id),["US3"]);
  assert.equal(requests.find(u=>u.hostname==="api.crossref.org").searchParams.get("filter"),"until-pub-date:2024-02-29");
  assert.equal(data.sourceStatus.find(x=>x.source==="Crossref").count,2);
});

test("invalid, missing-value and duplicate date parameters fail before provider requests", async (t) => {
  t.mock.method(globalThis,"fetch",async()=>assert.fail("network not allowed in validation"));
  const search = researchPreviewHandlers().get("/api/research");
  for (const suffix of ["publishedThrough=2023-02-29","publishedThrough=","publishedThrough=2024-01-01&publishedThrough=2023-01-01"]) {
    assert.equal((await search(new URLSearchParams("q=fixture&" + suffix))).status,400);
  }
});
