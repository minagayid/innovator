---
name: engineers-estimate-checking
description: Use when reviewing, preparing, or challenging an engineer's estimate, bid tabulation, quantity takeoff, or opinion of probable construction cost for a building, civil, MEP, or invention-prototype project.
---

# Engineer's Estimate Checking

## Purpose

Produce an independent, auditable check of an engineer's estimate (EE) or opinion
of probable construction cost (OPCC) so that quantities, unit prices, markups,
contingency, escalation, and exclusions are internally consistent, market-realistic,
and traceable to drawings/specs. The goal is not a second guess — it is a
structured reconciliation that finds material errors (>1–2% of total or any
safety/scope omission) before bidding, funding approval, or a go/no-go decision.

## When to use

- Checking a consultant/contractor estimate against drawings at 30/60/90/100%.
- Comparing bids to the EE and flagging unbalanced, missing, or outlier items.
- Building an EE from scratch for a new invention, prototype, or building system.
- Value-engineering review: which line items drive cost and risk?
- Funding / grant / loan submission where an independent cost opinion is required.
- Change-order pricing review.

Do not use as a substitute for a licensed cost estimator on regulated public
procurement where local law requires a sealed estimate; flag that requirement.

## Inputs needed

1. Drawings + specs (revision/date), scope narrative, and exclusions list.
2. Estimate file with: item no., description, unit, quantity, unit price, extension,
   source/date of price, CSI/MasterFormat or UniFormat division.
3. Basis of estimate (BOE): design stage, location, date of pricing, labor basis
   (open shop / prevailing wage), tax, permits, escalation basis.
4. Geotechnical, utility, phasing, site-access, and working-hours constraints.
5. At least 2–3 market references: recent bid tabs for similar work in region,
   RSMeans / ENR / local cost index, vendor quotes (dated, with freight/lead time).
6. Schedule: start date, duration, milestone/phasing constraints.
7. Owner's budget, funding cap, alternates, allowances, and unit-price items.

If drawings and estimate revisions differ, stop and reconcile revision first.
Record every assumption in the BOE; an undocumented assumption is a finding.

## Method

1. **Freeze the basis.** Record estimate date, design %, location factor, currency,
   tax treatment, and what is included/excluded (design fees, permits, FF&E,
   owner costs, escalation, contingency). Normalize all comparisons to same basis.
2. **Reconcile scope to drawings.** Build a scope checklist by system/division.
   For each drawing sheet/spec section, confirm a corresponding estimate line or
   an explicit exclusion. Flag scope on drawings with no price and price with no
   drawing (both are errors until explained).
3. **Check arithmetic independently.** Re-extend every line: Q × UP. Re-add
   subtotals, markups, tax. Spreadsheet errors are common; never trust totals.
   Use the formulas in the next section. Tolerance: rounding only (<0.1%).
4. **Verify quantities (takeoff check).** Re-measure the top 10–20 items by value
   (typically 70–85% of cost — Pareto rule) from drawings. Check units match
   trade convention (e.g., concrete CY/m³ net vs. waste; steel tons erected vs.
   fabricated; piping LF by diameter/material; electrical devices EA vs. LF).
   Apply waste/lap/overbreak factors explicitly, not hidden in quantity.
5. **Benchmark unit prices.** For each major item, compare UP to: (a) recent bids
   (adjust for date/location/size), (b) published cost data, (c) vendor quotes.
   Decompose UP into material + labor + equipment + subcontractor markup where
   possible. Flag UPs >±20% from benchmark without documented reason.
6. **Check labor/equipment realism.** Crew composition, production rate
   (units/crew-hour), hours, wage + burden. A low UP often hides an impossible
   production rate. Cross-check duration: total labor-hours ÷ crew size ≈ schedule.
7. **Audit markups in correct order.** General conditions, overhead, profit,
   bond, insurance, tax — each on the correct base, not double-counted.
   Confirm bond/insurance rates match project size/type (see ranges below).
8. **Separate contingency, escalation, allowances.** They are not interchangeable.
   Contingency = unknown scope within defined project. Escalation = price movement
   to midpoint of construction. Allowance = known scope, unknown selection.
   Verify each is calculated once, on the right base, at a rate fit for design stage.
9. **Check alternates, unit prices, and allowances.** Additive/deductive alternates
   must include associated markups/tax. Unit prices for over/under-runs should be
   near marginal cost, not loaded with fixed costs (unbalancing risk).
10. **Risk and sensitivity.** List top cost risks (soil, utilities, long-lead,
    market volatility, phasing). Run ± sensitivity on top drivers. State a range,
    not false precision: e.g., P50 estimate with P80 contingency discussion.
11. **Bid comparison (if bids received).** Tabulate bids vs. EE by item; compute
    variance %; flag unbalanced pricing (front-loaded, penny bids, inflated
    overrun-likely items); check math, bid bonds, alternates, and responsiveness.
12. **Report findings by materiality.** Critical (>2% or scope/safety), Major
    (0.5–2%), Minor (<0.5%). Give corrected total and recommended budget.

