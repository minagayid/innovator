---
name: failure-analysis-ablation
description: Use when comparing agent, model, prompt, or harness variants and deciding what actually caused a change in results; covers controlled comparisons, paired tables with one variable changed, confound disclosure, keep-best rules, honest composite reporting with denominators, and documenting failed ideas so they are not retried blindly.
---

# Failure Analysis & Ablation

## Purpose

After a disappointing (or surprisingly good) run, the expensive
question is not "what was the score?" but "what caused it, and what
should change?" Answering from impressions produces the two classic
wastes: re-running an identical setup hoping for a different
result, and crediting an improvement to the wrong change, then
building on it. This skill is the discipline of controlled
comparison: change one variable at a time, pair results on the same
tasks, disclose every confound you could not eliminate, keep the
best verified result rather than the latest, report composites with
their denominators, and write down failed ideas with enough detail
that nobody pays to rediscover them.

Core principles:

1. **One variable per comparison.** If the model, the judge, and
   the harness all changed, you have a new result, not an
   explanation. Explanations require isolation.
2. **Pair on the same tasks.** Averages over different task sets
   compare task difficulty as much as systems. Per-task paired
   differences are the evidence; the mean is a summary of them.
3. **Confounds are disclosed, not wished away.** Every difference
   between the compared runs that you did not control is named in
   the report, with its likely direction of effect.
4. **Keep-best is a rule, not a hope.** A new variant replaces the
   incumbent only by beating it under the stated rule on the stated
   tasks; otherwise the incumbent's artifacts stand.
5. **Failures are data.** A documented failed idea with its
   evidence is an asset; an undocumented one is a future expense.

## When to use

- Deciding whether a prompt, harness, model, or tooling change
  actually helped, before adopting it or building on it.
- After a failed or stalled run, to separate causes (context,
  instructions, detection, model, task weight) before relaunching.
- Combining results from multiple runs, versions, or partial
  re-runs into one reported number.
- Choosing which artifacts/results to keep when a re-run improves
  some tasks and regresses others.
- Reviewing a campaign's history to decide what to try next — and
  what has already been tried and ruled out.

Pair it with **eval-harness-engineering** (versioning and freezing
the instrument being compared) and **evidence-first-verification**
(proving individual results before comparing them). This skill
governs what comparisons mean; it does not produce the results.

## Inputs needed

- The results to compare, with provenance per result: system
  variant (model, harness version, prompt/config), task set
  identity, judge/scorer identity and version, timestamp, and the
  artifacts behind each score.
- The change under test stated as one variable: exactly what
  differs between variant A and B, and — equally important — what
  was held constant.
- The decision the comparison must support (adopt/reject, keep
  which artifacts, where to invest next) and the threshold that
  would change the decision, set before looking at results where
  possible.
- Known uncontrolled differences: judge changes, task-set edits,
  budget differences, stochastic variation, partial completions.

## Method

### 1. State the comparison before running it

- Write the hypothesis in one sentence: "Changing X (only X) will
  improve Y on task set Z, because …". If the sentence needs two
  changes, it is two experiments or an explicitly labelled bundle.
- Freeze everything else: same tasks, same judge/scorer and
  version, same budgets, same harness except the variable under
  test. Record the frozen configuration with the results.
- Decide the keep/adopt rule in advance: e.g. adopt if the paired
  mean improves by at least a stated margin and no task regresses
  catastrophically; keep per-task best artifacts regardless. Rules
  invented after seeing results are rationalisations.
- Size the comparison honestly: a handful of tasks can detect a
  large effect or a catastrophic regression; it cannot certify a
  small improvement. Say which claim the sample can support.

### 2. Paired tables: same tasks, one variable changed

- Report per-task results for both variants side by side, with the
  paired difference per task, then summarise: mean difference,
  median, wins/losses/ties, worst regression. The table is the
  evidence; the headline mean must be reproducible from it.
- Include every task in the set in the table, including failures,
  timeouts, and empty results, scored as what they are (usually
  zero or the floor) with the failure mode noted. Dropping failed
  tasks from one variant's average is the oldest way to fake an
  improvement.
- Flag tasks where the outcome changed category (fail → pass,
  stall → complete, stub → real deliverable) separately from
  score deltas; category changes are often the real signal in
  agent systems, where a loop fix turns zeros into completions.
