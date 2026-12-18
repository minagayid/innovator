---
name: innovator-engineering-debate
description: Challenge a prototype dossier before first-article ordering. Use for independent design-for-manufacture, measurement, feasibility and change review, especially when models disagree or a user asks for delegated engineering debate.
---

# Engineering debate

Use the source dossier and a fixed revision. When delegation is authorized, appoint a design owner and distinct manufacturing and metrology reviewers. Ask each reviewer for independent calculations before showing the owner's conclusion. Otherwise perform separated review passes and identify the single reviewer. Never portray models as licensed professionals or simulated tests as machine results.

1. Freeze intended function, scope exclusions, precision, units, interfaces, failure cost and the easiest competing solution. Capture file hashes. Challenge any narrowing from the original product to a bench demonstration.
2. The manufacturing reviewer recomputes dimension chains with actual stock extremes, assembly access, tolerances, adhesives, seals, supplier drawings and removal path. Open the CAD, count solids or cut loops, inspect joints and reconcile with the BOM. Test one incorrect assembly. Classify unresolved items by the first operation they block.
3. The measurement reviewer independently derives the limiting signal, instrument error, repeatability, response and sampling budget. Introduce a known bad sample that could falsely pass, such as common bias, hidden central defect, time loss or pressure drift. Test an uninformative or missing input. Define a decision band before data collection.
4. Send challenges to the owner with a predicted failure and falsifier. Require written acceptance, a quantitative rebuttal or a revised part/test. Repeat at the corrected revision. A vote cannot close a numerical discrepancy. Distinguish analytical resolution from pending supplier and bench evidence. Record withdrawn objections and why.
5. Populate a CSV per design following references/review.md. Run python3 scripts/review.py file.csv. Inspect the cited evidence personally. Recalculate every changed dependency and re-open all release drawings. Never allow this script to approve a production run.
6. Publish a signed-off decision only when an accountable person authorizes it. Otherwise provide the strongest supported stage, remaining holds, first physical test, responsible role and an explicit stop rule. Keep the case private and share only the generic skill.

