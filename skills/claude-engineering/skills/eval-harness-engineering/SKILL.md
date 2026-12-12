---
name: eval-harness-engineering
description: Use when designing or fixing the harness around an LLM agent that must produce graded deliverables; covers planner/worker/verifier loops, bounded repair budgets, output-contract gates, claim gates, watchdog and token caps as loss-limiters, provenance disclosure across harness versions, and kit/self-checks before launch.
---

# Eval Harness Engineering

## Purpose

The model is rarely the whole system. Around it sits a harness: the
prompts, tool surface, loop structure, budgets, gates, and logging
that turn model calls into deliverables. Most observed agent
failures — reasoning loops with no tool execution, stub files
claimed as done, repairs that make things worse, results nobody can
attribute to a configuration — are harness failures wearing a model
costume. This skill is how to design that surrounding system so
that progress is forced, completion is proven, failure is bounded
and disclosed, and every result can be traced to the exact harness
version that produced it.

Core principles:

1. **The harness, not the prompt alone, guarantees behaviour.**
   Anything that must happen (draft early, verify before claiming,
   stop when looping) is enforced mechanically where possible, not
   merely requested in prose.
2. **Separate the roles.** Planning, doing, and checking are
   different jobs with different prompts and different success
   criteria; one loop doing all three grades its own homework.
3. **Every loop is bounded.** Repair attempts, corrections,
   retries, tokens, and wall-clock all have explicit budgets, and
   exhausting a budget produces a disclosed partial result, not
   silence or an infinite loop.
4. **Completion is a gate, not a claim.** Output contracts and
   claim checks are verified by code against the files on disk
   before any success is reported.
5. **Provenance is part of the result.** A score without the
   harness version, model, and configuration that produced it
   cannot be compared, reproduced, or trusted.

## When to use

- Building an agent system that must produce files/deliverables
  under time, token, or cost budgets, especially unattended.
- Fixing a harness after observed failures: stalls, loops, stub
  completions, runaway repair cycles, unverifiable claims.
- Preparing a batch of agent tasks where results will be compared
  across models, prompts, or harness versions.
- Adding a verifier/repair stage to an existing single-loop agent.
- Before any expensive multi-task run, as a design review of the
  loop structure, gates, and budgets.

Pair it with **agent-anti-loop-execution** (loop prevention,
detection, and correction inside the worker),
**long-run-supervision** (watching the run from outside), and
**failure-analysis-ablation** (comparing harness versions honestly).
This skill designs the machine; those operate and evaluate it.

## Inputs needed

- The task contract: inputs, required deliverables (names,
  formats, locations), and how each will be judged or consumed.
- Budgets: per-task token cap, wall-clock limit, cost ceiling, and
  the relative price of failure modes (an empty result vs a
  disclosed partial vs an over-budget success).
- The tool surface available to the agent, and which tools change
  state (write/execute) versus only read.
- Model choices per role, if different (planner/worker/verifier
  need not be the same model or temperature).
- Any prior failure evidence: logs of stalls, loops, stub claims,
  or repair regressions the design must specifically prevent.

## Method

### 1. Planner / worker / verifier loop structure

- **Planner:** reads the task and input inventory (summaries, not
  whole huge files), writes a plan file: deliverable list,
  extraction targets per input, stage order, assumptions to check.
  The planner's output is a file the worker and verifier can both
  read — not text that evaporates. Bound planner exploration:
  inspect each input at most once or twice; a plan that never gets
  written is failure.
- **Worker:** executes the plan with state-changing tools. Carries
  the anti-loop rules (tool-or-file every turn, complete draft
  early, assumption-and-continue after bounded attempts,
  checkpoint file). The worker improves deliverables incrementally
  in their final location, so any stop leaves a gradeable draft.
- **Verifier:** independent check against the output contract and
  the task's substantive criteria. Prefer mechanical checks first
  (files exist, parse, execute, no stub markers, numbers in range,
  cross-references resolve), then model-based review for what code
  cannot check. The verifier reads the deliverables from disk, not
  the worker's summary of them.
- **Repair loop:** verifier findings go back to the worker as a
  bounded, specific fix list. Each repair round re-runs the full
  verifier, not just the failed check — fixes regress other things.
- Keep role prompts separate and narrow. A verifier prompted like
  a worker starts rewriting; a worker prompted like a verifier
  starts reviewing instead of producing.

### 2. Bounded repair budgets

