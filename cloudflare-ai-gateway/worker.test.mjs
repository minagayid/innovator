import {test} from "node:test";
import assert from "node:assert/strict";
import worker, {DailyBudget} from "./worker.mjs";
const origins = {
  homzdoctor: "https://homzdoctor.vercel.app",
  genopedia: "https://genopedia-azure.vercel.app",
  innovator: "https://innovator-proxy.vercel.app",
};
function setup(t, project="homzdoctor") {
  const db = new Map();
  const budget = new DailyBudget({
    blockConcurrencyWhile: fn => fn(),
    storage: {get:k=>db.get(k), put:(k,v)=>db.set(k,v), list:()=>new Map(), delete:()=>{}},
  });
  const run = t.mock.fn(async () => ({response:"primary"}));
  const env = { AI: {run}, IP_HASH_SALT:"x".repeat(32), GROQ_FREE_FALLBACK:"true",
    GROQ_API_KEY:"test-only", GROQ_MODEL:"fixture", DAILY_BUDGET: {
      idFromName: x=>x, get:()=>({fetch:(u,o)=>budget.fetch(new Request(u,o))}),
    }};
  const remote = t.mock.method(globalThis, "fetch", async () =>
    Response.json({choices:[{message:{content:"backup"}}]}));
  const send = (body={})=>worker.fetch(new Request("https://example.test/v1/chat/completions", {
    method:"POST", headers:{Origin:origins[project],"Content-Type":"application/json"},
    body:JSON.stringify({input:"fictional example",consent:true,groqConsent:true,project,...body}),
  }),env);
  return {db,run,env,remote,send};
}
for (const project of Object.keys(origins)) {
  test(project+" prefers Cloudflare",async t=>{
    const {send,remote}=setup(t,project);
    assert.equal((await (await send()).json()).provider,"cloudflare");
    assert.equal(remote.mock.callCount(),0);
  });
  test(project+" switches once with a single quota reservation",async t=>{
    const {send,run,remote,db}=setup(t,project);
    run.mock.mockImplementation(async()=>{throw new Error("offline")});
    const data=await (await send()).json();
    assert.equal(data.provider,"groq");
    assert.equal(data.choices[0].message.content,"backup");
    assert.equal(remote.mock.callCount(),1);
    const [url,options]=remote.mock.calls[0].arguments;
    assert.equal(url,"https://api.groq.com/openai/v1/chat/completions");
    assert.equal(options.headers.Authorization,"Bearer test-only");
    assert.deepEqual(JSON.parse(options.body).messages,run.mock.calls[0].arguments[1].messages);
    assert.equal(db.get("daily").total,1);
  });
}
test("deny before inference",async t=>{
  const {send,run,remote,env}=setup(t);
  assert.equal((await send({consent:false})).status,400);
  assert.equal((await send({project:"innovator"})).status,403);
  assert.equal((await send({input:" "})).status,400);
  assert.equal((await send({input:"a".repeat(1201)})).status,413);
  delete env.DAILY_BUDGET;
  assert.equal((await send()).status,503);
  assert.equal(run.mock.callCount()+remote.mock.callCount(),0);
});
test("no transfer without flag, secret or consent",async t=>{
  const {send,run,remote,env}=setup(t);
  run.mock.mockImplementation(async()=>({response:" "}));
  assert.equal((await send({groqConsent:undefined})).status,502);
  delete env.GROQ_FREE_FALLBACK;
  assert.equal((await send()).status,502);
  env.GROQ_FREE_FALLBACK="true"; delete env.GROQ_API_KEY;
  assert.equal((await send()).status,502);
  assert.equal(remote.mock.callCount(),0);
});
test("respect upstream rejection, filtering and local quota",async t=>{
  const {send,run,remote}=setup(t);
  run.mock.mockImplementation(async()=>{throw {status:429}});
  assert.equal((await send()).status,502);
  run.mock.mockImplementation(async()=>({choices:[{finish_reason:"content_filter"}]}));
  assert.equal((await send()).status,502);
  await send();
  assert.equal((await send()).status,429);
  assert.equal(run.mock.callCount(),3);
  assert.equal(remote.mock.callCount(),0);
});
test("no secret in error if both providers fail",async t=>{
  const {send,run,remote}=setup(t);
  run.mock.mockImplementation(async()=>({response:""}));
  remote.mock.mockImplementation(async()=>new Response("test-only",{status:503}));
  const response=await send();
  assert.equal(response.status,502);
  assert.doesNotMatch(await response.text(),/test-only/);
  assert.equal(remote.mock.callCount(),1);
});
