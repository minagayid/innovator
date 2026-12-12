---
name: evidence-first-verification
description: Use when checking any engineering design, invention claim, calculation, drawing, or specification against requirements, standards, or source data, and a traceable compliance matrix with pass/fail evidence is needed before approval.
---

# Evidence-First Engineering Verification & Compliance Matrices

## Purpose

Prevent a plausible-looking design from being accepted on assertion alone.
Every requirement gets an explicit verdict backed by a located piece of
evidence: a calculation line, a drawing dimension, a test result, a
manufacturer datum, or a clause in an applicable standard.

The output is not an opinion. It is an auditable chain:

`requirement -> source -> evidence -> check performed -> verdict -> action`

Use this skill as the outer loop around any discipline skill (structural,
geotechnical, electrical, thermal, mechanical). Those skills say *how* to
calculate; this skill says *how to prove the calculation answers the
question that was actually asked*.

Core principles:

1. No evidence, no pass. "Probably fine" is recorded as `UNVERIFIED`.
2. Evidence must be locatable by a third party in under two minutes.
3. A check that cannot fail is not a check. State the failure threshold
   before looking at the result.
4. Separate facts, assumptions, and judgements; never blend them in one cell.
5. Record what was *not* checked with the same care as what was.

## When to use

- Reviewing an invention concept before prototyping or patent drafting.
- Checking a calculation package, drawing set, or vendor submittal.
- Auditing a design produced by another person, a supplier, or an AI model.
- Preparing a compliance statement for a client, regulator, or funder.
- Deciding whether a design change invalidates earlier verification.
- Closing out a project: proving each brief item was delivered.
- Any time the words "complies", "safe", "adequate", or "meets code"
  are about to be written without a citation next to them.

Do not use it as a substitute for the underlying engineering. A perfect
matrix over a wrong calculation is still wrong; pair it with independent
recalculation of the governing numbers.

## Inputs needed

Collect these before starting; log missing items as findings, not excuses.

### Requirement sources

- Client brief, performance specification, or invention disclosure.
- Applicable codes and standards with edition/year, for example:
  - ASCE/SEI 7 (loads), ACI 318 (concrete), AISC 360 (steel).
  - Eurocode family: EN 1990 (basis), EN 1991 (actions),
    EN 1992 (concrete), EN 1993 (steel), EN 1997 (geotechnical).
  - Local building code and any project-specific amendments.
  - Product standards for proprietary components (test methods,
    rating conditions, safety factors embedded in published values).
- Contract hierarchy: which document wins if brief and code disagree.
- Acceptance criteria that are numeric wherever possible
  (deflection limit, factor of safety, temperature rise, leakage rate).

### Evidence sources

- Calculations with inputs, formulas, and units visible (not results only).
- Drawings at a stated revision; model files with version/date.
- Test reports: lab, date, specimen identity, test standard, raw results.
- Manufacturer datasheets: exact model, rating conditions, derating curves.
- Site data: survey, boreholes, measurements, photographs with scale.
- Prior verified work being relied on, with its own evidence chain intact.

### Context

- Consequence class / occupancy / risk category of the structure or device.
- Design life (commonly 25, 50, or 100 years) and maintenance assumptions.
- What decision this verification feeds: proceed, redesign, test, or reject.
- Reviewer independence: who designed it, who is checking it.

If an input is missing, write `MISSING: <item> - blocks requirements
R-04, R-07` in the matrix rather than silently assuming a value.

## Method

1. **Freeze the baseline.** Record document titles, revisions, dates,
   file names, and model versions being verified. Any later change
   creates a new baseline; verdicts do not carry over automatically.

2. **Extract requirements atomically.** One obligation per row.
   Split "the frame shall resist wind and limit drift to H/400" into
   two rows. Give each a stable ID (`R-01`, `R-02`, ...). Quote or
   closely paraphrase the source and cite its location
   (document, section, page/clause).

3. **Classify each requirement.**
   - Type: safety / serviceability / durability / functional /
     regulatory / commercial.
   - Verification method: calculation, test, inspection, analysis of
     similar proven design, or demonstration.
   - Criticality: `A` = failure could injure people or collapse the
     system; `B` = major cost/function loss; `C` = minor/reversible.

4. **State the acceptance criterion before checking.** Write the numeric
   threshold and its source, e.g. "utilisation <= 1.00 under factored
   combinations per EN 1990" or "settlement <= 25 mm total,
   differential <= 1/500". If the source gives no number, derive one
   and label it `DERIVED - needs client agreement`.

