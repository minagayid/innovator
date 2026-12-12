# Innovator Engineering Skills

A reusable engineering skill set for Innovator's invention/design agent: physical,
architectural, structural, civil, mechanical, and electrical know-how for turning an
invention idea into a checked, buildable engineering design — and for verifying that
the design actually satisfies its requirements, with margins stated as evidence.

All content is original, general engineering method (standard textbook formulas,
workflows, and verification discipline). Standards families (ASCE 7, ACI 318,
Eurocodes, IEC 60364, NEC/NFPA 70, ASHRAE, ASTM, CSI MasterFormat, …) are named
generically as references to consult for the governing edition and jurisdiction;
nothing here replaces a licensed engineer's judgement or the adopted code.

## How the agent should compose these skills

Start every invention/design task with **invention-to-engineering-design** — it is
the orchestrator: intake → requirements → concept selection → preliminary design →
detailed design → prototype/commissioning → verification/release, with a stage gate
and deliverables at each stage. It tells the agent which specialist skills to invoke
when. Two skills run at *every* stage, not just their own:

- **units-calculation-auditing** — every number carries units; every calculation is
  dimensionally checked and magnitude-benchmarked before it is used downstream.
- **evidence-first-verification** — every requirement becomes a compliance-matrix row
  (requirement, criterion, evidence, margin, verdict). A claim without evidence and
  a stated margin is UNVERIFIED, never PASS.
- **agent-anti-loop-execution** — every turn executes a tool or writes a file;
  a complete draft exists within the first ~15 tool calls, context is capped,
  and no-tool/repeat streaks trigger correction before budget burns.

Typical composition by design aspect:

| Design aspect | Skills to load |
|---|---|
| Structure & stability | structural-load-paths, diaphragm-shear |
| Ground & foundations | foundation-strategy, footing-settlement-bearing, shoring-excavation-support, fill-compaction-earthworks |
| Site & civil | site-sheet-revision-control, spillway-hydraulics, utility-capacity-responses |
| Power (building/invention) | lv-cable-sizing, mv-distribution-conveyance, electrical-specifications-div26, energization-backfeed-safety |
| Thermal & fluids | cooling-water-flushing, heat-rejection-lifecycle-cost, mep-routing-coordination |
| Energy generation | solar-pv-witness-testing, energization-backfeed-safety |
| Fire & life safety | fire-test-validation |
| Simulation | cfd-les-mesh-verification (plus fire-test-validation for fire models) |
| Quantities, cost, procurement | equipment-takeoff-schedules, engineers-estimate-checking |
| Mission-critical facilities | data-center-site-capacity (+ power, thermal, utility skills) |
| Review & approval cycles | eor-review-corrections, evidence-first-verification |

Worked pattern: "design a solar-powered cold-store building" → invention workflow
frames it; utility-capacity + solar + energization size the power; heat-rejection +
cooling-water + MEP size the cooling; structural + diaphragm + foundation skills
check the building; fire validation covers life safety; takeoff + estimate price it;
evidence-first verification closes every requirement with a margin before release.

## Skill index

### Orchestration & verification discipline
1. [invention-to-engineering-design](skills/invention-to-engineering-design/SKILL.md) — concept → requirements → calculations → drawings/specs → verification, stage gates, composition map.
2. [evidence-first-verification](skills/evidence-first-verification/SKILL.md) — compliance matrices with margins, verdict vocabulary, sampling and discrepancy checks.
3. [units-calculation-auditing](skills/units-calculation-auditing/SKILL.md) — dimensional analysis, conversion traps, magnitude benchmarks, calculation audits.
4. [eor-review-corrections](skills/eor-review-corrections/SKILL.md) — engineer-of-record review cycles, comment disposition, resubmittal closure.
5. [agent-anti-loop-execution](skills/agent-anti-loop-execution/SKILL.md) — context discipline, draft-early rule, programmatic loop detection (no-tool/repeat streaks), correct→escalate→stop ladder with best-so-far disclosure.

### Structural & geotechnical
6. [structural-load-paths](skills/structural-load-paths/SKILL.md) — gravity/lateral load paths, frame checks, drift, stability, concept sizing.
7. [diaphragm-shear](skills/diaphragm-shear/SKILL.md) — wind/seismic diaphragm shear, chords, collectors, torsion, deflection.
8. [footing-settlement-bearing](skills/footing-settlement-bearing/SKILL.md) — bearing capacity, contact pressure, immediate + consolidation settlement.
9. [foundation-strategy](skills/foundation-strategy/SKILL.md) — pads vs raft vs ground improvement vs piles; screening, cost/carbon, fallback triggers.
10. [shoring-excavation-support](skills/shoring-excavation-support/SKILL.md) — earth/water pressure, embedment, basal heave, struts/anchors, monitoring.
11. [fill-compaction-earthworks](skills/fill-compaction-earthworks/SKILL.md) — Proctor, moisture windows, field density, acceptance statistics.

