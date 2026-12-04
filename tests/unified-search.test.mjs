import assert from "node:assert/strict";
import test from "node:test";
import {
  buildPatentLinkouts,
  dedupePapers,
  dedupePatents,
  epoOpsStatus,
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
