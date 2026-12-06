import assert from "node:assert/strict";
import test from "node:test";
import {
  GOOGLE_PATENTS_MAX_PAGES,
  PAPER_PER_SOURCE_LIMIT,
  PAPER_TOTAL_LIMIT,
  PATENT_TOTAL_LIMIT,
  buildPatentLinkouts,
  dedupePapers,
  dedupePatents,
  epoOpsStatus,
  googlePatentsPageUrl,
  rankTopicRecords,
  parseArxivXml,
  parseGooglePatents,
  usptoStatus,
} from "../app/lib/unified-search.ts";
import { detectQueryLanguage, isLocale, stringsFor } from "../app/lib/i18n.ts";
import { parseResearchQuery } from "../app/api/research/input.ts";

test("arXiv Atom entries parse title, summary, authors and id", () => {
  const xml = `<feed><entry><title>  Solar panel
cooling </title><summary>Abstract here.</summary><author><name>Jane Doe</name></author><published>2024-01-02T00:00:00Z</published><id>http://arxiv.org/abs/2401.00001v1</id></entry></feed>`;
  const entries = parseArxivXml(xml);
  assert.equal(entries.length, 1);
  assert.equal(entries[0].title, "Solar panel cooling");
  assert.deepEqual(entries[0].authors, ["Jane Doe"]);
  assert.equal(entries[0].id, "http://arxiv.org/abs/2401.00001v1");
});

test("Google Patents XHR rows normalize with stripped titles and link-outs", () => {
  const payload = {
    results: {
      cluster: [
        { result: [{ patent: { title: " Test <b>widget</b> ", snippet: "a <b>widget</b> for solar", publication_number: "US1234567B2", inventor: "A. Inventor", assignee: "Acme", priority_date: "2020-01-01", filing_date: "2020-06-01", publication_date: "2021-01-01", grant_date: "2021-06-01" } }] },
        { result: [{ patent: { title: "Test widget", snippet: "dup", publication_number: "US1234567B2", inventor: "", assignee: "", priority_date: "", filing_date: "", publication_date: "", grant_date: "" } }] },
      ],
    },
  };
  const items = parseGooglePatents(payload);
  assert.equal(items.length, 2);
  assert.equal(items[0].title, "Test widget");
  assert.equal(items[0].abstract, "a widget for solar");
  assert.equal(items[0].linkouts.googlePatents, "https://patents.google.com/patent/US1234567B2/en");
  assert.match(items[0].linkouts.patentscope, /patentscope\.wipo\.int/);
  assert.match(items[0].linkouts.espacenet, /espacenet/);
  assert.equal(items[0].type, "patent");
  assert.equal(items[0].evidence, "sourced");
});

test("patent link-outs never scrape and use the publication number", () => {
  const links = buildPatentLinkouts("WO2025080193");
  assert.equal(links.patentscope, "https://patentscope.wipo.int/search/en/detail.jsf?docId=WO2025080193");
  assert.equal(links.googlePatents, "https://patents.google.com/patent/WO2025080193/en");
});

test("dedupe keeps one record per DOI / publication number", () => {
  const papers = dedupePapers([
    { doi: "10.1/x", title: "A" },
    { doi: "10.1/x", title: "A" },
    { doi: null, title: "B" },
  ]);
  assert.equal(papers.length, 2);
  const patents = dedupePatents([
    { publication_number: "US1" },
    { publication_number: "us1" },
    { publication_number: "US2" },
  ]);
  assert.equal(patents.length, 2);
});

test("EPO OPS and USPTO PatentSearch report not_configured without keys", () => {
  delete process.env.EPO_OPS_CONSUMER_KEY;
  delete process.env.EPO_OPS_CONSUMER_SECRET;
  delete process.env.USPTO_API_KEY;
  assert.match(epoOpsStatus().error ?? "", /not_configured/);
  assert.match(usptoStatus().error ?? "", /not_configured/);
  assert.match(epoOpsStatus().error ?? "", /developers\.epo\.org/);
  assert.match(usptoStatus().error ?? "", /account\.uspto\.gov/);
});

test("expanded limits: 10 per paper source, 40 papers, 20 patents, 3 Google Patents pages", () => {
  assert.equal(PAPER_PER_SOURCE_LIMIT, 10);
  assert.equal(PAPER_TOTAL_LIMIT, 40);
  assert.equal(PATENT_TOTAL_LIMIT, 20);
  assert.equal(GOOGLE_PATENTS_MAX_PAGES, 3);
});

test("Google Patents page URLs carry the same query with distinct page numbers", () => {
  const p0 = googlePatentsPageUrl("solar panels", 0).toString();
  const p1 = googlePatentsPageUrl("solar panels", 1).toString();
  const p2 = googlePatentsPageUrl("solar panels", 2).toString();
  assert.match(p0, /patents\.google\.com\/xhr\/query/);
  assert.match(p0, /page%3D0/);
  assert.match(p1, /page%3D1/);
  assert.match(p2, /page%3D2/);
  assert.notEqual(p0, p1);
  assert.notEqual(p1, p2);
});

