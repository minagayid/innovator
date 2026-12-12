---
name: invention-to-engineering-design
description: Use when taking an invention, product idea, or building concept from initial concept through requirements, calculations, drawings/specs, prototyping, and verification in Innovator, composing the specialist engineering skills at each stage with stage gates.
---

# Invention-to-Engineering-Design Workflow

## Purpose

Turn an idea into a buildable, verifiable engineering design without skipping the
steps where projects actually fail: undefined requirements, uncalculated loads,
unbuildable geometry, unpriced scope, and unverified claims. This skill is the
orchestrator for Innovator's engineering skill set. It defines stages, stage
gates (evidence required to proceed), deliverables per stage, and which specialist
skills to invoke when — structural, foundations/geotechnical, MEP, electrical,
fire/life-safety, hydraulics, cost estimating, CFD/simulation, energization
safety, utility capacity, and calculation auditing.

Core principle: **evidence before advancement.** Each gate requires artifacts
(calculations, drawings, test results), not opinions. A claim without a
calculation or test behind it is labeled as such, never presented as verified.

## When to use

- New invention/product concept entering Innovator for design development.
- Building/system concept needing integrated multi-discipline design.
- Rescuing a project that jumped to CAD/prototype with no requirements or calcs.
- Planning work: what to do first, what can parallelize, what blocks what.
- Gate reviews: is this ready for prototype, fabrication, construction, or launch?

## Inputs needed

1. Concept description: what it does, for whom, operating environment, novelty claim.
2. Constraints: budget, schedule, size/mass/power limits, materials/manufacturing
   access, regulatory pathway, site (if building/fixed installation).
3. Prior art / competitor / benchmark products with performance data.
4. Applicable codes/standards family (building, electrical, fire, pressure,
   machinery, medical, etc.) and jurisdiction — identify early; they shape design.
5. Team/tools: who can calculate, draw, fabricate, test; simulation capability.
6. Risk tolerance and failure consequences: inconvenience vs. injury vs. catastrophe
   drives verification rigor (see classification in Stage 0).

