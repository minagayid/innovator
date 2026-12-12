---
name: early-draft-iteration
description: Use when an agent or engineer must produce deliverables under time, token, or uncertainty pressure and the risk is a perfect-but-unfinished result; covers draft-first deliverables within the first ~15 tool calls, incremental improvement passes, best-so-far checkpointing, PROGRESS.md discipline, assumption-and-continue, and knowing when to stop polishing.
---

# Early Draft Iteration

## Purpose

The most expensive deliverable is the one that never gets written.
Agents — and people — fall into the same trap: research a little
more, solve the hardest sub-problem first, wait until the numbers
are final, and only then write. If anything interrupts that plan
(a stall, a budget cap, a deadline, a crash), the result is nothing:
no file, no partial credit, no evidence of work. A complete
imperfect draft, by contrast, is gradeable, reviewable, and
improvable from the moment it exists, and every later improvement
is a diff against something real.

This skill inverts the order: write the whole thing early with the
best current numbers and recorded assumptions, then improve it in
passes, checkpointing the best-so-far version so no pass can make
the final result worse than an earlier one. It is a risk-management
discipline disguised as a writing habit.

Core principles:

1. **Existence before excellence.** A complete draft in the output
   directory beats a superior plan in the context window.
2. **Complete means complete.** Every required section/file present,
   with real structure and best-current values — not stubs, not
   "TODO" placeholders where content belongs.
3. **Assumptions are recorded, not hidden.** A draft that states its
   assumptions can be trusted and corrected; one that hides them
   cannot.
4. **Improvement is incremental and checkpointed.** Each pass
   targets the highest-value weakness; the best-so-far version is
   always recoverable.
5. **Polishing has a stopping rule.** When passes stop changing
   decisions or scores, the work is done — remaining budget belongs
   to verification or the next task.

## When to use

- Any task with a deadline, token/cost budget, or interruption risk
  — which is to say, most autonomous agent runs.
- Deliverable-heavy work: reports, designs, calculations, code,
  specifications, submissions with multiple required files.
- Tasks with uncertain inputs, where waiting for certainty would
  stall everything else.
- After observing perfect-draft paralysis: long exploration, no
  output file.
- Multi-part tasks where one hard part could consume the whole
  budget and starve the rest.

Pair it with **agent-anti-loop-execution** (detecting and breaking
stalls), **tool-use-discipline** (acting every turn), and
**evidence-first-verification** (proving the final draft is right,
not just present).

## Inputs needed

- The deliverable list: exact file names, formats, required
  sections/fields, and the output directory the reader will open.
- The acceptance criteria, as far as known: what makes each
  deliverable pass, and which parts carry the most weight.
- Budgets: tool calls, tokens, wall-clock, and the hard stop, if any.
- Input inventory with sizes, so the first pass reads surgically
  rather than exhaustively.
- Known unknowns: values not yet available, decisions pending,
  sub-problems expected to be hard.

## Method

### 1. Draft first: complete deliverables within ~15 tool calls

Within the first ~15 tool calls — sooner for small tasks — write a
first complete draft of *every* deliverable into the output
directory. "Complete" means: correct file names and formats, every
required section present, structure final or near-final, and content
filled with the best numbers and text available at that moment.
Where a value is not yet known, put the current best estimate and
mark it as an assumption inline (and in `PROGRESS.md`), e.g.
"assumed 0.85 efficiency pending datasheet check."

Sequence the opening calls for this goal: inventory inputs (1–2
calls), extract the values the draft cannot exist without (a few
targeted reads), write the drafts, write `PROGRESS.md`. Deep
research, optimisation, and edge cases come after the drafts exist,
because after that point every interruption still leaves a
submittable result.

Resist two corruptions of the draft: the stub draft (headings with
"TODO" bodies — not complete, not gradeable, and a false-completion
hazard) and the gold-plated first draft (three hours on section one
while sections two to five do not exist). Breadth first, then depth.

### 2. Improve in passes, weakest-link first

