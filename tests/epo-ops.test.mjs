import assert from "node:assert/strict";
import test from "node:test";
import {
  EPO_OPS_MAX_RESULTS,
  buildEpoCql,
  buildEpoOpsPublicationUrl,
  epoOpsSearchUrl,
  parseEpoOpsBiblio,
  parseEpoOpsBiblioXml,
  resetEpoOpsTokenCache,
  searchEpoOps,
} from "../app/lib/epo-ops.ts";
import { searchPatents } from "../app/lib/unified-search.ts";

/**
 * EPO OPS tests — fixture-driven, mocked fetch only. No live network,
 * no real credentials: the "key"/"secret" values below are test strings.
 */

// --- fixtures: one realistic OPS biblio-search answer, JSON + XML ---

const OPS_JSON_FIXTURE = {
  "ops:world-patent-data": {
    "ops:biblio-search": {
      "@total-result-count": "2",
      "ops:search-result": {
        "exchange-documents": [
          {
            "exchange-document": {
              "@country": "US",
              "@doc-number": "1234567",
              "@kind": "B2",
              "bibliographic-data": {
                "publication-reference": {
                  "document-id": [
                    { "@country": "US", "@doc-number": "1234567", "@kind": "B2", "@date": "20210105", "@document-id-type": "docdb" },
                    { "@country": "US", "@doc-number": "1234567", "@kind": "B2", "@document-id-type": "epodoc" },
                  ],
                },
                "application-reference": {
                  "document-id": { "@country": "US", "@doc-number": "16999999", "@kind": "A1", "@date": "20200601", "@document-id-type": "docdb" },
                },
                "priority-claims": {
                  "priority-claim": {
                    "document-id": { "@country": "US", "@doc-number": "16888888", "@date": "20190601", "@document-id-type": "docdb" },
                  },
                },
                "invention-title": [
                  { "$": "Solarpanel-Kühlsystem", "@lang": "de" },
                  { "$": "Solar panel cooling system", "@lang": "en" },
                ],
                "abstract": {
                  "@lang": "en",
                  "p": [{ "$": "A cooling system for solar panels." }, { "$": "It circulates fluid through channels." }],
                },
                "parties": {
                  "applicants": {
                    "applicant": [
                      { "@data-format": "docdb", "applicant-name": { "name": { "$": "ACME CORP [US]" } } },
                      { "@data-format": "epodoc", "applicant-name": { "name": { "$": "Acme Corp [US]" } } },
                    ],
                  },
                  "inventors": {
                    "inventor": [
                      { "@data-format": "epodoc", "inventor-name": { "name": { "$": "Jane Doe [US]" } } },
                      { "@data-format": "epodoc", "inventor-name": { "name": { "$": "John Roe [US]" } } },
                    ],
                  },
                },
                "patent-classifications": {
                  "patent-classification": [
                    {
                      "classification-scheme": { "$": "CPCI", "@scheme": "CPCI" },
                      "section": { "$": "B" },
                      "class": { "$": "42" },
                      "subclass": { "$": "F" },
                      "main-group": { "$": "13" },
                      "subgroup": { "$": "12" },
                    },
                    {
                      "classification-scheme": { "$": "IPC", "@scheme": "IPC" },
                      "classification-symbol": { "$": "H04L9/00" },
                    },
                  ],
                },
              },
            },
          },
          {
            "exchange-document": {
              "@country": "EP",
              "@doc-number": "7654321",
              "@kind": "A1",
              "bibliographic-data": {
                "publication-reference": {
                  "document-id": { "@country": "EP", "@doc-number": "7654321", "@kind": "A1", "@date": "20220315", "@document-id-type": "docdb" },
                },
                "application-reference": {
                  "document-id": { "@country": "EP", "@doc-number": "20123456", "@date": "20210315", "@document-id-type": "docdb" },
                },
                "invention-title": { "$": "Rainwater collection tank", "@lang": "en" },
                "parties": {
                  "inventors": {
                    "inventor": { "@data-format": "docdb", "inventor-name": { "name": { "$": "Max Mustermann [DE]" } } },
                  },
                },
              },
            },
          },
        ],
      },
    },
  },
};

