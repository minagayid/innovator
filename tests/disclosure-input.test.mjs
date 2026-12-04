import assert from "node:assert/strict";
import test from "node:test";
import {
  MAX_BODY_BYTES,
  MAX_NOTES_CHARS,
  MAX_PROVIDER_RESPONSE_BYTES,
  buildFallbackDisclosure,
  parseDisclosureBody,
  parseHuggingFaceChatCompletion,
  parseStructuredDisclosure,
  readBoundedBody,
  readBoundedProviderResponse,
  RequestBodyTooLargeError,
} from "../app/api/disclosure/input.ts";

test("disclosure input rejects oversized and malformed requests", () => {
  assert.equal(parseDisclosureBody("{").status, 400);
  assert.equal(parseDisclosureBody(JSON.stringify({ notes: "x".repeat(MAX_NOTES_CHARS + 1) })).status, 413);
  assert.equal(parseDisclosureBody(JSON.stringify({ notes: "x", extra: "x".repeat(MAX_BODY_BYTES) })).status, 413);
});

test("disclosure input accepts only bounded strings and normalizes optional category", () => {
  assert.deepEqual(parseDisclosureBody(JSON.stringify({ notes: "  rough notes  " })), {
    ok: true,
    value: { notes: "rough notes", category: "unspecified" },
  });
  assert.equal(parseDisclosureBody(JSON.stringify({ notes: "valid", category: 42 })).status, 400);
});

test("Cloudflare routing requires an explicit boolean and rejects conflicting provider choices", () => {
  const parse = (flags) => parseDisclosureBody(JSON.stringify({ notes: "A synthetic test brief", ...flags }));
  assert.equal(parse({ cloudflareConsent: true }).value.cloudflareConsent, true);
  for (const value of [false, "true", 1, null]) {
    assert.equal(parse({ cloudflareConsent: value }).value.cloudflareConsent, undefined);
  }
  assert.deepEqual(parse({ cloudflareConsent: true, kiloConsent: true }), {
    ok: false,
    status: 400,
    error: "Choose one AI provider per request.",
  });
});

test("provider output must match the bounded disclosure shape", () => {
  const disclosure = {
    title: "Title", abstract: "Abstract", problem: "Problem", solution: "Solution",
    technicalField: "Field", noveltyHypothesis: "Possible novelty", publicSummary: "Summary",
    components: ["Part"], keywords: ["keyword"], missingQuestions: ["Question"], extra: "discarded",
  };
  assert.deepEqual(parseStructuredDisclosure(JSON.stringify(disclosure)), {
    title: "Title", abstract: "Abstract", problem: "Problem", solution: "Solution",
    technicalField: "Field", noveltyHypothesis: "Possible novelty", publicSummary: "Summary",
    components: ["Part"], keywords: ["keyword"], missingQuestions: ["Question"],
  });
  assert.equal(parseStructuredDisclosure("[]"), null);
  assert.equal(parseStructuredDisclosure(JSON.stringify({ ...disclosure, components: [1] })), null);
  assert.equal(parseStructuredDisclosure(JSON.stringify({ ...disclosure, title: "" })), null);
});

test("deterministic fallback stays tied to the request and makes no invention-validation claim", () => {
  const draft = buildFallbackDisclosure("A reusable water filter for remote clinics.", "Climate and energy");
  assert.equal(draft.mode, "demo-fallback");
  assert.equal(draft.provenance.kind, "deterministic-fallback");
  assert.equal(draft.provenance.provider, null);
  assert.match(draft.abstract, /43-character note/);
  assert.equal(draft.technicalField, "Climate and energy");
  assert.deepEqual(draft.components, []);
  assert.match(draft.noveltyHypothesis, /No prior-art search or novelty assessment/);
  assert.match(draft.publicSummary, /does not assess scientific validity, engineering feasibility, novelty, or safety/);
});

test("streaming body reader stops when the actual request exceeds its byte limit", async () => {
  const request = new Request("http://localhost/api/disclosure", {
    method: "POST",
    body: JSON.stringify({ notes: "x", extra: "x".repeat(MAX_BODY_BYTES) }),
  });
  await assert.rejects(readBoundedBody(request), RequestBodyTooLargeError);
});

test("provider output is rejected above the byte limit before JSON parsing", async () => {
  const response = new Response("x".repeat(MAX_PROVIDER_RESPONSE_BYTES + 1), { status: 200 });
  await assert.rejects(readBoundedProviderResponse(response), RequestBodyTooLargeError);
  assert.equal(parseStructuredDisclosure("x".repeat(MAX_PROVIDER_RESPONSE_BYTES + 1)), null);
});


test("Hugging Face chat-completion output is mapped into the bounded disclosure schema", () => {
  const disclosure = {
    title: "Adaptive desalination membrane", abstract: "A bounded concept.",
    problem: "Membrane fouling.", solution: "A proposed backwash mechanism.",
    technicalField: "Water treatment", noveltyHypothesis: "A hypothesis only.",
    components: ["Membrane", "Pressure sensor"], keywords: ["water"], missingQuestions: ["What is the baseline?"],
    publicSummary: "Unvalidated concept.",
  };
  const response = {
    choices: [{ message: { role: "assistant", content: JSON.stringify(disclosure) } }],
  };
  assert.deepEqual(parseHuggingFaceChatCompletion(JSON.stringify(response)), disclosure);
});

test("Hugging Face chat-completion parser rejects malformed, missing, and oversized content", () => {
  assert.equal(parseHuggingFaceChatCompletion("{"), null);
  assert.equal(parseHuggingFaceChatCompletion(JSON.stringify({ choices: [] })), null);
  assert.equal(parseHuggingFaceChatCompletion(JSON.stringify({ choices: [{ message: { content: "not-json" } }] })), null);
  assert.equal(parseHuggingFaceChatCompletion("x".repeat(MAX_PROVIDER_RESPONSE_BYTES + 1)), null);
});