If the concept cannot be stated as a measurable function ("move X kg, Y m, in
Z s, using ≤W W"), Stage 1 exists to fix that before any design work.

## Method

### Stage 0 — Intake, classification, and kill criteria

1. Record concept, inventor, date, IP status (disclosure, prior-art search need).
   Do not publish details that could harm patentability before advice is taken.
2. Classify consequence of failure: (A) life-safety / regulated, (B) property/
   financial, (C) convenience/performance. Class A requires licensed professionals
   where law demands, formal hazard analysis, and independent verification.
3. Set kill criteria and budget/schedule envelope up front: performance floor,
   cost ceiling, date. Projects without kill criteria never die, they drift.
4. Identify governing code/standard families and approval path (permit, listing,
   utility interconnection, clinical/regulatory). Long-lead approvals start now.

**Gate 0:** concept statement, classification, constraints, kill criteria,
code-path memo. Decision: proceed / redirect / stop.

### Stage 1 — Requirements engineering

5. Write functional requirements as measurable statements with units and tolerances:
   performance, capacity, efficiency, size/mass, environment (temperature,
   humidity, IP rating, seismic/wind), life/reliability, maintainability, cost.
6. Derive design loads/conditions from requirements: structural loads, thermal
   loads, flows/pressures, electrical demand profile, duty cycle, worst cases.
7. Write non-functional requirements: safety, codes, labeling, user interface,
   accessibility, sustainability, disposal.
8. Build a requirements traceability matrix (RTM): each requirement → design
   feature → calculation → test. Every requirement must be verifiable by
   analysis, inspection, demonstration, or test — state which.
9. Benchmark: quantify how incumbents perform; set target vs. threshold values.

**Gate 1:** approved requirements spec + RTM skeleton + benchmark table.
No concept selection before requirements exist; otherwise selection is taste.

### Stage 2 — Concept generation and selection

10. Generate ≥3 genuinely distinct concepts (different physics/architecture, not
    color variants). Sketch each: working principle, key components, interfaces.
11. First-order sizing for each concept using hand calculations (see formulas):
    energy/power balance, structural order-of-magnitude, thermal, flow, mass/cost
    roll-up. Apply units-calculation-auditing to every sizing calc.
12. Feasibility screens: physics (conservation laws, efficiency limits), materials,
    manufacturing, codes, cost ceiling, schedule. Eliminate with reasons recorded.
13. Trade study: weighted criteria from Stage 1 requirements, scored with evidence
    or explicitly marked estimates. Sensitivity: does ranking flip if weights move?
14. Hazard pre-analysis per concept (HAZID): energy sources, failure modes,
    safeguards needed. A concept needing heroic safeguards loses to an inherently
    safer one.

**Gate 2:** selected concept + trade-study record + first-order sizing calcs +
hazard pre-analysis. Decision includes fallback concept if key risk materializes.

### Stage 3 — Preliminary design (system architecture)

15. Define system architecture: subsystems, interfaces (mechanical, electrical,
    fluid, data, human), interface control definitions with units/tolerances.
16. Allocate requirements to subsystems (mass/power/cost budgets with margins:
    carry explicit margin, e.g., 10–20% mass/power at this stage, drawn down
    only by decision).
17. Invoke specialist skills as the design dictates — typical composition:
    - **Structural:** load paths, member sizing, stability, fatigue, connections.
    - **Foundations/geotechnical** (fixed installations): bearing, settlement,
      uplift, groundwater; commission site investigation early — it is on the
      critical path and cannot be rushed.
    - **MEP/HVAC/plumbing:** thermal loads, ventilation, water/drainage sizing.
    - **Electrical:** load calc, service sizing, distribution, protection,
      grounding; **utility-capacity-responses** if new/increased service or
      export is needed — start utility pre-application now, lead times are long.
    - **Fire/life safety:** egress, detection, suppression, fire resistance,
      hazardous materials — shapes layout; never an afterthought.
    - **Hydraulics:** pumps, piping, drainage, flood, water hammer as applicable.
    - **CFD/LES** (cfd-les-mesh-verification) only where hand methods cannot
      answer the QoI; define QoI and verification plan before meshing.
18. Preliminary drawings: general arrangement, sections, single-line diagrams,
    P&IDs/flow diagrams as applicable — dimensioned, with design criteria notes.
19. Preliminary cost estimate (engineers-estimate-checking): quantities from
    preliminary design, benchmarked unit prices, contingency fit for stage
    (15–25% typical), accuracy class stated honestly.
20. Risk register: technical, cost, schedule, regulatory risks with owners and
    mitigation tests/analyses scheduled into Stage 4.

**Gate 3:** architecture + interface definitions + preliminary drawings +
preliminary calcs per discipline + preliminary estimate within budget envelope
(or scope/budget renegotiated explicitly). Utility capacity path confirmed in
writing if applicable.

### Stage 4 — Detailed design and analysis

21. Detailed calculations per discipline, each following its specialist skill and
    audited per units-calculation-auditing: inputs with sources, equations in
    symbols, substitution with units, result, sanity check, code clause reference.
22. Detailed drawings/specs: fabrication/construction-ready, tolerances, materials,
    finishes, weld/bolt details, schedules (equipment, doors, fixtures, loads).
    Cross-discipline coordination review: clashes, access for maintenance,
    constructability, sequencing.
23. Simulation where justified (CFD, FEA, energy model, hydraulic transient):
    verification (mesh/time independence, GCI) + validation plan; results reported
    with uncertainty, never as bare numbers.
24. Safety engineering: FMEA/HAZOP proportionate to class; protective functions;
    for any alternate energy source, energization-backfeed-safety memo drafted
    (isolation, anti-backfeed, PTO path) before procurement, not before switch-on.
25. Updated estimate at detailed-design quantities; value-engineering pass against
    requirements (cut cost only where requirement margin allows, recorded in RTM).
26. Procurement plan: long-lead items, vendor data requirements, factory tests,
    spares. Freeze design baseline under change control at gate.

**Gate 4:** issued-for-prototype/construction package: calcs, drawings, specs,
updated estimate, safety analysis, procurement plan. Independent check of
critical calcs (checker ≠ author) for Class A/B items.

### Stage 5 — Prototype / construction and commissioning

27. Build to the frozen baseline; log every deviation as a change request with
    impact on requirements, calcs, cost. Field changes without calc updates are
    how verified designs become unverified artifacts.
28. Inspection and test during build: materials certs, torque/weld inspection,
    pressure tests, insulation/continuity, dimensional checks — records filed
    against RTM items.
29. Commissioning: functional tests per subsystem, then integrated; energization
    only under the approved procedure/PTO (energization-backfeed-safety);
    utility witness tests where required.
30. As-built documentation: redline drawings, final settings, O&M information,
    labeling/directories, training.

**Gate 5:** as-built package + commissioning records + punch list with owners/dates.

### Stage 6 — Verification, validation, and release

31. Execute verification plan from RTM: test/analysis/inspection/demonstration
    for every requirement, at worst-case conditions where feasible, with calibrated
    instruments and recorded uncertainty.
32. Compare measured vs. predicted (calcs, CFD, estimate): explain discrepancies
    > agreed tolerance; update models/calcs so the next design starts smarter.
33. Reliability/endurance evidence proportionate to claimed life; failure modes
    observed fed back into FMEA and maintenance plan.
34. Release decision: meets requirements / meets with concessions (documented,
    risk-accepted by owner) / does not meet. Marketing claims checked against
    verified performance only.
35. Handover: O&M manual, spares, warranty, periodic-test schedule, change-control
    process for future modifications (any change reopens affected RTM items).

**Gate 6:** verification report closing the RTM + release certificate/decision.

### Composing the specialist skills (quick map)

| Design question | Skill to invoke | Stage |
|---|---|---|
| Is the calc dimensionally/magnitude sane? | units-calculation-auditing | 2–6, always |
| What will it cost? Is the estimate honest? | engineers-estimate-checking | 3, 4, 6 |
| Can the utility serve it? Upgrades/lead time? | utility-capacity-responses | 1–3 |
| Can it backfeed / energize safely? PTO? | energization-backfeed-safety | 4–5 |
| Flow/thermal field beyond hand methods? | cfd-les-mesh-verification | 3–4 |
| Structure/foundation/MEP/electrical/fire/hydraulics sizing | respective discipline skills | 3–4 |

Rule: the orchestrator (this skill) owns requirements, interfaces, gates, and
integration; specialist skills own discipline calculations. Integration failures
(interface mismatches, double-counted loads, orphaned requirements) are the
orchestrator's fault — check interfaces at every gate.

## Key formulas & checks

Symbols defined per use; all calculations audited for units (see
units-calculation-auditing). First-order sizing set for Stage 2–3:

- Energy/power balance: `P_out = η·P_in`; `E = P·t`. Efficiency η ≤ 1 always;
  claim > Carnot/thermodynamic limit = stop. Carnot: `η_max = 1 − T_c/T_h` [K].
- Structural: stress `σ = F/A`; bending `σ = M·y/I = M/S`; deflection scales
  `δ ∝ F·L³/(E·I)` (cantilever δ=FL³/3EI). Buckling `P_cr = π²EI/(KL)²`.
  Load combinations and resistance factors per governing code family
  (e.g., ASCE 7 / Eurocode) — never invent factors.
- Foundations: bearing pressure `q = P/A` vs. allowable from geotechnical report;
  settlement and uplift checked separately; factor of safety per code/report.
- Thermal: conduction `Q = k·A·ΔT/t`; convection `Q = h·A·ΔT`; radiation
  `Q = εσA(T₁⁴−T₂⁴)` (K only). HVAC load ≈ envelope + ventilation
  (`Q_vent = ρ·c_p·V̇·ΔT`) + internal gains + solar.
- Fluids/hydraulics: continuity `Q = A·V`; Bernoulli/head
  `H = p/(ρg) + V²/(2g) + z`; pipe friction Darcy-Weisbach
  `h_f = f·(L/D)·V²/(2g)`; pump power `P = ρgQH/η`.
- Electrical: `P = V·I·PF` (1-ph), `P = √3·V_LL·I·PF` (3-ph); demand load with
  demand factors; voltage drop, fault current, and protection per discipline skill.
- Fire/life safety: occupant load, egress width per occupant, travel distance,
  fire-resistance ratings — per governing fire/building code; no generic numbers
  substitute for the adopted code edition.
- Cost: `Total = Σ Q_i·UP_i` + markups + contingency + escalation (see
  engineers-estimate-checking); report accuracy class by stage.
- Margins: mass/power/cost margin % = (budget − predicted)/budget ×100;
  negative margin at Gate 3 = redesign or renegotiate, not hope.
- Reliability (simple series): `R_system = Π R_i`; MTBF/MTTR availability
  `A = MTBF/(MTBF+MTTR)`. Use only with defensible component data.

Gate evidence standard: each gate deliverable lists author, checker, date,
revision, inputs/sources, and open items. "TBD" on a safety-critical item blocks
the gate; "TBD" elsewhere needs an owner and due stage.

## Common failure modes

- CAD/prototype before requirements; design optimizes the wrong function.
- Single concept, no trade study; sunk cost defends a weak architecture.
- Interfaces undefined: subsystems each "work" but don't connect (units,
  voltage, pressure, bolt pattern, data protocol mismatches).
