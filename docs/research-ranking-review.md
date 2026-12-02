# Literature ranking review

The Research Lab displays two verified Kaggle evaluations. The signed-in SciFact output contains the evaluation JSON and a SafeTensors checkpoint. The fixed SciDocs check contains a separate evaluation JSON. Access to these private runs requires the Kaggle account that owns them.

| Benchmark | Queries | Frozen encoder → hybrid nDCG@10 | Frozen encoder → hybrid Recall@10 | Output |
| --- | ---: | ---: | ---: | --- |
| SciFact held-out split | 300 | 0.6967 → 0.7155 | 0.8157 → 0.8396 | [Kaggle version 377264106](https://www.kaggle.com/code/minagayid/innovator-scifact-literature-ranking-gpu/output?scriptVersionId=377264106) |
| SciDocs citation retrieval | 512 | 0.1995 → 0.2098 | 0.2124 → 0.2236 | [Kaggle version 377276716](https://www.kaggle.com/code/minagayid/innovator-scidocs-transfer-check-gpu/output?scriptVersionId=377276716) |

The SciDocs evaluation scored 25,657 documents with the same pinned encoder and coefficients learned on SciFact. The paired bootstrap 95% interval for the nDCG@10 gain over the frozen encoder was 0.0054–0.0155. The SciDocs task measures citation retrieval from paper titles. Product queries and patent search need their own evaluations.

## Product smoke check

From the repository root, run `node --experimental-strip-types scripts/research-product-check.mjs`. It uses the same public index adapters as the browser fallback. It reports provider availability, result count, position of a known DOI, and exact DOI resolution. Live rankings and quotas can change.

| Public input | Known reference | Result on 2 December 2026 |
| --- | --- | --- |
| daytime radiative cooling under direct sunlight | [10.1038/nature13883](https://doi.org/10.1038/nature13883) | Rank 4 of 10. Both indexes responded. |
| electron ptychography achieves atomic-resolution limits | [10.1126/science.abg2533](https://doi.org/10.1126/science.abg2533) | Rank 1 of 10. Both indexes responded. |
| phase change materials for thermal energy storage review | [10.1016/s1359-4311(02)00192-8](https://doi.org/10.1016/S1359-4311(02)00192-8) | Reference absent from the six returned records. OpenAlex responded and Crossref was unavailable. The reference resolved separately by exact DOI. |
| 10.1038/nature14539 | [Exact DOI](https://doi.org/10.1038/nature14539) | Exact match from OpenAlex, with five related records in this run. |

The three title queries are navigation checks against known references. Product-wide nDCG and recall require complete relevance judgments and candidate scores on a frozen provider result set.

## Ranking decision

Production and preview use provider ordering. Before enabling a ranker, verify the checkpoint hash with authorized access. Freeze a new set of labeled product queries and capture one candidate pool per query. Run the current ordering and the candidate on those same records. Review per-query and aggregate nDCG@10 and Recall@10, provider-outage behavior, and regressions on exact DOI lookups. Keep the checkpoints private and preserve the original index, DOI, and source URL on every result.

The shortlist holds up to 20 selected records in the browser tab session. JSON export includes the source, identifier, DOI when present, and citation metadata. Export uses a local download.
