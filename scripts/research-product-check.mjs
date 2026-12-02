// Compare stable public references against the existing provider ordering. This is a smoke check, not a relevance benchmark.
import { lookupPaper, searchPapers } from "../app/lib/research-index.ts";
import { publicIndexFetch } from "../app/lib/public-research-client.ts";

const titleCases = [
  { input: "daytime radiative cooling under direct sunlight", doi: "10.1038/nature13883" },
  { input: "electron ptychography achieves atomic-resolution limits", doi: "10.1126/science.abg2533" },
  { input: "phase change materials for thermal energy storage review", doi: "10.1016/s1359-4311(02)00192-8" },
];
// Use an exact DOI independently from the title cases to test identity preservation.
const doiCase = "10.1038/nature14539";
const fetchIndex = publicIndexFetch();

for (const { input, doi } of titleCases) {
  const { results, sources, unavailable } = await searchPapers(input, fetchIndex);
  const index = results.findIndex((record) => record.doi === doi);
  console.log(JSON.stringify({ input, expectedDoi: doi, rank: index < 0 ? null : index + 1,
    sources, unavailable, returned: results.length, firstDoi: results[0]?.doi ?? null }));
  if (!results.length || results.some((record) => record.evidence !== "sourced" || !record.url.startsWith("https://"))) process.exitCode = 1;
}

const exact = await lookupPaper(doiCase, fetchIndex);
console.log(JSON.stringify({ input: doiCase, matchedDoi: exact.paper?.doi ?? null,
  source: exact.paper?.source ?? null, related: exact.related.length, unavailable: exact.unavailable }));
if (exact.paper?.doi !== doiCase) process.exitCode = 1;