### Site, civil & hydraulics
12. [spillway-hydraulics](skills/spillway-hydraulics/SKILL.md) — crest rating, chute cavitation, stilling basins, freeboard.
13. [site-sheet-revision-control](skills/site-sheet-revision-control/SKILL.md) — landscape/site drawing revisions, schedule reconciliation, levels checks.
14. [utility-capacity-responses](skills/utility-capacity-responses/SKILL.md) — pre-application capacity / will-serve responses, headroom, upgrade allocation.

### Electrical & energy
15. [lv-cable-sizing](skills/lv-cable-sizing/SKILL.md) — ampacity derating, voltage drop, fault withstand, disconnection.
16. [mv-distribution-conveyance](skills/mv-distribution-conveyance/SKILL.md) — MV topology, transformers, load flow, fault levels, protection grading.
17. [electrical-specifications-div26](skills/electrical-specifications-div26/SKILL.md) — Division 26 style specification writing/review, ratings cross-checks.
18. [energization-backfeed-safety](skills/energization-backfeed-safety/SKILL.md) — permission-to-operate, anti-islanding/backfeed safety memos.
19. [solar-pv-witness-testing](skills/solar-pv-witness-testing/SKILL.md) — PV commissioning witness tests, IV-curve/STC correction, PR with uncertainty.

### Mechanical, thermal & facilities
20. [mep-routing-coordination](skills/mep-routing-coordination/SKILL.md) — void/riser budgets, falls, pressure drops, clash resolution, access.
21. [cooling-water-flushing](skills/cooling-water-flushing/SKILL.md) — flush velocities, turnovers, chemical cleaning, water-quality acceptance.
22. [heat-rejection-lifecycle-cost](skills/heat-rejection-lifecycle-cost/SKILL.md) — tower/dry/adiabatic selection, binned energy, water use, LCC/payback.
23. [data-center-site-capacity](skills/data-center-site-capacity/SKILL.md) — power/cooling chains, firm capacity, PUE/WUE, autonomy, SPOF.
24. [equipment-takeoff-schedules](skills/equipment-takeoff-schedules/SKILL.md) — tag-based takeoff, schedule fields, reconciliation, density checks.

### Fire, simulation & cost
25. [fire-test-validation](skills/fire-test-validation/SKILL.md) — design fires, HRR measurement, grid convergence, ASET/RSET margins.
26. [cfd-les-mesh-verification](skills/cfd-les-mesh-verification/SKILL.md) — y+, CFL, GCI mesh studies, LES resolution criteria, V&V.
27. [engineers-estimate-checking](skills/engineers-estimate-checking/SKILL.md) — quantity re-measurement, unit-price benchmarking, contingency/escalation.

### Agent execution — finishing better, faster, cheaper (batch 2)
28. [context-budget-management](skills/context-budget-management/SKILL.md) — tool-result clipping, history trimming, notes-file offloading, summarization triggers, cached-prefix stability.
29. [tool-use-discipline](skills/tool-use-discipline/SKILL.md) — act every turn, batch independent calls, no identical repeats, tool-error recovery, verify after writes.
30. [early-draft-iteration](skills/early-draft-iteration/SKILL.md) — complete draft within ~15 tool calls, incremental passes, best-so-far checkpointing, assumption-and-continue.
31. [cost-aware-model-execution](skills/cost-aware-model-execution/SKILL.md) — token accounting per phase, cached-token economics, budget guards with safety buffer, cheap-model routing.
32. [long-run-supervision](skills/long-run-supervision/SKILL.md) — stall signatures, artifact backup off-host after each unit, preemption-proofing, intervention ladders.
33. [artifact-packaging-verification](skills/artifact-packaging-verification/SKILL.md) — deliverable inventories, stub detection, open-and-verify, bundle limits, checksum verification.
34. [eval-harness-engineering](skills/eval-harness-engineering/SKILL.md) — planner/worker/verifier loops, bounded repair budgets, output/claim gates, provenance disclosure.
35. [failure-analysis-ablation](skills/failure-analysis-ablation/SKILL.md) — paired comparisons, confound disclosure, keep-best rules, honest composite reporting.
36. [calculation-verification-workflow](skills/calculation-verification-workflow/SKILL.md) — independent recomputation, margin tables, sign/unit checks, sensitivity checks.
37. [requirements-to-deliverables-traceability](skills/requirements-to-deliverables-traceability/SKILL.md) — requirement→output mapping, compliance matrices, gap closure.
38. [data-file-forensics](skills/data-file-forensics/SKILL.md) — headers/sampling/schema inference on large inputs without context explosion.
39. [submission-rubric-optimization](skills/submission-rubric-optimization/SKILL.md) — section budgets vs rubric points, figures as evidence, headline-first, word-count discipline.

Total: **39 skills** (27 engineering/design + 12 agent-execution).

## Conventions used in every skill

Each `SKILL.md` has YAML frontmatter (`name`, `description`) and the same anatomy:
Purpose · When to use · Inputs needed · Method (numbered steps) · Key formulas &
checks (units stated, every symbol defined) · Common failure modes · Verification
checklist · Output format. An agent loading a skill should follow its Method in
order, run its Verification checklist before claiming completion, and emit the
Output format so results compose across skills.