- Specialist engaged too late: fire egress, utility capacity, geotechnical, or
  interconnection discovered after layout/procurement frozen.
- Simulation as decoration: no QoI, no mesh study, colorful false confidence.
- Estimate as plug to budget; contingency consumed by known scope.
- Verification by demonstration at nominal conditions only; worst case untested.
- Changes during build without calc/RTM updates; as-built ≠ verified design.
- Claims (efficiency, capacity, safety) published beyond verified evidence.
- No kill criteria: failing project consumes budget that a pivot would save.

## Verification checklist

- [ ] Stage 0: classification, kill criteria, code/approval path recorded
- [ ] Stage 1: measurable requirements + RTM with verification method each
- [ ] Stage 2: ≥3 concepts, sizing calcs audited, trade study with sensitivity
- [ ] Stage 3: architecture, interfaces, budgets with margins, prelim drawings
- [ ] Utility capacity / geotechnical / fire strategy started early (long lead)
- [ ] Stage 4: discipline calcs independently checked; drawings coordinated
- [ ] Simulation verified (GCI/y+/CFL as applicable) and validation planned
- [ ] Safety analysis + energization/PTO memo before procurement/energization
- [ ] Estimate updated per stage with contingency/accuracy class honest
- [ ] Stage 5: build deviations change-controlled; commissioning records filed
- [ ] Stage 6: every RTM item closed by evidence; measured vs. predicted explained
- [ ] Release claims match verified performance; O&M + periodic tests handed over

## Output format

Per gate, produce a gate package; overall, maintain a living design file:

1. Design basis memorandum: requirements, criteria, codes, assumptions (rev-controlled).
2. RTM (living table): requirement → design → calc → verification → status.
3. Calculation index: each calc with author/checker/date/revision/status.
4. Drawing/spec register with revisions; interface control definitions.
5. Estimate summary per stage with basis and accuracy class.
6. Risk register + hazard/FMEA record; energization and utility correspondence.
7. Gate review minutes: evidence presented, decision, conditions, open actions.
8. Verification report (Stage 6) closing every requirement with evidence links.
9. As-built + O&M package at handover.

In Innovator responses, always state current stage, gate status, evidence in
hand, evidence missing, and next action with owner — never present a Stage 2
concept with Stage 6 confidence.

## References to consult

Systems engineering: INCOSE Systems Engineering Handbook; NASA Systems
Engineering Handbook (stage gates, margins, verification). Design codes by
discipline/jurisdiction: IBC/ASCE 7, Eurocodes, NEC/NFPA 70 + NFPA 101,
ASME BPVC / machinery standards as applicable. Cost: AACE practices.
Consult current adopted editions; local law and AHJ requirements govern.