5. **Locate the evidence.** For each row, point to the exact artefact:
   calculation section and line, drawing number and detail, test report
   table, datasheet page. "See calculations" is not a location.
   Record the evidence value with units and conditions
   (e.g. rated at 40 C ambient, not the 55 C project ambient).

6. **Check applicability of the evidence.** Confirm the evidence matches
   the as-designed condition:
   - Same geometry, material grade, and boundary conditions?
   - Same load combination, duration, and environment?
   - Test specimen representative of production units?
   - Datasheet rating conditions equal to or harsher than project use?
   Mismatched evidence is `INVALID`, however good the number looks.

7. **Independently recalculate governing items.** For every criticality-A
   row and at least a 10-20% sample of B rows, recompute from inputs
   using a different route (hand calc vs software, equilibrium check,
   order-of-magnitude estimate). Record both values and the difference.

8. **Assign a verdict per row** using only this vocabulary:
   - `PASS` - evidence meets criterion, applicability confirmed.
   - `FAIL` - evidence shows criterion not met.
   - `MARGINAL` - passes but within 5% of the limit, or sensitive to
     a plausible input change; state the sensitivity.
   - `UNVERIFIED` - no evidence, or evidence not locatable.
   - `INVALID` - evidence exists but does not apply to this design.
   - `N/A` - requirement genuinely does not apply; justify in one line.
   - `CONFLICT` - two sources impose incompatible criteria; escalate.

9. **Hunt for missing requirements.** Check the negative space:
   - Load cases / failure modes nobody listed (uplift, reversal,
     construction stage, accidental, fatigue, thermal, seismic).
   - Interfaces between disciplines (who owns the connection?).
   - Durability, inspection access, replacement, end-of-life.
   - Requirements implied by the chosen standard but absent from brief.
   Add discovered items as new rows marked `ADDED BY REVIEWER`.

10. **Test assumption sensitivity.** List every assumption that a PASS
    depends on. For each, ask: if this is wrong by a realistic amount
    (soil stiffness halved, load +20%, material at lower-bound strength),
    does the verdict flip? Flip-prone rows become `MARGINAL` with the
    controlling assumption named.

11. **Raise actions, not comments.** Every non-PASS row gets an action:
    owner, what artefact will close it, and what verdict change it could
    produce. "Designer to review" is not an action; "Provide bolt group
    calc for connection C3 under load case LC7" is.

12. **Summarise honestly.** Report counts by verdict and criticality.
    Lead with A-critical FAIL/UNVERIFIED items. State the overall
    recommendation in one sentence tied to those counts, e.g.
    "Not ready to build: 2 A-critical rows unverified (R-03, R-11)."

13. **Version and retain.** Save the matrix with the baseline identifiers
    from step 1. On re-verification, diff against the previous matrix:
    which rows changed verdict, and what evidence changed.

## Key formulas & checks

This skill is mostly logic, but a few quantitative checks recur.

### Utilisation ratio

```
U = E_d / R_d
```

- `U` = utilisation ratio (dimensionless); require `U <= 1.00`.
- `E_d` = design effect of actions (kN, kN*m, MPa, mm as applicable).
- `R_d` = design resistance in the same unit as `E_d`.
- Flag `0.95 < U <= 1.00` as MARGINAL; flag `U < 0.50` on a primary
  element as possibly over-designed or wrongly loaded - investigate both.

### Margin of safety (where a factor format is not used)

```
MS = (R_allowable / E_service) - 1
```

- `MS` = margin of safety (dimensionless); require `MS >= 0`.
- `R_allowable` = allowable resistance under service conditions.
- `E_service` = unfactored service-level demand, same unit.
- Never mix factored demand with allowable resistance in one ratio.

### Independent-check discrepancy

```
D = |V_check - V_original| / max(|V_original|, epsilon) * 100%
```

- `D` = percentage discrepancy between independent and original value.
- `V_check`, `V_original` = the two values, same unit.
- `epsilon` = small floor to avoid division by near-zero (state it).
- Investigate `D > 2%` for arithmetic, `D > 5%` for model differences;
  any sign difference is an automatic FAIL until explained.

### Equilibrium / closure checks

```
Sum(F_x) = 0,  Sum(F_y) = 0,  Sum(M) = 0   (within rounding, < 0.5%)
Inputs mass/energy = outputs + stored + losses
Reactions sum = applied loads (per load case)
```

- `F_x`, `F_y` = force components (kN); `M` = moment (kN*m).
- A model that does not close equilibrium cannot produce a PASS row.

