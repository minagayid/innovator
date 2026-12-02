// Non-mutating release gate for a deployed Innovator server (not the browser fallback).
// Usage: node scripts/production-research-check.mjs https://your-prod-origin
import assert from "node:assert/strict";

const base = new URL(process.argv[2] ?? "");
assert.equal(base.protocol, "https:", "Supply an HTTPS deployment origin.");
assert.equal(base.username + base.password + base.pathname + base.search + base.hash, "/", "Supply only a deployment origin.");

async function get(path, params = {}) {
  const url = new URL(path, base);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(25_000),
    redirect: "error",
  });
  const payload = await res.json();
  return { status: res.status, payload };
}

const doi = "10.1038/nature13883";
const [health, search, lookup, invalid] = await Promise.all([
  get("/healthz"),
  get("/api/research", { q: "daytime radiative cooling under direct sunlight" }),
  get("/api/scholar", { paper: doi }),
  get("/api/research"),
]);

const failures = [];
function check(ok, message) { if (!ok) failures.push(message); }
check(health.status === 200 && health.payload.service === "innovator" && health.payload.ok === true, "Health check did not identify a healthy Innovator deployment.");
const results = Array.isArray(search.payload.results) ? search.payload.results : [];
check(search.status === 200 && results.length > 0, "The server search did not return papers.");
check(results.some((record) => typeof record.doi === "string" && !!record.doi && record.evidence === "sourced" && typeof record.url === "string" && record.url.startsWith("https://")), "The server search did not return a sourced paper with a DOI and an HTTPS reference.");
check(lookup.status === 200 && lookup.payload.paper?.doi === doi, "Exact DOI lookup did not identify the expected record.");
check(invalid.status === 400, "The server accepted an empty query.");
console.log(JSON.stringify({
  origin: base.origin,
  health: health.status,
  search: search.status,
  returned: results.length,
  sources: search.payload.sources ?? [],
  unavailable: search.payload.unavailable ?? [],
  doiLookup: lookup.status,
  matchedDoi: lookup.payload.paper?.doi ?? null,
  invalidQuery: invalid.status,
  passed: failures.length === 0,
  failures,
}));
if (failures.length) process.exitCode = 1;