const OPS_XML_FIXTURE = `<ops:world-patent-data xmlns:ops="http://ops.epo.org">
<ops:biblio-search total-result-count="2"><ops:search-result><exchange-documents>
<exchange-document country="US" doc-number="1234567" kind="B2"><bibliographic-data>
<publication-reference><document-id document-id-type="docdb" country="US" doc-number="1234567" kind="B2" date="20210105"/></publication-reference>
<application-reference><document-id document-id-type="docdb" country="US" doc-number="16999999" kind="A1" date="20200601"/></application-reference>
<priority-claims><priority-claim><document-id document-id-type="docdb" country="US" doc-number="16888888" date="20190601"/></priority-claim></priority-claims>
<invention-title lang="en">Solar panel cooling system</invention-title>
<abstract lang="en"><p>A cooling system for solar panels.</p><p>It circulates fluid through channels.</p></abstract>
<parties><applicants><applicant data-format="docdb"><applicant-name><name>ACME CORP [US]</name></applicant-name></applicant><applicant data-format="epodoc"><applicant-name><name>Acme Corp [US]</name></applicant-name></applicant></applicants><inventors><inventor data-format="epodoc"><inventor-name><name>Jane Doe [US]</name></inventor-name></inventor><inventor data-format="epodoc"><inventor-name><name>John Roe [US]</name></inventor-name></inventor></inventors></parties>
<patent-classifications><patent-classification><classification-scheme scheme="CPCI"/><section>B</section><class>42</class><subclass>F</subclass><main-group>13</main-group><subgroup>12</subgroup></patent-classification><patent-classification><classification-scheme scheme="IPC"/><classification-symbol>H04L9/00</classification-symbol></patent-classification></patent-classifications>
</bibliographic-data></exchange-document>
<exchange-document country="EP" doc-number="7654321" kind="A1"><bibliographic-data>
<publication-reference><document-id document-id-type="docdb" country="EP" doc-number="7654321" kind="A1" date="20220315"/></publication-reference>
<application-reference><document-id document-id-type="docdb" country="EP" doc-number="20123456" date="20210315"/></application-reference>
<invention-title lang="en">Rainwater collection tank</invention-title>
<parties><inventors><inventor data-format="docdb"><inventor-name><name>Max Mustermann [DE]</name></inventor-name></inventor></inventors></parties>
</bibliographic-data></exchange-document>
</exchange-documents></ops:search-result></ops:biblio-search></ops:world-patent-data>`;

// --- mock fetch helpers ---

function mockResponse({ ok = true, status = 200, body = "" } = {}) {
  return { ok, status, text: async () => body };
}

function mockJson(payload, status = 200) {
  return mockResponse({ ok: status >= 200 && status < 300, status, body: JSON.stringify(payload) });
}

function setTestCredentials() {
  process.env.EPO_OPS_CONSUMER_KEY = "test-key";
  process.env.EPO_OPS_CONSUMER_SECRET = "test-secret";
}

function clearTestCredentials() {
  delete process.env.EPO_OPS_CONSUMER_KEY;
  delete process.env.EPO_OPS_CONSUMER_SECRET;
}

test.beforeEach(() => {
  resetEpoOpsTokenCache();
  clearTestCredentials();
});

/** Mock fetch routing by URL; records every call for assertions. */
function routingFetch(handler) {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url: String(url), init });
    return handler(String(url), init, calls.length);
  };
  return { fetchImpl, calls };
}

function authHandler(token = "tok-1", expiresIn = 1200) {
  return (url, init) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: token, token_type: "Bearer", expires_in: expiresIn });
    throw new Error(`unexpected URL ${url}`);
  };
}

// --- CQL + URLs ---

test("CQL builds a title/abstract phrase and escapes quotes and backslashes", () => {
  assert.equal(buildEpoCql("solar panels"), 'ta="solar panels"');
  assert.equal(buildEpoCql('solar "panels" \\ test'), 'ta="solar \\"panels\\" \\\\ test"');
});

test("search URL carries the CQL query against the biblio endpoint", () => {
  const url = epoOpsSearchUrl("solar panels");
  assert.equal(url.hostname, "ops.epo.org");
  assert.equal(url.pathname, "/3.2/rest-services/published-data/search/biblio");
  assert.equal(url.searchParams.get("q"), 'ta="solar panels"');
});

test("publication URL is the stable Espacenet publicationDetails deep link", () => {
  assert.equal(
    buildEpoOpsPublicationUrl("US", "1234567", "B2"),
    "https://worldwide.espacenet.com/publicationDetails/biblio?CC=US&NR=1234567&KC=B2&FT=D",
  );
  assert.equal(EPO_OPS_MAX_RESULTS, 20);
});