- Set a maximum number of repair rounds (working default: **2–3**)
  and a per-round scope: fix listed findings, do not redesign.
- Track findings across rounds. A finding that survives two repair
  attempts is escalated: record it as a known limitation in the
  deliverable/disclosure and move on, rather than burning the
  budget on one stubborn item while others wait.
- Keep the best-so-far version. Before each repair round, snapshot
  the current deliverables; if the round makes verification worse,
  revert to the snapshot and stop repairing. Repair without
  keep-best is a random walk downhill.
- Budget repairs in tokens/time as well as rounds, drawn from the
  same per-task cap, so a repair spiral cannot exceed the task
  budget by hiding in a different phase.
- Distinguish repair (fixing verifier findings) from retry
  (re-running a failed task). Retries get their own small budget
  and require a changed configuration or reduced scope — an
  identical retry is a coin flip paid for twice.

### 3. Output-contract gates

- Encode the deliverable contract as code: required paths, formats,
  minimum sizes, parseability, required sections/keys/sheets,
  entry points that must execute. The gate runs against the files
  on disk at the end of every phase, not on the agent's say-so.
- Scan for stub/placeholder markers and structural emptiness
  (headers without data, functions returning constants) as part of
  the gate. A placeholder that passes the gate is a gate bug; fix
  the gate and add the case to its tests.
- Execute deliverables the way the consumer will: run the code,
  render the document, load the data. A deliverable never executed
  by the harness is unverified, whatever the worker claimed.
- Gate failure routes to repair (bounded) or to a disclosed
  partial result — never to a success report with the failure
  omitted. The gate result is logged with the specific failed
  checks.

### 4. Claim gates

- Any quantitative or factual claim in the final report (scores,
  counts, sizes, "all tests pass", "verified") must be generated
  from, or checked against, an artifact: a log, a results file, a
  gate output. Claims the harness cannot source are removed or
  labelled unverified.
- Cross-check summary numbers against their sources mechanically
  where possible: totals vs rows, reported file count vs listing,
  reported score vs results file. Disagreement blocks the report
  until resolved — the summary is wrong until proven otherwise.
- Require disclosure fields in the output format (incomplete
  items, assumptions, stops, unverified areas) so honesty is
  structural, not dependent on the agent's mood. An empty
  disclosure field must be an explicit "none", not an omission.

### 5. Watchdogs and token caps as loss-limiters

- Set per-task caps: cumulative tokens (prompt + completion,
  counting cached honestly), wall-clock, stall time with no tool
  execution, consecutive no-tool/repeat streaks. Hitting any cap
  ends the phase with best-so-far output and a disclosure naming
  the cap.
- Label caps honestly in design and reporting: they limit loss,
  they do not cure loops. A harness whose only anti-loop defence
  is a token cap will burn the cap on every hard task. Prevention
  (context discipline, draft-early rules) and detection (streak
  counters with correction) come first; caps are the backstop.