## Key formulas & checks

Define: Q = quantity [unit], UP = unit price [$/unit], E = extension [$],
S = subtotal [$], r = rate [decimal], t = time [yr], i = annual escalation [decimal/yr].

- Extension: `E = Q × UP`  [$]. Recompute every line.
- Direct cost: `S_direct = Σ E_i` over all items [$].
- Markup stack (apply in contract order, each on stated base):
  `S_marked = S_direct × (1+r_GC) × (1+r_OH) × (1+r_profit)` — only if each
  is truly on the prior subtotal; if additive on direct, use `S_direct×(1+Σr)`.
  State which. Mixing the two is a classic 1–3% error.
- Bond: `Cost_bond = r_bond × Contract_value`. Typical r_bond ≈ 0.005–0.015
  (0.5–1.5%), higher for small/risky jobs. Insurance similar order; verify.
- Sales/use tax: `Tax = r_tax × Taxable_base`. Confirm taxable base (materials
  only vs. total; owner-exempt status). Wrong base = large error.
- Escalation to midpoint: `Esc = S × [(1+i)^t_mid − 1]`, t_mid = years from
  estimate date to midpoint of construction. i typically 0.03–0.06/yr in normal
  markets; use published index (ENR BCI/CCI, local) and cite it. Do not escalate
  contingency twice.
- Contingency by design stage (owner/design contingency, typical ranges):
  concept/feasibility 20–30%, schematic 15–20%, design development 10–15%,
  construction documents 5–10%, bid-ready 3–5%. Construction contingency
  (owner-held, post-award) separate: 5–10% renovation, 3–5% new build.
  Rates outside range need justification.
- Location adjustment: `UP_local = UP_national × LF_local / LF_base`, LF =
  location factor [dimensionless]. Date adjustment via cost index ratio similarly.
- Quantity checks (examples):
  - Concrete volume: `V = L×W×T` [m³ or CY; 1 CY = 0.7646 m³], + waste 3–5%
    flatwork, 5–10% foundations/footings (overbreak), stated separately.
  - Rebar: kg or lb per m³/CY of concrete by element type (slab ~60–100 kg/m³,
    beams/columns 100–200 kg/m³ — order-of-magnitude only; verify from drawings).
  - Structural steel: tons from member takeoff + connections/detailing 5–10%.
  - Earthwork: bank vs. loose vs. compacted volume; swell 10–30% (soil-dependent),
    shrink 5–15%. State which volume the UP pays for.
  - Piping/duct/conduit: LF/m by size + fittings/valves EA; hangers/supports and
    insulation often missed — check as separate lines or in UP build-up.
- Unit-price build-up: `UP = (Mat + Labor + Equip) × (1+r_sub_markup)` with
  `Labor = Crew_cost_per_hour / Production_rate` [$/unit], production in units/hr.
- Variance: `Var% = (Bid − EE)/EE × 100`. Investigate items |Var| >25% and
  value >0.5% of total; total bid within ±10% of EE is generally market-validating.
- Cost per area sanity: `$/SF or $/m² = Total / GFA`. Compare to benchmarks for
  building type/quality; a >20% deviation demands explanation, not acceptance.
- Accuracy expectations (AACE-style classes, indicative): Class 5 concept
  −30/+50%, Class 4 feasibility −20/+30%, Class 3 budget −15/+20%,
  Class 2 control −10/+15%, Class 1 bid −5/+10%. Report the class honestly.

## Common failure modes

- Estimate revision lags drawing revision; new scope unpriced.
- Double-counting: item in both general contractor and subcontractor scope;
  markup on markup; tax + bond on wrong base; escalation on contingency.
- Missing scope: demolition, shoring, dewatering, utility taps/fees, testing,
  commissioning, temporary facilities, winter conditions, permits, freight.
- Quantities net with no waste, or waste buried in both Q and UP.
- Stale unit prices (no date/location adjustment); single vendor quote treated
  as market price; quote excludes freight, startup, warranty, tax.
- Unrealistic production rates / crew sizes; schedule impossible at priced crew.
- Contingency used as a plug to hit budget; allowances with no basis.
- Unbalanced bids: front-loading, inflated unit prices on likely-overrun items.
- Alternates priced without markups/tax; deductive alternates under-credited.
- Exclusions list contradicts drawings; owner costs silently included/excluded.
- False precision: total to the dollar at 30% design.

## Verification checklist

- [ ] Basis frozen: date, design %, location, tax, inclusions/exclusions recorded
- [ ] Every drawing/spec system mapped to a line item or explicit exclusion
- [ ] All extensions, subtotals, markups, tax independently recomputed
- [ ] Top items by value (≥70% of cost) quantities re-measured from drawings
- [ ] Units and waste/overbreak/swell factors explicit and trade-correct
- [ ] Major unit prices benchmarked to ≥2 sources, date/location adjusted
- [ ] Labor crews, production rates, and implied schedule cross-checked
- [ ] Markup order and bases verified; bond/insurance rates justified
- [ ] Contingency, escalation (to midpoint), allowances separate and stage-fit
- [ ] Alternates and unit prices include markups; unbalancing checked
- [ ] $/SF (or $/m²) and cost-class accuracy range sanity-checked
- [ ] Risks, sensitivity, and recommended budget (with range) stated