// --- JSON parsing / mapping ---

test("BadgerFish JSON fixture maps to the patent record shape", () => {
  const items = parseEpoOpsBiblio(OPS_JSON_FIXTURE);
  assert.equal(items.length, 2);

  const [first, second] = items;
  assert.equal(first.publication_number, "US1234567B2");
  assert.equal(first.title, "Solar panel cooling system");
  assert.equal(first.abstract, "A cooling system for solar panels. It circulates fluid through channels.");
  assert.deepEqual(first.inventors, ["Jane Doe [US]", "John Roe [US]"]);
  assert.equal(first.assignee, "Acme Corp [US]");
  assert.deepEqual(first.dates, { priority: "2019-06-01", filing: "2020-06-01", publication: "2021-01-05", grant: "2021-01-05" });
  assert.deepEqual(first.classifications, { ipc: ["H04L9/00"], cpc: ["B42F13/12"] });
  assert.equal(first.url, "https://worldwide.espacenet.com/publicationDetails/biblio?CC=US&NR=1234567&KC=B2&FT=D");
  assert.equal(first.linkouts.googlePatents, "https://patents.google.com/patent/US1234567B2/en");
  assert.match(first.linkouts.patentscope, /patentscope\.wipo\.int/);
  assert.match(first.linkouts.espacenet, /espacenet/);
  assert.equal(first.source, "EPO OPS");
  assert.equal(first.type, "patent");
  assert.equal(first.evidence, "sourced");

  assert.equal(second.publication_number, "EP7654321A1");
  assert.equal(second.title, "Rainwater collection tank");
  assert.equal(second.abstract, "");
  assert.deepEqual(second.inventors, ["Max Mustermann [DE]"]);
  assert.equal(second.assignee, null);
  assert.deepEqual(second.dates, { priority: null, filing: "2021-03-15", publication: "2022-03-15", grant: null });
  assert.deepEqual(second.classifications, { ipc: [], cpc: [] });
  assert.equal(second.url, "https://worldwide.espacenet.com/publicationDetails/biblio?CC=EP&NR=7654321&KC=A1&FT=D");
});

test("single-result envelope (dict, not list) parses", () => {
  const single = JSON.parse(JSON.stringify(OPS_JSON_FIXTURE));
  const search = single["ops:world-patent-data"]["ops:biblio-search"];
  search["@total-result-count"] = "1";
  search["ops:search-result"]["exchange-documents"] = {
    "exchange-document": search["ops:search-result"]["exchange-documents"][0]["exchange-document"],
  };
  const items = parseEpoOpsBiblio(single);
  assert.equal(items.length, 1);
  assert.equal(items[0].publication_number, "US1234567B2");
});

test("zero-result envelope parses to an empty list, not a failure", () => {
  const empty = {
    "ops:world-patent-data": {
      "ops:biblio-search": { "@total-result-count": "0", "ops:search-result": {} },
    },
  };
  assert.deepEqual(parseEpoOpsBiblio(empty), []);
  assert.deepEqual(parseEpoOpsBiblio({}), []);
  assert.deepEqual(parseEpoOpsBiblio(null), []);
});

// --- XML parsing / mapping ---

test("XML fixture maps to the same record shape as JSON", () => {
  const items = parseEpoOpsBiblioXml(OPS_XML_FIXTURE);
  assert.equal(items.length, 2);
  assert.equal(items[0].publication_number, "US1234567B2");
  assert.equal(items[0].title, "Solar panel cooling system");
  assert.equal(items[0].abstract, "A cooling system for solar panels. It circulates fluid through channels.");
  assert.deepEqual(items[0].inventors, ["Jane Doe [US]", "John Roe [US]"]);
  assert.equal(items[0].assignee, "Acme Corp [US]");
  assert.deepEqual(items[0].dates, { priority: "2019-06-01", filing: "2020-06-01", publication: "2021-01-05", grant: "2021-01-05" });
  assert.deepEqual(items[0].classifications, { ipc: ["H04L9/00"], cpc: ["B42F13/12"] });
  assert.equal(items[0].source, "EPO OPS");
  assert.equal(items[1].publication_number, "EP7654321A1");
  assert.equal(items[1].assignee, null);
  assert.equal(items[1].dates.grant, null);
});

