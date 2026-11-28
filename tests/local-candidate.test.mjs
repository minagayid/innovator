import assert from "node:assert/strict";
import test from "node:test";
import { buildLocalCandidate, formatLocalCandidate, SYNTHETIC_EXAMPLE } from "../scripts/local-candidate.mjs";

test("synthetic draft reflects the supplied problem, baseline, measure and first test", () => {
  const result = buildLocalCandidate(SYNTHETIC_EXAMPLE);
  assert.equal(result.problem, SYNTHETIC_EXAMPLE.problem);
  assert.equal(result.baseline, SYNTHETIC_EXAMPLE.baseline);
  assert.equal(result.constraints, SYNTHETIC_EXAMPLE.constraints);
  assert.match(result.firstTest, /standard rain barrel/);
  assert.match(result.firstTest, /Litres of water/);
  assert.match(formatLocalCandidate(result), /DETERMINISTIC DRAFT — no AI model/);
  assert.match(formatLocalCandidate(result), /OPEN QUESTIONS/);
});

test("different inputs get different themes and missing details remain explicit", () => {
  const energy = buildLocalCandidate({ problem: "A battery loses useful power during storage." });
  const software = buildLocalCandidate({ problem: "A data workflow loses track of requests." });
  assert.notEqual(energy.title, software.title);
  assert.match(energy.baseline, /Not supplied/);
  assert.match(energy.metric, /Not supplied/);
  assert.ok(energy.questions.some((q) => /baseline/.test(q)));
  assert.throws(() => buildLocalCandidate({ problem: "   " }), /Describe the problem/);
});

test("untrusted text is preserved as text and inputs are bounded", () => {
  const content = "<script>alert(1)</script>";
  const result = buildLocalCandidate({ problem: content + "x".repeat(3000) });
  assert.equal(result.problem.length, 2000);
  assert.ok(formatLocalCandidate(result).includes(content));
});

test("local form loads the example and renders its generated draft without network", async () => {
  const oldDocument = globalThis.document;
  const oldFetch = globalThis.fetch;
  const nodes = Object.fromEntries(["local-draft-form", "local-example", "local-output", "local-status", "local-problem", "local-baseline", "local-constraints", "local-metric"].map((id) => [id, {
    value: "", textContent: "", hidden: false, listeners: {}, focus() {},
    addEventListener(type, listener) { this.listeners[type] = listener; },
  }]));
  globalThis.document = { querySelector: (selector) => nodes[selector.slice(1)] };
  globalThis.fetch = () => { throw new Error("Local drafting must not call the network"); };
  try {
    await import("../scripts/local-candidate-ui.mjs");
    nodes["local-example"].listeners.click();
    nodes["local-draft-form"].listeners.submit({ preventDefault() {} });
    assert.equal(nodes["local-output"].hidden, false);
    assert.match(nodes["local-output"].textContent, /standard rain barrel/);
    assert.match(nodes["local-status"].textContent, /No model/);
  } finally { globalThis.document = oldDocument; globalThis.fetch = oldFetch; }
});
