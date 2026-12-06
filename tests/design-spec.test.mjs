import assert from "node:assert/strict";
import test from "node:test";
import { rainwaterDesigns, validDesign } from "../app/lib/design-spec.ts";
import { designCopy, LOCALES } from "../app/lib/i18n.ts";

test("three public rainwater mock designs preserve cited IDs and have distinct geometry", () => {
  const evidence = new Set(["public-paper"]);
  const designs = rainwaterDesigns([...evidence]);
  assert.equal(designs.length, 3);
  assert.equal(new Set(designs.map(({ parts }) => JSON.stringify(parts))).size, 3);
  for (const design of designs) {
    assert.ok(validDesign(design, evidence));
    assert.deepEqual(design.evidence, [...evidence]);
  }
});

test("rejects unknown citations, duplicate numbers, missing links and invalid dimensions", () => {
  const evidence = new Set(["public-paper"]);
  const [design] = rainwaterDesigns([...evidence]);
  const [first, second] = design.parts;
  assert.equal(validDesign(design, new Set()), false);
  for (const parts of [
    [first, { ...second, number: first.number }],
    [first, { ...second, connectsTo: [99] }],
    [first, { ...second, width: Number.NaN }],
  ]) assert.equal(validDesign({ ...design, parts }, evidence), false);
});

test("all seven locales define the same localized workflow controls", () => {
  const keys = Object.keys(designCopy.en).sort();
  for (const { code } of LOCALES) {
    assert.deepEqual(Object.keys(designCopy[code]).sort(), keys);
    for (const key of keys) assert.ok(designCopy[code][key].trim());
  }
});
