import test from 'node:test';
import assert from 'node:assert/strict';
import {lookupScholar} from '../app/lib/scholar-lookup.ts';
const doi='10.1038/nature14539';
const paper={DOI:doi,title:['Deep learning'],author:[{given:'Yann',family:'LeCun'}],'container-title':['Nature'],published:{'date-parts':[[2015]]},URL:'https://doi.org/'+doi};
const related={...paper,DOI:'10.1038/s41586-020-2649-2',title:['Related publication'],URL:'https://doi.org/10.1038/s41586-020-2649-2'};
const ok=value=>new Response(JSON.stringify(value));
test('falls back to the exact Crossref DOI under OpenAlex rate limiting and deduplicates related publications',async()=>{
 const seen=[];
 const r=await lookupScholar(doi,async url=>{
  seen.push(url.host);
  if(url.host==='api.openalex.org')return new Response(null,{status:429});
  if(url.pathname!=='/works')return ok({message:paper});
  return ok({message:{items:[paper,related,related]}});
 });
 assert.equal(r.status,200);assert.equal(r.body.paper.doi,doi);assert.equal(r.body.source,'Crossref');
 assert.equal(r.body.related.length,1);assert.equal(r.body.related[0].source,'Crossref');
 assert.deepEqual(seen,['api.openalex.org','api.crossref.org','api.crossref.org']);
});
test('retains a healthy attributable OpenAlex seed even when related lookup fails',async()=>{
 const r=await lookupScholar('deep learning',async url=>{
  if(url.host==='api.crossref.org'||url.searchParams.has('filter'))return new Response(null,{status:503});
  return ok({results:[{id:'https://openalex.org/W1122',display_name:'Deep learning',doi:'https://doi.org/'+doi,related_works:['https://openalex.org/W1123']}]});
 });
 assert.equal(r.status,200);assert.equal(r.body.paper.source,'OpenAlex');assert.deepEqual(r.body.related,[]);
});
test('distinguishes no exact record from upstream outage',async()=>{
 assert.equal((await lookupScholar(doi,async()=>new Response(null,{status:404}))).status,404);
 assert.equal((await lookupScholar(doi,async()=>new Response(null,{status:429}))).status,503);
});
test('labels Crossref title fallback and validates input before requests',async()=>{
 let count=0;
 const f=async url=>{count++;return url.host==='api.openalex.org'?ok({results:[]}):ok({message:{items:[paper]}})};
 assert.equal((await lookupScholar(' ',f)).status,400);assert.equal(count,0);
 const r=await lookupScholar('Deep learning',f);assert.equal(r.body.paper.source,'Crossref');assert.equal(r.body.paper.title,'Deep learning');
});
import {parseScholarReferences} from '../app/lib/scholar-handoff.ts';
test('retains provenance and DOI across the paper-to-studio handoff',()=>{
 const item={...paper,doi,source:'Crossref',id:'doi:'+doi,title:'Deep learning',url:paper.URL};
 assert.deepEqual(parseScholarReferences([item,item]).map(x=>[x.source,x.id,x.title,x.doi,x.url]),[['Crossref','doi:'+doi,'Deep learning',doi,paper.URL]]);
});


test("a stored paper seed opens the Studio that contains the linked sources", async () => {
  const {readFile} = await import("node:fs/promises");
  const studio = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const lab = await readFile(new URL("../app/research/page.tsx", import.meta.url), "utf8");
  assert.match(studio, /parseScholarReferences\(seed\.references\);\s*setStudioSources\(verifiedReferences\);\s*setShowStudio\(true\);/);
  assert.match(lab, /Could not carry the sources into Studio/);
});
