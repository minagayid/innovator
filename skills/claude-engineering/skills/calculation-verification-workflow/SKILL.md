---
name: calculation-verification-workflow
description: Use when an engineering, scientific, financial, or analytical deliverable depends on numbers that must be right — sizing, loads, capacities, costs, performance claims — and a single unchecked calculation chain could silently carry an error into the final answer; covers independent recomputation by a second route, margin tables, sign/unit/dimension checks, order-of-magnitude benchmarks, sensitivity analysis, and rounding discipline.
---

# Calculation Verification Workflow

## Purpose

Most calculation errors are not arithmetic slips. They are wrong
inputs, wrong units, a sign flipped three steps upstream, a formula
applied outside its valid range, or a plausible-looking result nobody
ever compared against reality. Re-reading your own working rarely
catches these, because you re-read what you meant, not what you wrote.

This skill verifies numbers the way an independent checker would:
recompute the headline results by a genuinely different route, put
demand and capacity side by side with explicit margins, audit units
and signs mechanically, benchmark against order-of-magnitude reality,
probe how sensitive the conclusion is to each key assumption, and
round only at the end. The goal is not more decimal places; it is
knowing which numbers are solid, which are marginal, and which would
flip the conclusion if an assumption moved.

Core principles:

1. **A result computed one way is a hypothesis.** It becomes a finding
   only after a second, independent route lands in the same place.
2. **Margins are stated, not implied.** "It works" is not a check;
   "demand 82, capacity 120, margin +46%" is.
3. **Units and signs are checked mechanically**, term by term, not by
   eyeballing the final number.
4. **Every headline number gets a reality anchor** — a known quantity
   of similar size it can be compared against.
5. **Sensitivity tells you where to spend care.** An assumption the
   answer barely depends on needs little defence; one that flips the
   conclusion needs evidence or a disclosed range.

## When to use

- Sizing or rating anything: structure, equipment, energy, flow,
  throughput, storage, budget, schedule.
- Any deliverable where a reader will act on the numbers — build,
  buy, approve, submit, publish.
- Checking someone else's calculation package before relying on it.
- After a model, spreadsheet, or script produces results you did not
  derive by hand.
- When two sources disagree and you must decide which number to trust.

Pair it with **requirements-to-deliverables-traceability** (are the
right quantities being calculated at all?) and
**evidence-first-verification** (proving the delivered artifact does
what it claims). This skill covers the numbers inside the artifact.

## Inputs needed

- The calculation itself, with inputs, formulas, and intermediate
  values visible — not just final answers. If intermediates are
  hidden, extracting them is step zero.
- Source and provenance of every input: measured, specified,
  assumed, or taken from a reference, with the reference named.
- The acceptance criterion for each result: capacity, limit, budget,
  target, or tolerance it must satisfy.
- Any known benchmarks: published values, previous designs, physical
  limits, or rules of thumb for quantities of this kind.
- The precision the decision actually needs. A go/no-go call and a
  procurement specification need different rigour.

## Method

### 1. Freeze and inventory the calculation

Before checking anything, list what is being claimed:

- Every headline result, its value, its unit, and where it is used
  downstream.
- Every input, its value, unit, and provenance. Flag inputs that are
  assumed rather than sourced — they are sensitivity candidates.
- Every formula or model step, in order, so the chain can be walked.
- Save this inventory to a file (`calc-check.md` or similar). The
  verification is itself a deliverable; do not keep it in your head
  or only in chat.

If the calculation lives in a spreadsheet or script, export the
intermediate values. A black box that emits only finals cannot be
verified, only trusted.

### 2. Recompute by a second route

For each headline result, derive it again by a route that shares as
few steps, inputs, and tools with the first as possible:

- **Different method:** closed-form vs numerical integration;
  hand estimate vs simulation; component-by-component sum vs
  top-down scaling from a known total.
- **Different decomposition:** compute the total from the parts, then
  compute a part from the total and a known fraction, and compare.
- **Inverse check:** run the calculation backwards — from the answer,
  recover an input, and confirm it matches the input you started with.
- **Independent implementation:** a short script written from the
  formulas, not a copy of the spreadsheet; or a spreadsheet rebuilt
  from the script. Shared code shares bugs.
- **Limiting cases:** set an input to zero, to infinity, or to a
  symmetric special case where the answer is known exactly, and
  confirm the model reproduces it.

