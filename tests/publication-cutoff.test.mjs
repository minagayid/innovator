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

test("Google valid empty response is not a failed patent search", async (t) => {
  const { searchPatents } = await import("../app/lib/unified-search.ts");
  t.mock.method(globalThis, "fetch", async input => new URL(input).hostname === "patents.google.com" ?
    Response.json({results:{total_num_results:0}}) : new Response(null,{status:403}));
  const result = await searchPatents("empty patent coverage fixture", "2024-04-20");
  assert.deepEqual(result.patents, []);
  const google = result.statuses.find(s => s.source === "Google Patents");
  assert.equal(google.ok, true);
  assert.equal(google.count, 0);
  assert.equal(google.partial, undefined);
});

test("Google later-page failure preserves earlier records and discloses partial coverage", async (t) => {
  const { searchPatents } = await import("../app/lib/unified-search.ts");
  const { patentCoverage } = await import("../app/lib/patent-coverage.ts");
  t.mock.method(globalThis, "fetch", async input => {
    const url = new URL(input);
    if (url.hostname !== "patents.google.com") return new Response(null,{status:403});
    const params = new URLSearchParams(url.searchParams.get("url"));
    return params.get("page") === "0" ? Response.json({results:{cluster:Array.from({length:10},(_,i)=>({
      result:[{patent:{title:`Water reserve fixture ${i}`,publication_number:`USFIXTURE${i}A1`,publication_date:"2020-01-01"}}],
    }))}}) : new Response(null,{status:500});
  });
  const r = await searchPatents("water reserve fixture", "2024-04-20");
  const google = r.statuses.find(s => s.source === "Google Patents");
  assert.equal(google.ok, true);
  assert.equal(google.partial, true);
  assert.equal(google.status, 500);
  assert.equal(r.patents.length, 10);
  assert.equal(patentCoverage(r.statuses), "partial");
});

test("patent coverage is unavailable when papers succeed and no patent index responds", async (t) => {
  t.mock.method(globalThis,"fetch",async input => new URL(input).hostname === "api.crossref.org" ?
    Response.json({message:{items:[{DOI:"10.0000/test",title:["Fictional paper example"],published:{"date-parts":[[2010]]}}]}}) :
    new Response(null,{status:403}));
  const result = await researchPreviewHandlers().get("/api/research")(new URLSearchParams({q:"fictional paper example",publishedThrough:"2024-01-01"}));
  const data = await result.json();
  assert.equal(result.status,200);
  assert.equal(data.papers.length,1);
  assert.equal(data.patentCoverage,"unavailable");
});

test("known publication metadata fixture: A1 is included only from its publication day, and B2 stays distinct", async (t) => {
  const search = researchPreviewHandlers().get("/api/research");
  t.mock.method(globalThis,"fetch",async input => {
    if (new URL(input).hostname !== "patents.google.com") return new Response(null,{status:403});
    const patent=(id,date)=>({result:[{patent:{title:"Rainwater harvesting system",publication_number:id,publication_date:date,filing_date:"2003-10-21"}}]});
    return Response.json({results:{cluster:[patent("US20050082211A1","2005-04-21"),patent("US7048849B2","2006-05-23")]}});
  });
  const run=async date=>(await (await search(new URLSearchParams({q:"rainwater harvesting",publishedThrough:date}))).json()).patents;
  assert.deepEqual(await run("2005-04-20"), []);
  const same = await run("2005-04-21");
  assert.deepEqual(same.map(p=>p.publication_number), ["US20050082211A1"]);
  assert.match(same[0].url,/US20050082211A1/);
  assert.deepEqual((await run("2006-05-23")).map(p=>p.publication_number),["US20050082211A1","US7048849B2"]);
});

test("Arabic topic does not silently query the EPO English field; invalid alternate rejected", async(t)=>{
  t.mock.method(globalThis,"fetch",async input => new URL(input).hostname === "patents.google.com" ?
    Response.json({results:{cluster:[]}}) : new Response(null,{status:403}));
  const search=researchPreviewHandlers().get("/api/research");
  const query={q:"حصاد مياه الأمطار",publishedThrough:"2020-01-01"};
  const valid=await search(new URLSearchParams(query));
  assert.match((await valid.json()).sourceStatus.find(s=>s.source==="EPO OPS").error,/english_topic_required/);
  assert.equal((await search(new URLSearchParams({...query,englishPatentTopic:"حصاد المياه"}))).status,400);
});