After the draft exists, work in improvement passes. Each pass:

1. **Pick the highest-value weakness.** Rank gaps by impact on the
   acceptance criteria: a wrong headline number outranks a clumsy
   paragraph; a missing required section outranks both. Fix in that
   order, not in document order.
2. **Bound the pass.** One weakness, or one deliverable, per pass,
   with a rough call budget. Unbounded passes drift into rewrites.
3. **Overwrite in place.** Improve the same files in the output
   directory; do not accumulate draft-v2-final-REALLY files. Version
   history, if needed, is checkpointing's job (step 3).
4. **Re-verify what the pass touched.** Re-open the file, run the
   code, re-check the changed numbers against sources. A pass that
   breaks a previously correct section is a regression, and only
   verification catches it.
5. **Update `PROGRESS.md`** (step 4) before starting the next pass.

Typical pass order: correctness of headline values → completeness
against requirements → internal consistency (numbers agree across
sections/files) → evidence and citations → clarity and presentation.
Presentation polish before correctness is effort spent decorating
a wrong answer.

### 3. Checkpoint the best-so-far

Before any risky pass — a restructure, a recalculation with a new
method, a large rewrite — snapshot the current best version: copy
the deliverables to a checkpoint location (timestamped folder, or a
commit if under version control) and note in `PROGRESS.md` what the
checkpoint contains and why it was taken. If the pass fails or makes
things worse, restore the checkpoint instead of debugging forward
under time pressure.

Checkpoint also at natural milestones: first complete draft, each
deliverable reaching "correct as far as known", before any long
autonomous stretch, and whenever artifacts must survive the machine
they were produced on — copy them off that machine after each
completed unit; a preemptible disk is not storage.

A checkpoint is only real if verified: list the copied files, check
sizes > 0, spot-open one. An unverified backup is a hope.

### 4. Keep PROGRESS.md as the single state record

Maintain `PROGRESS.md` in the working/output directory from the
first draft onward. It records, in a stable structure:

```
# Progress
Updated: <date/time>   Draft first written at tool call: <#>

## Deliverables
- report.md — complete draft, numbers preliminary (section 3 assumed)
- calc.xlsx — complete, verified formulas, inputs from spec s.7

## Done
- Extracted design values from spec (notes.md)
- First complete draft of all deliverables

## Remaining (ranked)
1. Verify efficiency assumption against datasheet
2. Consistency check: totals in report vs calc
3. Presentation pass

## Assumptions
- Efficiency 0.85 (datasheet unavailable; sensitivity ±5% noted)
- ...

## Checkpoints
- checkpoint-1430/ — first complete draft, verified
```

Update it whenever a draft is finished, an assumption changes, a
pass completes, or work pauses. `PROGRESS.md` is what a restart, a
handoff, or a post-mortem reads; if it disagrees with the files on
disk, fix it immediately — a stale progress record misleads worse
than none. Keep it short enough to read in one tool result.

### 5. Assumption-and-continue for stuck sub-problems

When a sub-problem resists **3 attempts** — a value cannot be found,
a calculation will not converge, a tool keeps failing — stop
attacking it directly. Instead:

1. Record the assumption explicitly: what is being assumed, why,
   what the best-so-far value is, and what would change it.