Agreement criteria, set before comparing: exact for arithmetic,
within a stated tolerance (e.g. 1–2%) for method differences, same
order of magnitude for rough estimates. When routes disagree, the
disagreement is the finding — find which step diverges by comparing
intermediates, do not average the two answers and move on.

### 3. Build the margin table

For every quantity that must satisfy a limit, tabulate demand against
capacity. Never report one side alone.

| Check | Demand | Capacity / limit | Margin | Verdict |
|---|---|---|---|---|
| Example: peak load vs rating | 82 kW | 120 kW | +46% | Pass |
| Example: cost vs budget | 9,400 | 10,000 | +6% | Marginal |

Rules for the table:

- Margin is `(capacity − demand) / demand × 100%` for capacity-style
  checks; state the convention once and use it consistently. For
  "must not exceed" limits, margin is `(limit − value) / limit`.
- Apply safety factors and derating **inside** the capacity figure,
  and say so — a margin computed against an underrated capacity is
  fiction.
- Classify each row: comfortable (margin well above uncertainty),
  marginal (margin comparable to input uncertainty), failing
  (negative). Marginal rows get sensitivity analysis first.
- Include the governing case, not the average case: peak, worst
  credible combination, end-of-life degraded state — whichever binds.

### 4. Sign, unit, and dimension audit

Walk the chain term by term:

- **Dimensions:** every term added or subtracted must share dimensions;
  every formula's output dimension must match the quantity claimed.
  Write units through the algebra, not just beside the result.
- **Unit conversions:** list each conversion explicitly with its
  factor (mm→m, kWh→MJ, per-hour→per-second). Conversion factors are
  the single most common silent error; a factor of 3.6 or 1000
  hiding in a chain invalidates everything downstream.
- **Signs and directions:** define the positive convention once
  (tension positive, inflow positive, cost positive) and check each
  term against it. Test with a case where the sign is obvious: a
  load that must increase deflection, a cost that must reduce margin.
- **Prefixes and scales:** k vs M, per-unit vs percent, fraction vs
  percentage points. A result of 0.46 vs 46% confusion is a 100× error
  wearing a plausible face.
- **Reference states:** gauge vs absolute, gross vs net, nominal vs
  actual, per-item vs total. Confirm both sides of every comparison
  use the same reference.

### 5. Order-of-magnitude benchmarks

Anchor each headline number to reality before trusting its digits:

- Compare against a known quantity of the same kind: a published
  value, a previous project, a physical limit (efficiency ≤ 100%,
  density of water, speed of sound), or a household-scale intuition.
- Estimate from first principles with round numbers: if the detailed
  model says 4,800 and the back-of-envelope says ~500, one of them is
  wrong by 10× and the envelope is usually the honest one.
- Check ratios that should be stable: cost per unit area, energy per
  unit mass, mass per unit volume. An outlier ratio points at the
  broken input.
- Sanity-bound extremes: no intermediate may exceed a physical limit,
  no efficiency above 1, no probability outside [0, 1], no negative
  mass, area, or count.

### 6. Sensitivity checks on key assumptions

For each assumed (unsourced) input, and each input with real
uncertainty:

- Vary it across its credible range — typically ±10%, ±25%, or the
  full plausible span — one at a time, and record the effect on the
  headline result and on the margin.
- Rank assumptions by leverage: change in conclusion per change in
  input. The top two or three are where evidence, measurement, or a
  disclosed range is required.
- Find the **break-even value**: how far must this assumption move
  before the verdict flips? "Demand exceeds capacity only if the
  load factor rises above 0.91; observed range is 0.55–0.70" is a
  robust conclusion. "Flips at 0.72" is a warning.
- Test combined adverse cases for marginal rows: worst-credible
  inputs together, not just one at a time, since errors correlate
  (same source, same season, same operator).
- Where sensitivity is high and evidence is unavailable, report a
  range, not a point value, and state what measurement would narrow it.

### 7. Rounding and reporting discipline

- Carry full precision through the chain; round **only** for display.
  Rounding intermediates compounds and can manufacture or erase margins.
- Report results to the precision the inputs justify: an input known
  to two significant figures cannot support a five-figure answer.
  Two to three significant figures is honest for most engineering
  estimates; more implies knowledge you do not have.