- Note stochasticity: agent runs vary run-to-run on identical
  setup. A single paired run shows a difference, not necessarily
  an effect. For close calls, repeat the decisive tasks or widen
  the margin required to adopt.

### 3. Confound disclosure

- List every uncontrolled difference between the compared runs:
  judge/scorer changed or re-versioned, model changed alongside
  the harness, budgets differed, task set edited, inputs
  regenerated, different time period (provider-side model drift),
  partial re-runs mixed with original results.
- For each confound, state the likely direction: would it inflate
  or deflate the apparent effect, and by roughly how much if
  estimable? A confound that plausibly explains the whole effect
  downgrades the conclusion to "unresolved", however good the
  numbers look.
- Where a pure comparison was only completed on a subset (e.g. the
  old variant finished 3 of 10 tasks before the change), say
  exactly that: "the controlled comparison covers tasks A–C; the
  rest is before/after observation, not ablation."
- Never pool results across a confound boundary silently. If a
  combined number is reported, its composition (how many results
  from each variant/judge/version) is stated next to it.

### 4. Keep-best rules

- Define keep-best at the right granularity: per task (keep the
  best artifact for each task across variants), per set (adopt a
  variant wholesale), or both. Per-task keep-best is usually right
  for deliverables; wholesale adoption is right for the harness
  going forward. Do not confuse the two decisions.
- A replacement must be verified, not just higher-scored: the new
  artifact passes the output gate, exists at the backup location,
  and its score comes from the same judge as the incumbent's. A
  higher score from a different judge does not displace anything.
- Keep the displaced incumbent until the replacement is verified
  and packaged; then archive, don't delete, the old one with its
  provenance. Rollback should always be possible.
- Record keep-best decisions in a table: task, incumbent (variant,
  score), challenger (variant, score), kept, reason. Future
  readers must be able to reconstruct why the final set looks the
  way it does.

### 5. Honest composite reporting with denominators

- Every composite number carries its denominator and composition:
  "mean 0.42 over 29 tasks (15 from variant A, 14 re-run under
  variant B; judge unchanged)" — never a bare mean.
- Report the distribution, not just the centre: count below a
  failure threshold, median, best/worst, number of zeros/stalls.
  A mean can improve while the failure count worsens; both facts
  belong in the report.