2. Write that value into the deliverable, flagged as assumed, with
   a sensitivity note if the result is sensitive to it ("±10% on
   this input moves the total by ±3%").
3. Continue with the next part. Return to the stuck item only after
   the rest is complete, or if new information arrives.

This converts a blocker into a documented uncertainty. The
deliverable stays complete, reviewers can see exactly where
judgement was exercised, and the budget goes to parts that can
still be improved. The unacceptable outcomes are the silent guess
(assumption hidden) and the unfinished deliverable (assumption
refused).

### 6. Know when to stop polishing

Stop improvement passes when any of these holds:

- **Criteria met and verified:** acceptance criteria checked,
  deliverables executed/opened as their consumer would, no stub
  markers, numbers consistent.
- **Diminishing returns:** the last two passes changed no decision,
  headline number, or criterion outcome — only wording.
- **Budget guard:** remaining budget approaches the reserve needed
  for final verification, packaging, and reporting. Verification is
  never the thing sacrificed to one more polish pass.
- **Risk inversion:** further edits are more likely to introduce
  inconsistency than to fix anything (late-stage restructuring of a
  consistent document).

When stopping, do the closing sequence: final verification pass,
checkpoint the final version, update `PROGRESS.md` to a truthful
final state, and report with assumptions and unverified items named.
"Done" means verified and disclosed, not merely written.

## Rules and formulas

- **Draft deadline:** first complete draft of every deliverable
  within ~15 tool calls (scale down for small tasks; never let
  exploration exceed ~1/3 of budget before a draft exists).
- **Completeness rule:** every required file/section present with
  best-current content; assumptions flagged inline; zero stub/TODO
  bodies in anything called a draft.
- **Pass rule:** one ranked weakness per pass, bounded calls,
  overwrite in place, re-verify touched parts, update progress.
- **Checkpoint rule:** snapshot before risky passes and at
  milestones; verify copies (list + sizes + spot-open); copy
  artifacts off the producing machine after each completed unit.
- **Stuck rule:** 3 attempts → recorded assumption + best-so-far
  value + sensitivity note → move on.
- **Stop rules:** criteria verified, or two no-impact passes, or
  budget reaches verification reserve, or edit risk inverts.
- **Reserve rule:** hold back ~10–15% of budget for final
  verification, packaging, and reporting; polish may not spend it.

## Failure modes

- **Perfect-draft paralysis:** nothing written until everything is
  solved; interruption yields nothing. Fix: draft deadline.
- **Stub false-completion:** placeholder files claimed as done.
  Fix: completeness rule + stub scan in verification.
- **Gold-plated opening:** first section polished, rest missing.
  Fix: breadth-first draft, weakest-link passes.
- **Silent guessing:** assumed values presented as facts. Fix:
  assumption-and-continue with inline flags and sensitivity.
- **Regression without checkpoint:** a bold pass breaks a good
  draft, no way back. Fix: checkpoint before risky passes.
- **Progress fiction:** `PROGRESS.md` claims more than the files
  show. Fix: update at every gate; verify against disk.
- **Endless polish:** passes continue past diminishing returns,
  verification starved. Fix: stop rules + reserve rule.
- **Lost artifacts:** finished work on a disk that vanishes. Fix:
  copy off-machine after each completed unit, verified.

## Verification checklist

- [ ] First complete draft of every deliverable written within
      ~15 tool calls, in the real output directory.
- [ ] Drafts complete: all required sections/files, best-current
      values, assumptions flagged, no stub bodies.
- [ ] Improvement passes ranked by impact, bounded, verified after
      each pass.
- [ ] Best-so-far checkpoints taken before risky passes and at
      milestones; copies verified; artifacts copied off-machine.
- [ ] `PROGRESS.md` current and consistent with files on disk.
- [ ] Stuck sub-problems handled by assumption-and-continue after
      3 attempts, with sensitivity noted.
- [ ] Stop rule identified and honoured; verification reserve kept.
- [ ] Closing sequence done: final verification, final checkpoint,
      truthful progress record, disclosed assumptions.

## Output format

For each run, report:

```
Task / phase:
Deliverables (path, size, state: draft / improved / final, verified?)
Draft first written at tool call #: ___ (budget: ___)
Improvement passes: count, what each fixed, regressions found?
Checkpoints: locations, verified sizes, latest best-so-far
Assumptions recorded (item, assumption, best-so-far, sensitivity):
Stuck items: none | item, attempts, assumption used
Stop reason: criteria verified / diminishing returns / budget guard
Disclosure: anything incomplete, unverified, or assumed
```

Never report "done" without the deliverable states and the
verification result. If the final version still carries assumptions,
name them in the report — the reader should learn it from you, not
discover it in the file.