- Round in the conservative direction for safety-relevant figures:
  demand up, capacity down, cost up, margin down — and note that you did.
- Keep one consistent unit per quantity throughout the document;
  convert once, at the boundary, and label every number with its unit.
- State tolerances with results: "120 kW ± 15%" carries information
  "120.0 kW" only pretends to.

## Rules and formulas

| Check | Formula / rule | Pass condition |
|---|---|---|
| Capacity margin | `(capacity − demand) / demand × 100%` | Positive, and > input uncertainty |
| Limit margin | `(limit − value) / limit × 100%` | Positive under governing case |
| Route agreement | `|route A − route B| / route A` | Within pre-set tolerance |
| Break-even | Solve for input where margin = 0 | Outside credible input range |
| Sensitivity leverage | `Δresult / result` per `Δinput / input` | Ranked; top items evidenced |
| Significant figures | Result sig figs ≤ min input sig figs | No false precision |
| Dimension check | Units cancel to claimed unit | Exact, every term |

Working defaults: second-route tolerance 2% for same-method
recomputation, 10–20% for independent rough estimates; margin below
10% is marginal until sensitivity proves otherwise; any assumed
input with leverage above 1 (result moves faster than the input)
must be sourced or ranged.

## Failure modes

- **Same-route recheck:** re-reading or re-running the identical
  calculation and calling it verification. Shared inputs and shared
  formulas share the error. Fix: change method, decomposition, or tool.
- **Unit ghost:** a conversion applied twice, or not at all, producing
  a result off by 3.6×, 60×, or 1000× that still "looks like a number".
  Fix: units through the algebra, conversions listed.
- **Margin against the wrong capacity:** nameplate instead of derated,
  average instead of peak, new instead of end-of-life. Fix: governing
  case, derating inside capacity.
- **False precision:** five significant figures from guessed inputs,
  lending unearned authority. Fix: sig-fig rule, ranges where honest.
- **Sensitivity theatre:** varying inputs by ±1% and declaring
  robustness. Fix: credible ranges, break-even values, combined cases.
- **Averaging disagreement:** two routes differ by 30%, answer reported
  is the mean. Fix: find the diverging step; the gap is the finding.
- **Sign flip downstream:** correct magnitude, wrong direction, so a
  correction is applied backwards. Fix: sign convention + obvious-case test.
- **Verified inputs, wrong question:** arithmetic perfect, quantity
  irrelevant or criterion misread. Fix: traceability check on what
  was asked before verifying how it was computed.

## Verification checklist

- [ ] Headline results, inputs (with provenance), and formula chain
      inventoried in a file.
- [ ] Each headline result recomputed by a second route sharing
      minimal steps/inputs/tools; agreement within pre-set tolerance,
      or divergence explained step by step.
- [ ] Limiting/special cases reproduce known exact answers.
- [ ] Margin table built: demand vs capacity/limit, % margin,
      governing case, derating inside capacity, verdict per row.
- [ ] Dimension audit passed term by term; every conversion listed
      with its factor; sign convention stated and tested.
- [ ] Each headline number anchored to a benchmark or first-principles
      estimate; no physical limit violated by any intermediate.
- [ ] Sensitivity run on assumed/uncertain inputs over credible
      ranges; leverage ranked; break-even values found; combined
      adverse case tested for marginal rows.
- [ ] Rounding only at display, conservative direction where safety
      matters, sig figs justified by inputs, units on every number.
- [ ] Marginal or failing rows carry a range, a caveat, or a stated
      measurement that would resolve them — not a bare point value.

## Output format

```
Calculation checked: (what, where it lives)
Headline results: value + unit, route A vs route B, agreement %
Margin table: check | demand | capacity/limit | margin % | verdict
Unit/sign audit: conversions listed, convention, result
Benchmarks: quantity vs anchor, ratio, plausible? 
Sensitivity: top assumptions by leverage, break-even values,
  combined adverse case outcome
Rounding: sig figs reported, conservative rounding applied where
Verdict: solid / marginal (which rows) / failing (which rows)
Open items: unsourced inputs, measurements that would narrow ranges
```

Never report a number as verified on the strength of one route.
If the second route could not be built, say so in the verdict line —
an honest "single-route, unchecked" is worth more than implied rigour.