### Unit consistency check

Convert every evidence value to SI base/derived units before comparing:

- Force: 1 kip = 4.448 kN; 1 tonne-force = 9.807 kN.
- Pressure/stress: 1 psi = 6.895 kPa; 1 ksi = 6.895 MPa;
  1 kg/cm2 = 98.07 kPa.
- Moment: 1 kip*ft = 1.356 kN*m.
- Length: 1 in = 25.4 mm; 1 ft = 0.3048 m.
- Temperature difference: 1 degF interval = 5/9 degC interval.

Record the original value, the converted value, and the factor used.
Unit errors are the single most common cause of false PASS verdicts.

### Sampling rule for recalculation

- Criticality A: recalculate 100% of governing values.
- Criticality B: recalculate at least 20%, minimum 3 rows.
- Criticality C: recalculate at least 10%, minimum 1 row.
- If any sampled row fails, expand sampling to 100% of that family.

## Common failure modes

- **Assertion drift:** "designed to code" with no clause, edition, or calc.
- **Evidence by proximity:** a calc for a similar-but-different element
  cited as if it were this element.
- **Rating-condition mismatch:** datasheet value at 25 C / sea level /
  still air applied at 50 C / altitude / enclosed cabinet without derating.
- **Factored/unfactored mixing:** LRFD demand vs ASD capacity, or
  characteristic resistance compared with design load (double safety or none).
- **Software trust:** model output accepted with no equilibrium check,
  no mesh/step sensitivity, and default settings nobody inspected.
- **Cherry-picked load case:** gravity checked, uplift/reversal/construction
  stage omitted because they were not in the brief.
- **Stale baseline:** drawings revised after calcs; matrix still cites
  the old revision and passes a design that no longer exists.
- **Threshold shopping:** acceptance criterion chosen after seeing the
  result so the result passes.
- **Assumption burial:** soil, friction, fixity, or material assumptions
  inside a calc but never listed where a reviewer can challenge them.
- **Interface orphan:** each discipline verifies its own piece; nobody
  verifies the connection, support, or handover between them.
- **Test specimen gap:** prototype hand-built and tested; production
  version differs in material, tolerance, or supplier.
- **Rounding to pass:** 1.004 reported as 1.00; keep 3 significant
  figures minimum on utilisation near the limit.

## Verification checklist

- [ ] Baseline documents frozen with revisions/dates recorded
- [ ] Every requirement atomic, ID'd, and cited to its source location
- [ ] Acceptance criterion written before the result was examined
- [ ] Each PASS cites locatable evidence (section/detail/table/page)
- [ ] Evidence applicability checked (geometry, conditions, specimen)
- [ ] Factored vs unfactored formats consistent within each ratio
- [ ] All units converted and conversion factors recorded
- [ ] Equilibrium/closure checks pass for every model relied on
- [ ] Criticality-A values independently recalculated (100%)
- [ ] B/C sampling done; failures triggered expanded sampling
- [ ] Missing-requirement hunt done (load cases, interfaces, durability)
- [ ] Assumptions listed; sensitivity flips marked MARGINAL
- [ ] Every non-PASS row has owner + closing artefact + due condition
- [ ] CONFLICT rows escalated, not silently resolved by the reviewer
- [ ] Summary leads with A-critical failures; counts by verdict given
- [ ] Matrix versioned and diffable against the previous issue

## Output format

Produce, in this order:

1. **Header block:** project/invention name, baseline documents with
   revisions, standards with editions, reviewer, date, decision fed.
2. **Executive verdict:** 2-4 sentences; overall recommendation plus
   counts `PASS / MARGINAL / FAIL / UNVERIFIED / INVALID / CONFLICT`
   split by criticality A/B/C.
3. **Compliance matrix** (table, one row per requirement):

   | ID | Requirement (source) | Criterion | Evidence (location + value + units) | Check performed | Verdict | Action / owner |
   |----|----------------------|-----------|-------------------------------------|-----------------|---------|----------------|

4. **Independent recalculation log:** item, original value, check value,
   discrepancy %, explanation of any difference > 2%.
5. **Assumptions register:** assumption, where used, rows affected,
   sensitivity verdict if wrong.
6. **Missing inputs & conflicts:** each with the rows it blocks.
7. **Action list:** numbered, owned, each naming the artefact that
   closes it and the re-verification needed afterwards.

Keep verdict vocabulary exactly as defined above. Never write "complies"
in prose for a row whose matrix verdict is not PASS.