// --- auth + search flow with mocked fetch ---

test("search sends Basic auth, Bearer search, JSON accept and X-OPS-Range 1-20", async () => {
  setTestCredentials();
  const { fetchImpl, calls } = routingFetch((url, init) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    if (url.includes("/search/biblio")) return mockJson(OPS_JSON_FIXTURE);
    throw new Error(`unexpected URL ${url}`);
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.equal(status.ok, true);
  assert.equal(status.count, 2);
  assert.equal(items.length, 2);

  const authCall = calls.find((c) => c.url.includes("/auth/accesstoken"));
  assert.equal(authCall.init.method, "POST");
  assert.equal(authCall.init.headers.Authorization, `Basic ${Buffer.from("test-key:test-secret").toString("base64")}`);
  assert.equal(authCall.init.headers["Content-Type"], "application/x-www-form-urlencoded");
  assert.equal(authCall.init.body, "grant_type=client_credentials");

  const searchCall = calls.find((c) => c.url.includes("/search/biblio"));
  assert.equal(searchCall.init.headers.Authorization, "Bearer tok-1");
  assert.equal(searchCall.init.headers.Accept, "application/json");
  assert.equal(searchCall.init.headers["X-OPS-Range"], "1-20");
});

test("token is cached: two searches make one auth call", async () => {
  setTestCredentials();
  let authCalls = 0;
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) {
      authCalls++;
      return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    }
    return mockJson(OPS_JSON_FIXTURE);
  });
  await searchEpoOps("solar panels", fetchImpl);
  await searchEpoOps("rainwater harvesting", fetchImpl);
  assert.equal(authCalls, 1);
});

test("expired token is refreshed: expires_in 0 forces a new auth per search", async () => {
  setTestCredentials();
  let authCalls = 0;
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) {
      authCalls++;
      return mockJson({ access_token: `tok-${authCalls}`, token_type: "Bearer", expires_in: 0 });
    }
    return mockJson(OPS_JSON_FIXTURE);
  });
  await searchEpoOps("solar panels", fetchImpl);
  const second = await searchEpoOps("solar panels", fetchImpl);
  assert.equal(authCalls, 2);
  assert.equal(second.status.ok, true);
});

test("401 on search refreshes the token once and retries", async () => {
  setTestCredentials();
  let authCalls = 0;
  let searchCalls = 0;
  const { fetchImpl } = routingFetch((url, init) => {
    if (url.includes("/auth/accesstoken")) {
      authCalls++;
      return mockJson({ access_token: `tok-${authCalls}`, token_type: "Bearer", expires_in: 1200 });
    }
    searchCalls++;
    if (init.headers.Authorization === "Bearer tok-1") return mockResponse({ ok: false, status: 401, body: "" });
    return mockJson(OPS_JSON_FIXTURE);
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.equal(status.ok, true);
  assert.equal(items.length, 2);
  assert.equal(authCalls, 2);
  assert.equal(searchCalls, 2);
});

test("429 on search retries once and succeeds", async () => {
  setTestCredentials();
  let searchCalls = 0;
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    searchCalls++;
    if (searchCalls === 1) return mockResponse({ ok: false, status: 429, body: "" });
    return mockJson(OPS_JSON_FIXTURE);
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.equal(status.ok, true);
  assert.equal(items.length, 2);
  assert.equal(searchCalls, 2);
});

test("XML body is parsed when OPS answers XML despite Accept: application/json", async () => {
  setTestCredentials();
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    return mockResponse({ ok: true, status: 200, body: OPS_XML_FIXTURE });
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.equal(status.ok, true);
  assert.equal(items.length, 2);
  assert.equal(items[0].publication_number, "US1234567B2");
});

// --- graceful degradation: never throws, always a degraded status ---

test("not_configured without env vars", async () => {
  const { fetchImpl, calls } = routingFetch(() => {
    throw new Error("fetch must not be called without credentials");
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.source, "EPO OPS");
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /not_configured/);
  assert.equal(calls.length, 0);
});

test("auth 401 degrades with auth_failed, never throws", async () => {
  setTestCredentials();
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockResponse({ ok: false, status: 401, body: "" });
    throw new Error(`unexpected URL ${url}`);
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /auth_failed.*401/);
});

test("auth 429 retries once, then degrades as quota_throttled", async () => {
  setTestCredentials();
  let authCalls = 0;
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) {
      authCalls++;
      return mockResponse({ ok: false, status: 429, body: "" });
    }
    throw new Error(`unexpected URL ${url}`);
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /quota_throttled.*429/);
  assert.equal(authCalls, 2);
});