## Output format

Produce a checking memorandum containing:

1. Header: project, estimate date/revision, design %, checker, date of check.
2. Executive summary: EE total as submitted, corrected total, variance $ and %,
   recommended budget, estimate class/accuracy range, bid-readiness verdict.
3. Basis of estimate table (inclusions, exclusions, tax, escalation, contingency).
4. Findings table: item, finding, $ impact, severity, evidence (drawing/benchmark).
5. Quantity-check table for major items: EE Q vs. checked Q, variance.
6. Unit-price benchmark table: EE UP vs. benchmark range, source/date.
7. Corrected estimate summary by division with markup stack shown stepwise.
8. Risk register + sensitivity on top drivers; alternates/allowances review.
9. Recommendations: revise, re-bid, VE targets, contingency to carry.
10. Appendices: takeoff notes, quotes/index sources, assumptions log.

Use consistent currency, rounding (nearest $100/$1,000 by size), and show every
formula input so a third party can reproduce the corrected total exactly.

## References to consult

AACE International Recommended Practices (cost estimate classification, contingency);
RSMeans / ENR cost data and indices; CSI MasterFormat / UniFormat; local public-
procurement rules for engineer's estimates and bid evaluation; ASPE estimating
practice. Consult current editions; do not reproduce copyrighted tables.

## Appendix A — Worked checking sequence (illustrative numbers)

1. Submitted EE total $2,400,000 at 60% design; corrected extensions remove a
   $18,500 double extension (0.8% — Major).
2. Top-item quantity check: concrete 420 CY claimed vs. 385 CY measured net
   + 5% waste = 404 CY; variance 16 CY × $650/CY = $10,400 (Major).
3. Unit-price benchmark: structural steel $4,800/ton claimed vs. bid range
   $3,900–$4,400/ton date/location adjusted; excess on 85 tons ≈ $51,000
   at midpoint (Critical, >2%). Require quote or revise.
4. Markup audit: profit applied on subtotal already including bond and tax;
   contract order is profit before bond/tax; correction −$22,000.
5. Contingency 5% at 60% design is below the 10–15% stage range; recommend
   carrying 12% design contingency in budget even if EE line stays 5%, and
   state the gap to the owner explicitly rather than hiding it.
6. Escalation: 18 months to midpoint at 4%/yr → factor (1.04)^1.5 − 1 = 6.1%;
   EE carried 3% flat; shortfall ≈ 3.1% of escalated base.
7. Corrected EE and recommended budget reported as two numbers with the
   bridge (waterfall) between them itemized. Never present only the net.

## Appendix B — Red-flag phrases in estimates

- "Allowance included" with no amount, basis, or draw-down rules.
- "By others" on scope the drawings show in this contract.
- Unit price exactly equal to a round budget plug (e.g., $100,000 lump sum
  for a measurable system).
- Contingency percentage that exactly makes the total hit the budget.
- Quotes older than 90 days in a volatile market with no validity date.
- "Tax included" without rate or taxable base; "bond included" likewise.
- Quantities identical across design revisions despite drawing changes.
- Alternates that change total by less than the direct-cost difference
  (markups omitted on the alternate).

## Appendix C — Estimate review meeting agenda (60 minutes)

1. Basis freeze and revision reconciliation (10 min).
2. Critical findings walk-through with $ bridge (20 min).
3. Quantity/benchmark disputes: evidence, decision, owner (15 min).
4. Contingency/escalation/budget recommendation (10 min).
5. Actions: who revises what, by when; re-check scope (5 min).
Record decisions in the checking memo; verbal agreements evaporate.

## Appendix D — Division-level completeness prompts

- **General requirements:** supervision, temporary facilities/utilities,
  layout/survey, testing, cleaning, closeout, permits/fees split.
- **Site/civil:** clearing, earthwork balance (cut/fill/import/export),
  shoring, dewatering, paving sections, landscaping establishment period.
- **Concrete:** formwork, reinforcing, placing/finishing, curing, joints,
  embeds — confirm which are in the CY price and which are separate lines.
- **Metals:** fabrication, erection, connections, deck, miscellaneous metals,
  galvanizing/paint system, fireproofing interface.
- **Envelope:** air/vapor barriers, flashing, sealants, testing (mockups,
  water testing), warranty requirements priced.
- **Interiors:** substrate prep, ceilings with MEP coordination, specialties,
  signage, FF&E boundary.
- **MEP/fire:** equipment, distribution, insulation, hangers/supports,
  controls, startup, testing/adjusting/balancing, commissioning support.
- **Electrical:** service, distribution, branch, lighting, low-voltage
  boundary, utility fees, temporary power.
For each division ask: measured how, priced from what source, waste included
where, markup applied once, exclusion stated if not included?
