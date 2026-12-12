import test from "node:test";
import assert from "node:assert/strict";
import { readGroup, referenceLines, exportBrief } from "../app/lib/search-continuity.ts";
import { researchPreviewHandlers } from "../build/research-preview-plugin.ts";

const signal = new AbortController().signal;
const paper = {source:"Crossref", id:"fixture-A", title:"Synthetic shade study", authors:["Example"], year:2025, venue:"Fixture", url:"https://example.org/paper", doi:"10.0000/test"};
const patent = {source:"Google Patents", id:"fixture-B", publication_number:"XX001", title:"Synthetic fixture", inventors:[], assignee:null, url:"https://example.org/patent", linkouts:{patentscope:"https://example.org/wipo",espacenet:"https://example.org/epo"}};

test("papers survive a patent outage, retry only patents, export the selected identifiers", async t => {
  let offline = true;
  const requests = [];
  t.mock.method(globalThis, "fetch", async url => {
    requests.push(url);
    if (url.startsWith("/api/research?scope=papers&")) return Response.json({papers:[paper]});
    if (offline) return Response.json({sourceStatus:[{source:"Google Patents",status:429,ok:false}]},{status:503});
    return Response.json({patents:[patent]});
  });
  const [papers, patents] = await Promise.all([readGroup("papers","shade",signal), readGroup("patents","shade",signal)]);
  assert.equal(papers.phase,"ready");
  assert.equal(patents.phase,"unavailable");
  assert.deepEqual(patents.limited,["Google Patents"]);
  offline = false;
  const retried = await readGroup("patents","shade",signal);
  assert.equal(requests.filter(url => url.includes("scope=papers")).length,1);
  const selected = [...papers.rows, ...retried.rows];
  assert.deepEqual(referenceLines(selected),[
    "Crossref · fixture-A · 10.0000/test · Synthetic shade study · https://example.org/paper",
    "Google Patents · XX001 · Synthetic fixture · https://example.org/patent",
  ]);
  assert.equal(exportBrief("demo", selected),"demo\n\nSELECTED SOURCES:\n"+referenceLines(selected).join("\n"));
  assert.equal(exportBrief("demo", []),"demo");
});

test("failed refresh preserves records and clean empty response stays distinct", async t => {
  const send = t.mock.method(globalThis,"fetch", async () => new Response("not JSON"));
  const retry = await readGroup("papers","shade",signal,[paper]);
  assert.equal(retry.phase,"unavailable");
  assert.deepEqual(retry.rows,[paper]);
  send.mock.mockImplementation(async () => Response.json({papers:[]}));
  assert.equal((await readGroup("papers","empty",signal)).phase,"ready");
});

test("bad records are isolated and cache fallback is labeled",async t=>{
  t.mock.method(globalThis,"fetch", async()=>Response.json({patents:[patent,{...patent,linkouts:{}},{...patent,url:"javascript:void(0)"}],sourceStatus:[{source:patent.source,ok:true,error:"served from cache"}]}));
  const data=await readGroup("patents","shade",signal);
  assert.equal(data.phase,"partial");
  assert.deepEqual(data.rows,[patent]);
  assert.deepEqual(data.cached,[patent.source]);
});

test("scope=papers does not start a duplicate patents request",async t=>{
  const urls=[];
  t.mock.method(globalThis,"fetch",async input=>{
    urls.push(String(input));
    return new Response(null,{status:403});
  });
  const response=await researchPreviewHandlers().get("/api/research")(new URLSearchParams({scope:"papers",q:"synthetic shade"}));
  assert.equal(response.status,503);
  assert.ok(urls.length);
  assert.equal(urls.some(url=>url.includes("patents.google")||url.includes("epo.org")),false);
});

test("a partial retry retains only missing records from newly unavailable sources", async t => {
  const fresh = {...paper, source:"OpenAlex", id:"new", url:"https://example.org/new"};
  const old = {...fresh, id:"old", url:"https://example.org/old"};
  const send = t.mock.method(globalThis, "fetch", async () => Response.json({
    papers:[fresh], sourceStatus:[{source:"Crossref",ok:false,status:429},{source:"OpenAlex",ok:true}]
  }));
  const result = await readGroup("papers","shade",signal,[paper,old]);
  assert.equal(result.phase,"partial");
  assert.deepEqual(result.rows,[fresh,paper]);
  assert.deepEqual(result.cached,["Crossref"]);
  assert.deepEqual(result.limited,["Crossref"]);
  send.mock.mockImplementation(async () => Response.json({papers:[fresh]}));
  assert.deepEqual((await readGroup("papers","shade",signal,result.rows)).rows,[fresh]);
});