test("repeated 429 on search degrades, does not retry forever", async () => {
  setTestCredentials();
  let searchCalls = 0;
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    searchCalls++;
    return mockResponse({ ok: false, status: 429, body: "" });
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /429/);
  assert.equal(searchCalls, 2);
});

test("repeated 500 on search degrades with the upstream status", async () => {
  setTestCredentials();
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    return mockResponse({ ok: false, status: 500, body: "" });
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /upstream HTTP 500/);
});

test("403 on search degrades as quota_exceeded with no retry", async () => {
  setTestCredentials();
  let searchCalls = 0;
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    searchCalls++;
    return mockResponse({ ok: false, status: 403, body: "" });
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /quota_exceeded.*403/);
  assert.equal(searchCalls, 1);
});

test("timeout degrades as timed out, never throws", async () => {
  setTestCredentials();
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    const error = new Error("The operation timed out");
    error.name = "TimeoutError";
    throw error;
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /timed out/);
});

test("network failure degrades, never throws", async () => {
  setTestCredentials();
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    throw new Error("fetch failed");
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /fetch failed/);
});

test("malformed payloads degrade as malformed_response", async () => {
  setTestCredentials();
  for (const body of ["this is not json or xml", "{}", ""]) {
    const { fetchImpl } = routingFetch((url) => {
      if (url.includes("/auth/accesstoken")) return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
      return mockResponse({ ok: true, status: 200, body });
    });
    resetEpoOpsTokenCache();
    const { items, status } = await searchEpoOps("solar panels", fetchImpl);
    assert.deepEqual(items, []);
    assert.equal(status.ok, false);
    assert.match(status.error ?? "", /malformed_response/);
  }
});

test("malformed auth payload degrades as auth_failed", async () => {
  setTestCredentials();
  const { fetchImpl } = routingFetch((url) => {
    if (url.includes("/auth/accesstoken")) return mockResponse({ ok: true, status: 200, body: "not json" });
    throw new Error(`unexpected URL ${url}`);
  });
  const { items, status } = await searchEpoOps("solar panels", fetchImpl);
  assert.deepEqual(items, []);
  assert.equal(status.ok, false);
  assert.match(status.error ?? "", /auth_failed/);
});

// --- wiring into unified patent search ---

test("searchPatents includes EPO OPS results labelled EPO OPS when configured", async () => {
  setTestCredentials();
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const target = String(url);
    if (target.includes("ops.epo.org/3.2/auth")) {
      return mockJson({ access_token: "tok-1", token_type: "Bearer", expires_in: 1200 });
    }
    if (target.includes("ops.epo.org")) return mockJson(OPS_JSON_FIXTURE);
    // Google Patents fails fast (404: no retry) so the test stays quick.
    return mockResponse({ ok: false, status: 404, body: "" });
  };
  try {
    const { patents, statuses } = await searchPatents("solar panels");
    // The topic ranker drops the rainwater fixture (zero matching terms
    // for "solar panels") — same as it does for Google Patents records —
    // while the EPO status still reports the client's raw count of 2.
    assert.equal(patents.length, 1);
    assert.ok(patents.every((item) => item.source === "EPO OPS"));
    assert.deepEqual(patents.map((item) => item.publication_number), ["US1234567B2"]);
    const epoStatus = statuses.find((entry) => entry.source === "EPO OPS");
    assert.equal(epoStatus?.ok, true);
    assert.equal(epoStatus?.count, 2);
    const googleStatus = statuses.find((entry) => entry.source === "Google Patents");
    assert.equal(googleStatus?.ok, false);
  } finally {
    globalThis.fetch = realFetch;
    clearTestCredentials();
    resetEpoOpsTokenCache();
  }
});

test("searchPatents still reports EPO OPS as not_configured without keys", async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => mockResponse({ ok: false, status: 404, body: "" });
  try {
    const { statuses } = await searchPatents("solar panels");
    const epoStatus = statuses.find((entry) => entry.source === "EPO OPS");
    assert.equal(epoStatus?.ok, false);
    assert.match(epoStatus?.error ?? "", /not_configured/);
  } finally {
    globalThis.fetch = realFetch;
  }
});