- Size caps from evidence: pilot one representative task, measure
  tokens/time for a successful run, set caps at a multiple that
  allows hard tasks but bounds a loop (working default: 2–3× the
  pilot's successful cost). Caps set by guessing are either
  useless or harmful.
- Log per-call accounting (prompt/completion/cached tokens, tool
  executions, phase) so cap behaviour and loop signatures are
  visible in numbers during the run, not reconstructed after.

### 6. Provenance disclosure and version boundaries

- Version the harness like software: every change to prompts, loop
  structure, gates, budgets, or tool surface bumps the version and
  is recorded in a changelog with the reason (usually a failure it
  addresses).
- Stamp every result with: harness version, model(s) per role,
  key configuration (caps, thresholds, repair budget), task set
  identity, and timestamp. Results without stamps are anecdotes.
- When the harness changes mid-campaign, draw an explicit version
  boundary: results before and after are reported as separate
  cohorts, never silently pooled. A combined number spanning a
  harness change must disclose the mixture and the proportions.
- Freeze the harness during a comparison run. Improvements
  discovered mid-run go into the next version and the next run;
  changing the instrument while measuring invalidates the
  comparison (see failure-analysis-ablation).

### 7. Kit and self-checks before launch

- Ship a self-check ("kit check") that runs before any expensive
  batch: tools respond, write path works, gate code executes,
  verifier runs on a sample deliverable, logging writes, backup
  destination reachable, caps configured. A failed kit check
  blocks launch — discovering a broken write tool at task 40 is a
  supervision failure.
- Include a smoke task: one small, representative task run
  end-to-end through planner → worker → verifier → gate, with
  artifacts inspected by a human or independent check. Only then
  launch the batch.
- Unit-test the harness mechanics, not just the prompts: streak
  detection triggers, correction ladder escalates, gate catches a
  planted stub and an empty file, repair keep-best reverts a
  regression, caps stop a phase with disclosure. Harness code is
  code; it gets tests.
- Verify the failure paths deliberately: feed a task designed to
  stall, a deliverable designed to fail the gate, a repair that
  regresses. A harness only ever tested on success will improvise
  its failure behaviour in production, expensively.

## Key parameters & checks

| Parameter | Working default | Meaning |
|---|---|---|
| Repair rounds | 2–3 | Then disclose finding, keep best-so-far |
| Finding persistence | 2 attempts | Then known-limitation disclosure |
| Retry budget | 1, changed config | Identical retry not allowed |
| Token cap | 2–3× pilot success | Loss-limiter, disclosed when hit |
| Stall watchdog | 30 min no tool exec | Ends phase with best-so-far |
| No-tool / repeat streak | 8 / 4 calls | Correction ladder triggers |
| Gate | code, every phase | Contract + stub scan + execution |
| Kit check + smoke task | mandatory | Before any batch launch |

Tune from pilot evidence and failure logs, and record every change
as a new harness version with its reason.

## Common failure modes

- **Single-loop self-grading:** one agent plans, produces, and
  declares success; stubs and errors sail through. Fix: separate
  verifier, mechanical gate.
- **Unbounded repair spiral:** fix rounds generate new findings
  forever, budget burns, deliverable degrades. Fix: round budget,
  keep-best snapshots, persistence escalation.
- **Cap-as-cure fallacy:** token cap/watchdog treated as the
  anti-loop strategy; every hard task burns to the cap. Fix:
  prevention + detection first, caps as backstop.
- **Gate on claims, not files:** completion checked against the
  agent's summary. Fix: gate reads disk, executes deliverables.
- **Silent version mixing:** harness tweaked mid-campaign, results
  pooled, comparison meaningless. Fix: version stamps, cohort
  boundaries, freeze during comparisons.
- **Unattributable results:** no record of model/config/harness per
  result. Fix: provenance stamp on every result, changelog.
- **Launch without kit check:** broken tool/gate/logging discovered
  deep into an expensive batch. Fix: self-check + smoke task gate
  the launch.
- **Summary-number drift:** report claims disagree with artifacts.
  Fix: claim gate sourcing every number from a file.

## Verification checklist

- [ ] Planner/worker/verifier roles separated, each with narrow
      prompt and file-based handoffs (plan file, deliverables,
      findings list).
- [ ] Repair budget set (rounds + tokens), keep-best snapshots
      taken, persistent findings escalate to disclosure.
- [ ] Output-contract gate in code: paths, sizes, parse, stub scan,
      execution; runs every phase; failure blocks success claims.
- [ ] Claim gate: every reported number sourced from an artifact;
      disclosure fields mandatory in output format.
- [ ] Caps set from pilot evidence (tokens, wall-clock, stall,
      streaks), labelled as loss-limiters, stop with best-so-far +
      disclosure.
- [ ] Per-call accounting logged (tokens by type, tool executions,
      phase).
- [ ] Harness versioned with changelog; results stamped with
      version/model/config; version boundaries drawn in reporting.
- [ ] Kit check and smoke task pass before batch launch; harness
      mechanics unit-tested including failure paths.

## Output format

For each harness design, change, or run report:

```
Harness version: (id, what changed since last, why)
Roles: planner / worker / verifier (models, prompts versioned)
Loop budgets: repair rounds, retries, token cap, wall-clock,
  stall watchdog, streak thresholds (and pilot basis for caps)
Gates: output contract checks, stub scan, execution check,
  claim sourcing — pass/fail per task, failed checks named
Results provenance: per-result harness/model/config stamps;
  version boundaries within the reported set
Kit check / smoke task: pass/fail, what was exercised
Failure evidence: loops, cap hits, gate failures, repair
  regressions, and the design change each motivates
Disclosure: anything unverified, pooled across versions, or
  stopped early
```

Never report results without their harness version and gate
outcomes. If the harness changed during the run, the boundary is
stated in the first paragraph, not discovered by the reader.
