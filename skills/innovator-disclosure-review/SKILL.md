---
name: innovator-disclosure-review
description: Turn an existing Innovator invention and a reference publication into a private bilingual engineering disclosure, reproducible model, patent review package and bench decision. Use for prototype or patent preparation before any publication.
---

# Innovator disclosure review

## Intake and provenance
1. Accept a repository path and revision, jurisdiction, intended use, resource ceiling and a reference record. Match title, ORCID, DOI, publication date and version against primary records. If unavailable, identify the local report by revision and date and mark publication order unknown. Read the source design, review corrections, calculations and diagrams. Record blob IDs and public history. Separate original material, human contributions, AI suggestions and unresolved ownership. Keep technical outputs private until release is authorized.
2. For a portfolio, choose distinct fields by testability, access to a matched control, risk and ability to disprove the mechanism. Route idea exploration to invention-generation-orchestrator and rejection tests to invention-validation-lab. Prefer reversible tabletop tests. Define one measurable failure, one causal intervention and a simpler alternative per file.

## Evidence and design
3. Search by mechanism, function, synonyms and adjacent industries. Log actual queries, dates, publication IDs and links. Inspect claims, drawings, priority chains, family duplicates, public repository disclosures and non-patent literature. Map each independent limitation to a passage and drawing. Mark abstract-only hits preliminary. Separate single-document anticipation, combinations, and country-specific freedom to operate. Never infer novelty from an empty result.
4. Use bounded-invention-engineering for SI equations. Freeze variables, units, parameter sources, operating bounds, uncertainty and a falsification threshold. Check conservation, tolerance stacks and limiting cases. Run a nominal case, low/high sweep, zero input and adversarial failure. Save executable code, assertions and CSV. Keep measured data in a different table with instrument, calibration, date, specimen and raw trace.
5. Use invention-engineering-handoff for numbered parts, materials, quantities, interfaces, datums, tolerances, process sequence, service state, foreseeable failures and stop conditions. Price by dated quote and currency. Separate tooling, yield, labour, verification, replacement, overhead and per-unit cost. Treat placeholders as assumptions.
6. Use invention-visual-package for concept art and patent-figure-preparation for separate line drawings. Freeze numbering across perspective, section, exploded view and state diagram. Check scale, connectivity, polarity, clearances and visible features manually. Mark omitted views and unverified dimensions. Never manufacture from a render.

## Output and decision
7. Write technical field, problem and baseline, proposed distinction, brief drawing description, enabling embodiment, alternatives, industrial use, one independent claim with dependent fallbacks, claim support matrix and Arabic/English abstracts. Check the selected office's current instructions. Flag missing human inventorship, public disclosure dates, rights, translations, fees and counsel review. Do not file or publish automatically.
8. Pre-register specimens, randomization, repeats, negative controls, uncertainty and pass/hold criteria. Reproduce the model in a clean directory. Inspect rendered pages and reopen the archive. Return the decision, missing evidence, owner and cheapest next test. Preserve a versioned private bundle and publish only the generic procedure to a shared knowledge base.
9. In Innovator create a separate private record per revision. Store source, mechanism, evidence, assumptions, model, figures, claim map, tests, risks and decision as linked fields. On a dimension change invalidate calculations, figures and linked claims. Permit export of drafts with visible gaps. Keep filing and production actions separate, manually reviewed and disabled by default.

Run scripts/check.py on a JSON record. This paragraph is the checker's contract; if the two ever disagree, the checker is wrong.

Required strings: source, mechanism, baseline, units, stop, next_test.

- `units` must name a unit system (SI, CGS, Imperial, US customary) or contain at least one real unit. `N*m`, `N m` and `Nm` are the same unit and all pass. A word that is not a unit, such as `bananas`, holds the record.
- Every evidence row needs `kind` (assumed, sourced, computed or measured), a `value` and a `reference`.
- A `value` must be a value. A word such as `a lot`, `unknown`, `n/a` or `tbd` holds the record, because a record cannot be checked against a shrug.
- A `reference` must resolve to something a reader can open: a URL, a DOI, a file path, a dated run, or a numbered place such as `eq. 4`, `sheet 4`, `table 2` or `run 3`. `gut feel` and `none` do not resolve.
- At least one row must be sourced, computed or measured. A record made only of assumptions has no evidence to check, so it holds however well it is formatted.
- Measured entries also require a `trace` and an `instrument`.

Exit 0 means the structure and those evidence rules pass, and it prints DRAFT STRUCTURE OK / NO RELEASE. Exit 1 means HOLD with the failing field named. This check tests structure and evidence form only: it cannot tell whether a value is correct, and a passing check authorizes no release.
