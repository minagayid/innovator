import assert from "node:assert/strict";
import test from "node:test";
import { addEvidence, evidenceKey, exportEvidence, readShortlist, shortlistLimit } from "../app/lib/evidence-shortlist.ts";

const record = {
  id: "https://openalex.org/W123", title: "Public paper", authors: ["A. Author"], year: 2022,
  venue: "Example Journal", url: "https://doi.org/10.1000/example", doi: "10.1000/example",
  source: "OpenAlex", evidence: "sourced",
};

test("shortlist preserves original source metadata and deduplicates DOI across indexes", () => {
  const list = addEvidence([], { ...record, abstract: "Do not save an abstract", relatedIds: ["W4"] });
  assert.deepEqual(list, [record]);
  assert.equal(addEvidence(list, { ...record, id: "doi:10.1000/example", doi: "10.1000/Example", source: "Crossref" }), list);
  assert.equal(evidenceKey({ ...record, doi: null }), "record:OpenAlex:https://openalex.org/W123");
});

test("session restore rejects invalid and unsafe records, removes duplicates, and bounds the list", () => {
  const unsafe = [
    null, { ...record, source: "Unknown" }, { ...record, doi: 1 },
    { ...record, url: "javascript:alert(1)" }, { ...record, url: "https://user:pass@example.com/" },
  ];
  const rows = Array.from({ length: 25 }, (_, index) => ({ ...record, doi: `10.1000/s${index}` }));
  assert.deepEqual(readShortlist(JSON.stringify([...unsafe, record, record, ...rows])), [record, ...rows.slice(0, shortlistLimit - 1)]);
  assert.deepEqual(readShortlist("{"), []);
  assert.deepEqual(readShortlist(null), []);
});

test("export contains only selected evidence metadata and a versioned envelope", () => {
  const timestamp = "2026-12-02T17:00:00.000Z";
  const exported = JSON.parse(exportEvidence([{ ...record, notes: "Unrelated private draft" }], timestamp));
  assert.equal(exported.exportedAt, timestamp);
  assert.equal(exported.schemaVersion, 1);
  assert.match(exported.evidenceBoundary, /Independent verification/);
  assert.deepEqual(exported.records, [record]);
});