test("multi-page Google Patents payloads dedupe across pages by publication number", () => {
  const pageA = { results: { cluster: [{ result: [{ patent: { title: "Solar A", snippet: "", publication_number: "US1111111B2", inventor: "", assignee: "", priority_date: "", filing_date: "", publication_date: "", grant_date: "" } }] }] } };
  const pageB = { results: { cluster: [{ result: [
    { patent: { title: "Solar A", snippet: "", publication_number: "US1111111B2", inventor: "", assignee: "", priority_date: "", filing_date: "", publication_date: "", grant_date: "" } },
    { patent: { title: "Solar B", snippet: "", publication_number: "US2222222B2", inventor: "", assignee: "", priority_date: "", filing_date: "", publication_date: "", grant_date: "" } },
  ] }] } };
  const merged = dedupePatents([...parseGooglePatents(pageA), ...parseGooglePatents(pageB)]);
  assert.equal(merged.length, 2);
  assert.deepEqual(merged.map((item) => item.publication_number), ["US1111111B2", "US2222222B2"]);
});

test("patent queries reuse the research query contract (400 on empty, 180 max)", () => {
  assert.equal(parseResearchQuery("").ok, false);
  assert.equal(parseResearchQuery("x".repeat(181)).ok, false);
  assert.deepEqual(parseResearchQuery("  solar panels "), { ok: true, query: "solar panels" });
});

test("front-door languages cover seven locales with distinct placeholders", () => {
  for (const code of ["en", "ar", "es", "de", "ru", "zh", "hi"]) {
    assert.equal(isLocale(code), true);
    const strings = stringsFor(code);
    assert.match(strings.placeholder, /\S/);
  }
  assert.equal(stringsFor("en").placeholder, "Describe an issue or an idea you have");
  assert.notEqual(stringsFor("ar").placeholder, stringsFor("en").placeholder);
  assert.notEqual(stringsFor("zh").placeholder, stringsFor("en").placeholder);
  assert.notEqual(stringsFor("hi").placeholder, stringsFor("en").placeholder);
  assert.equal(detectQueryLanguage("مشكلة في الطاقة الشمسية"), "ar");
  assert.equal(detectQueryLanguage("проблема с солнечными панелями"), "ru");
  assert.equal(detectQueryLanguage("太阳能电池板的问题"), "zh");
  assert.equal(detectQueryLanguage("सौर पैनल की समस्या"), "hi");
  assert.equal(detectQueryLanguage("solar panels"), "other");
});

test("short topic searches prioritize title evidence and preserve citation identifiers", () => {
  for (const [query, title, unrelated] of [
    ["rainwater harvesting", "Rainwater harvesting systems", "Tea planting method"],
    ["solar panels", "Solar panel efficiency", "Window actuator mechanism"],
    ["urban heat islands", "Urban heat island mitigation", "Harbor ferry schedule"],
  ]) {
    const best = { id: "fixture-1", title, abstract: "", url: "https://example.org/1" };
    const secondary = { id: "fixture-2", title: "A review", abstract: query, url: "https://example.org/2" };
    const noise = { id: "fixture-3", title: unrelated, abstract: "", url: "https://example.org/3" };
    assert.deepEqual(rankTopicRecords(query, [noise, secondary, best]), [best, secondary]);
    assert.deepEqual(rankTopicRecords(query, [noise]), []);
    // A patent whose abstract mentions the topic survives even without a
    // term in the title (the old title requirement dropped real results).
    assert.deepEqual(rankTopicRecords(query, [{ ...secondary, type: "patent" }]), [{ ...secondary, type: "patent" }]);
    assert.deepEqual(rankTopicRecords("10.1234/example", [best]), [best]);
  }
});

test("topic ranking keeps records matching any term when strict would empty the set — the rainwater regression", () => {
  // Live 2026-12-06: a strict all-terms filter returned ZERO patents for
  // "rainwater harvesting" because real patents say "rainwater collection"
  // and never mention "harvesting". When strict keeps less than half the
  // set, the ranking falls back to any-term: partial matches survive,
  // zero-term noise (an off-topic grain lifter) is still dropped.
  const query = "rainwater harvesting";
  const collection = { id: "p1", title: "Rainwater collection system", abstract: "", url: "https://example.org/p1", type: "patent" };
  const harvestingOnly = { id: "p2", title: "Harvesting device", abstract: "collects rainwater", url: "https://example.org/p2", type: "patent" };
  const lifter = { id: "p3", title: "Grain lifter apparatus", abstract: "auger for grain elevators", url: "https://example.org/p3", type: "patent" };
  assert.deepEqual(rankTopicRecords(query, [lifter, harvestingOnly, collection]), [harvestingOnly, collection]);
  assert.deepEqual(rankTopicRecords(query, [lifter]), []);
});