- Distinguish measured, estimated, and projected numbers
  typographically or in words. A projected composite ("if the
  re-run tasks match the pilot, expect ≈…") is never presented in
  the same column as measured results without a label.
- When re-running only the weak subset (a common, legitimate
  strategy), disclose the selection: the composite mixes
  first-attempt results on strong tasks with second-attempt
  results on weak ones, which flatters the number relative to a
  single clean run. State it; let the reader judge.
- Costs are part of the result: tokens/time/spend per variant, and
  cost per completed task. An improvement that doubles cost is a
  trade-off to disclose, not a pure win.

### 6. Failure analysis: from incident to cause

- For each failure, record: symptom in observable terms (calls
  flowing, zero tool execution, 99 minutes), immediate cause,
  root cause in the system design (context caps absent, no streak
  detection, gate checked claims not files), and the fix adopted.
  "The model looped" is a symptom, not a root cause.
- Separate stochastic failure from systematic failure: the same
  setup succeeding and failing on the same task indicates a
  probability to reduce (prevention/detection), not a bug to find
  once. Report failure rates, not just instances.
- Classify failures into a small stable taxonomy (loop/stall,
  stub completion, gate escape, artifact loss, budget exhaustion,
  substantive error) and count by class across runs. The taxonomy
  counts tell you where the next engineering hour belongs.
- Every fix motivated by a failure names the failure it addresses
  and how its effect will be checked (which tasks, what paired
  comparison). A fix with no check is a hope merged into the
  harness.

### 7. Failed-idea documentation

- Keep a running log of ideas tried and rejected: idea, date,
  variant/configuration, tasks tested, paired result, confounds,
  verdict, and what evidence would reopen it. "Tried X, didn't
  work" without numbers will be retried within a quarter.
- Record near-misses and partial successes precisely: an idea that
  failed as a cure but worked as a loss-limiter (watchdogs, caps)
  is documented as such, so it is kept in its proper role rather
  than discarded or over-trusted.
- Document ideas rejected on analysis alone (cost, licence,
  infeasibility) with the reasoning, so the analysis is not
  repeated from scratch when the idea resurfaces.
- Before proposing a "new" improvement, search the log. If it is
  there, the proposal must state what is different this time —
  new evidence, changed conditions, different implementation — or
  it does not run.

## Key rules & formulas

| Rule | Form | Guards against |
|---|---|---|
| One variable | A vs B differ in X only | Unattributable improvements |
| Paired difference | per-task B − A, then summarise | Task-set difficulty confounds |
| Full denominator | all tasks incl. failures, scored | Dropping zeros to fake gains |
| Adopt threshold | set before results | Post-hoc rationalisation |
| Keep-best | verified + same judge displaces | Score-chasing, lost incumbents |
| Composite label | mean + n + composition + judge | Silent pooling across versions |
| Selection disclosure | weak-subset re-runs named | Flattered composites |
| Failed-idea log | idea, evidence, verdict, reopen condition | Paying twice for the same lesson |

Effect-size sanity check: if the paired mean difference is smaller
than the run-to-run variation observed on identical setups, the
honest verdict is "no detectable effect at this sample size" —
which is itself a useful, money-saving result.

## Common failure modes

- **Bundle credited to one part:** model + harness + judge changed,
  improvement attributed to the favourite. Fix: one-variable rule,
  confound list with directions.
- **Average over different tasks:** variant B ran an easier subset.
  Fix: paired table on identical task set, full denominator.
- **Zeros quietly dropped:** failures excluded from one average.
  Fix: failures scored and noted in the table.
- **Judge-change inflation:** new judge scores higher; "improvement"
  is instrumentation. Fix: freeze judge; if it must change,
  re-score incumbents under the new judge before comparing.
- **Weak-subset flattery:** only failed tasks re-run, composite
  presented as a clean single-run result. Fix: selection
  disclosure with composition.
- **Latest replaces best:** re-run regresses some tasks, wholesale
  replacement loses the good artifacts. Fix: per-task keep-best
  with verification.
- **Identical relaunch:** failure stopped, same setup re-run, same
  failure. Fix: root-cause record + named change before relaunch.
- **Undocumented dead ends:** failed idea retried months later at
  full price. Fix: failed-idea log searched before proposing.
- **Small-sample certainty:** three tasks, sweeping conclusion.
  Fix: state what the sample can and cannot support.

## Verification checklist

- [ ] Hypothesis and adopt/keep rule written before results were
      examined (or post-hoc status disclosed).
- [ ] Compared variants differ in one named variable; frozen
      configuration recorded; provenance stamps on all results.
- [ ] Paired per-task table complete: all tasks, failures scored,
      differences shown, category changes flagged.
- [ ] Confounds listed with likely direction; conclusions
      downgraded where a confound could explain the effect.
- [ ] Keep-best decisions tabled; replacements verified and scored
      by the same judge; incumbents archived, not deleted.
- [ ] Composites carry denominator, composition, judge identity,
      distribution (failure count, median, extremes), and cost.
- [ ] Selection effects disclosed (weak-subset re-runs, partial
      pure comparisons, projected vs measured numbers labelled).
- [ ] Failures classified by taxonomy with root causes; each fix
      names its failure and its check.
- [ ] Failed ideas logged with evidence and reopen conditions;
      log searched before new proposals.

## Output format

For each comparison or failure analysis, report:

```
Question / hypothesis: (one variable, expected effect, decision)
Variants: A (model/harness/config/judge) vs B (only X differs)
Paired table: per-task A, B, difference, failure modes;
  summary: mean/median difference, wins-losses-ties, worst regression
Confounds: (each uncontrolled difference, likely direction,
  whether it could explain the effect)
Verdict: adopt / reject / unresolved at this sample size, vs the
  pre-set threshold
Keep-best: per-task kept artifacts and reasons; incumbents archived
Composite (if reported): value, denominator, composition,
  judge, failure count, cost per completed task
Failures analysed: symptom, root cause, fix, how the fix is checked
Failed ideas logged: (idea, evidence, verdict, reopen condition)
Disclosure: selection effects, partial comparisons, projections
  labelled as projections
```

Never report a bare mean or an unattributed improvement. If the
comparison was not controlled, say "before/after observation, not
an ablation" in the first paragraph — the reader's trust is worth
more than the headline.
