import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

test("published local draft UI imports the content-addressed current generator", async () => {
  const dist = resolve(import.meta.dirname, "../dist-pages");
  const html = await readFile(resolve(dist, "index.html"), "utf8");
  const uiName = html.match(/src="(local-candidate-ui\.[a-f0-9]{16}\.mjs)"/)?.[1];
  assert.ok(uiName, "HTML must load a versioned UI module");
  const ui = await readFile(resolve(dist, uiName), "utf8");
  const modelName = ui.match(/from "\.\/(local-candidate\.[a-f0-9]{16}\.mjs)"/)?.[1];
  assert.ok(modelName, "UI must load a versioned generator");
  const generator = await readFile(resolve(dist, modelName), "utf8");
  const expectedHash = createHash("sha256").update(generator).digest("hex").slice(0, 16);
  assert.equal(modelName, `local-candidate.${expectedHash}.mjs`);
  const currentSource = await readFile(resolve(import.meta.dirname, "../scripts/local-candidate.mjs"), "utf8");
  assert.equal(generator, currentSource);
  const { buildLocalCandidate, SYNTHETIC_EXAMPLE } = await import(pathToFileURL(resolve(dist, modelName)).href);
  const draft = buildLocalCandidate(SYNTHETIC_EXAMPLE);
  assert.equal(draft.title, "Rainwater overflow and storage concept");
  assert.match(draft.mechanism, /overflow diverter.*second closed container/);
});
