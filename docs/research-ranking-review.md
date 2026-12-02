# Literature ranking review

The Research Lab displays SciFact as benchmark evidence. The [Kaggle output for version 377264106](https://www.kaggle.com/code/minagayid/innovator-scifact-literature-ranking-gpu/output?scriptVersionId=377264106) returned HTTP 404 with the access available on 2 December 2026. The project owner reported 300 held-out SciFact queries, with nDCG@10 increasing from 0.6967 to 0.7155 and Recall@10 increasing from 0.8157 to 0.8396. The output and checkpoint still need independent verification.

## Product smoke check

From the repository root, run `node --experimental-strip-types scripts/research-product-check.mjs`. It uses the same public index adapters as the browser fallback. It reports provider availability, result count, position of a known DOI, and exact DOI resolution. Live rankings and quotas can change.

| Public input | Known reference | Result on 2 December 2026 |
| --- | --- | --- |
| daytime radiative cooling under direct sunlight | [10.1038/nature13883](https://doi.org/10.1038/nature13883) | Rank 4 of 10. Both indexes responded. |
| electron ptychography achieves atomic-resolution limits | [10.1126/science.abg2533](https://doi.org/10.1126/science.abg2533) | Rank 1 of 10. Both indexes responded. |
| phase change materials for thermal energy storage review | [10.1016/s1359-4311(02)00192-8](https://doi.org/10.1016/S1359-4311(02)00192-8) | Reference absent from the six returned records. OpenAlex responded and Crossref was unavailable. The reference resolved separately by exact DOI. |
| 10.1038/nature14539 | [Exact DOI](https://doi.org/10.1038/nature14539) | Exact match from OpenAlex, with five related records in this run. |

The three title queries are navigation checks against known references. They do not supply complete relevance judgments or a product nDCG/recall score. There is no candidate score without the trained checkpoint and evaluation inputs.

## Ranking decision

Production and preview use provider ordering. Before enabling a ranker, verify the pinned Kaggle metrics and checkpoint hash with authorized access. Freeze a new set of labeled product queries and capture one candidate pool per query. Run the current ordering and the candidate on those same records. Review per-query and aggregate nDCG@10 and Recall@10, provider-outage behavior, and regressions on exact DOI lookups. Keep the checkpoints private and preserve the original index, DOI, and source URL on every result.

The shortlist holds up to 20 selected records in the browser tab session. JSON export includes the source, identifier, DOI when present, and citation metadata. Export uses a local download.
