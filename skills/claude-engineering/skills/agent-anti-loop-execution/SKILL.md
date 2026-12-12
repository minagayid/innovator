---
name: agent-anti-loop-execution
description: Use when an LLM agent must turn a large, file-heavy engineering or invention task into real deliverables without falling into model-only reasoning loops, repeated identical tool calls, or context blow-up; covers prevention, programmatic detection, correction, and graceful stop with best-so-far output.
---

# Agent Anti-Loop Execution

## Purpose

A token cap or a watchdog only limits the loss. It does not cure a loop:
the agent re-enters the same loop on the next attempt and burns the same
budget again. This skill prevents the loop, detects it mechanically when
prevention fails, forces a state-changing action, and — if that fails
twice — stops the phase with the best-so-far deliverable and an explicit
disclosure instead of an empty result.

The failure this guards against is specific and observed: on heavy tasks
with large input files, an agent can spend 50–99 minutes making model
calls with **zero tool execution** in the environment, writing no file,
while the prompt (and the bill) grows every turn. The same task, same
model, same harness can also succeed — looping is a stochastic failure
triggered by context size and task weight, not a fixed property of the
model. Changing the model is therefore not a cure; fixing context,
instructions, and detection is.

Core principles:

1. **Reasoning alone produces no deliverable.** Every turn either
   executes a tool or writes/updates a deliverable file.
2. **A complete imperfect draft that exists beats a perfect one that
   never gets written.** Draft early, improve incrementally.
3. **Progress must live in files, not in the context window.** Notes,
   checkpoints, and intermediate results are written to disk so a
   restart, a correction, or a stop never loses them.
4. **Detection is programmatic, not vibes.** Count consecutive no-tool
   calls and identical repeated tool batches; act on thresholds.
5. **A documented assumption is acceptable; an unfinished deliverable
   is not.** Stuck sub-problems get an assumption and a best-so-far
   value, and the agent moves on.

## When to use

- Any agent task with large input files (specs, drawings, datasets,
  codebases) where reading them whole can blow up the context.
- Invention/design workflows that must end in files: calculations,
  drawings, specifications, bills of quantities, compliance matrices.
- Long autonomous runs where nobody is watching turn by turn.
- After any observed stall: model calls flowing, no files changing.
- Designing the harness/orchestrator around an LLM, not just its prompt.

Pair it with **invention-to-engineering-design** (what to build, stage
gates) and **evidence-first-verification** (proving the result). This
skill only guarantees the agent keeps moving and produces something
checkable; it does not make the engineering correct.

## Inputs needed

- The deliverable list: exact file names, formats, and the output
  directory the grader/user will actually read.
- The input inventory: which files exist, their sizes, and which values
  must be extracted from each (not "read everything").
- Budgets: per-task token cap, wall-clock limit, and the stall
  threshold that counts as looping (defaults below).
- Tool surface: at minimum a state-changing write tool, a read tool
  with truncation, and a way to list/re-open outputs for verification.

## Method

### 1. Prevent: context discipline (the root cause)

Context blow-up is the usual trigger: the agent reads a huge input,
the history grows, every subsequent call re-feeds it, and the model
keeps analysing instead of acting.

- Cap a single tool result fed back to the model (working default:
  **12,000 characters**). Truncate with a visible marker; the full
  result stays on disk, reachable by a targeted re-read.
- Cap accumulated tool history in the prompt (working default:
  **240,000 characters**, roughly 60k tokens). Prune oldest tool
  results first; keep the plan, the notes file, and recent results.
- Inspect each input file **at most once or twice**. Extract the needed
  values into a short notes file (e.g. `PROGRESS.md` or `notes.md`)
  and continue from the summary — never re-read a large file whole,
  and never repeat an identical tool call.
- Compute with code in small steps and save intermediate results to
  files as you go.

### 2. Prevent: anti-loop instructions (in the worker prompt)

State these as rules that override the urge to keep analysing:

- Every turn must either execute a tool or write/update a deliverable
  file. Never spend consecutive turns only reasoning in text; if you
  catch yourself planning without acting, act on the current best plan
  immediately.
- Write a first **complete** draft of every deliverable into the output
  directory early — within the first ~15 tool calls — with best current
  numbers and assumptions recorded inside it. Then improve it
  incrementally, overwriting the same files.
- Time-box exploration: at most a few tool calls on any single input
  file. Summarise huge tool results into the notes file and move on.
- If a sub-problem resists **3 attempts**, stop: record the assumption
  and the best-so-far value in the deliverable and in `PROGRESS.md`,
  and continue with the next part.
- Checkpoint `PROGRESS.md` periodically: what is done, what remains,
  key numbers so far, open assumptions. Update it whenever a draft is
  finished or an assumption changes.
- Planner variant: "Do not loop: inspect each file at most once or
  twice, extract what the plan needs, and write the plan. Exploration
  without a plan is failure."

### 3. Detect: two mechanical signatures

Track these in the harness, outside the model:

- **No-tool streak:** consecutive model calls that execute no tool
  (including empty/cut-off replies that only get nudged). Working
  default threshold: **8 calls**.
- **Repeat streak:** the identical tool-call batch (same tool names +
  arguments) repeated in a row — re-reading the same huge input
  forever is not progress. Working default threshold: **4 repeats**
  (half the no-tool threshold, minimum 3).

Any tool execution resets the no-tool streak; any *different* tool
batch resets the repeat streak. Empty or cut-off replies count toward
the no-tool streak — they are the loop wearing a disguise.

External monitoring complements in-harness detection: a task running
**>45 minutes with zero tool execution/file progress** while model
calls flow is a stall and must be reported immediately, not at the
next hourly check. Judge progress by file modification, container
block I/O/CPU, and tool-execution records — network I/O alone is not
the criterion, because model calls generate network traffic while
nothing executes.

### 4. Correct: escalation ladder

On a threshold trigger, inject a corrective instruction and reset the
streaks. Two corrections maximum, then stop:

1. **Correct** (first trigger): "You have spent several turns without
   executing a tool (or repeating the same tool calls). Reasoning
   alone produces no deliverable. Act now: in your next turn, execute
   a tool. If you do not yet have a complete draft deliverable in the
   output directory, write one immediately with your best current
   numbers and recorded assumptions, then improve it incrementally.
   Time-box any single input file: extract what you need into a short
   notes file and move on instead of re-reading it."
2. **Escalate** (second trigger): "STOP. You are looping. Do not
   reason further in text. In your very next turn you MUST call a
   tool that changes state: write your current best-so-far deliverable
   draft into the output directory (complete enough to grade,
   assumptions recorded inside it), then update `PROGRESS.md` with
   what is done, what remains, and any assumption you are making. If
   a sub-problem has resisted 3 attempts, record the assumption, use
   the best-so-far value, and move on. Only after those files exist
   may you continue improving them, one tool execution per turn."
3. **Stop** (third trigger): end the phase, return the best-so-far
   text/draft with an explicit disclosure naming the loop (e.g.
   "anti-loop stop after 2 corrections: 8 consecutive model calls
   with no tool execution"). A disclosed partial result is worth more
   than a silent empty one, and the disclosure is itself failure
   evidence for the next design iteration.

### 5. Backstops (loss limiters, not cures)

Keep them, but label them honestly:

- **Stall watchdog:** no tool execution for over 30 minutes = stalled;
  stop the phase with best-so-far.
- **Token cap:** cumulative prompt+completion per task (set from the
  budget, e.g. 60M tokens); hitting it ends the phase, disclosed.
- **Output-contract gate:** before claiming completion, list the
  output directory, re-open every deliverable, execute/run it the way
  its consumer would, and confirm no stub/placeholder marker remains.
  A deliverable that was never executed is not completion.
- **Artifact backup:** copy finished artifacts off the machine that
  produced them after each completed unit. A preemptible/spot disk is
  not storage; scores without artifacts cannot be submitted.

### 6. Tool design that makes looping harder

- Give the agent a **state-changing write tool** that is cheap and
  obvious (`write_file` to the output directory), and make the
  corrective messages name it explicitly.
- Make read tools **truncate by default** with offset/limit parameters,
  so "read the whole 5 MB file again" is not the path of least
  resistance.
- Surface a **progress/checkpoint tool or file convention**
  (`PROGRESS.md`) the agent updates at each stage gate.
- Log per-call accounting (prompt/completion/cached tokens, tool
  executions) so a loop is visible in numbers, not discovered by
  invoice.

## Key parameters & checks

| Parameter | Working default | Meaning |
|---|---|---|
| `tool_result_chars` | 12,000 | Max chars of one tool result fed to the model |
| `history_tool_chars` | 240,000 | Cap on accumulated tool history in prompt |
| `loop_calls` | 8 | Consecutive no-tool calls before correction |
| `repeat_calls` | 4 | Identical tool batches before correction |
| `max_corrections` | 2 | Correct → escalate → stop on third trigger |
| `stall_sec` | 1,800 (30 min) | No tool execution = stalled phase |
| External stall report | 45 min | Zero file/tool progress while calls flow |
| Draft deadline | ~15 tool calls | First complete draft must exist |
| Sub-problem attempts | 3 | Then assumption + best-so-far, move on |

Tune per task weight, but keep the ordering: context caps first
(prevention), streak thresholds second (detection), watchdog/token
cap last (backstop). Raising the token cap without the first two
only buys a longer loop.

## Common failure modes

- **Model-only loop:** calls flowing, zero tool execution, no files.
  Cause: context blow-up + analysis urge. Fix: steps 1–4.
- **Re-read loop:** same huge input read repeatedly. Cause: no notes
  extraction, no repeat detection. Fix: extract-once rule + repeat
  streak.
- **Empty-reply loop:** cut-off replies nudged forever. Fix: count
  empty replies in the no-tool streak.
- **Perfect-draft paralysis:** nothing written until everything is
  solved. Fix: draft-within-15-calls rule + output gate.
- **Stub false-completion:** placeholder file left in place, success
  claimed. Fix: output-contract gate scans for stub markers and
  executes deliverables.
- **Cap-and-retry fallacy:** stopping the loop and re-running the
  identical setup, expecting a different result. Fix: change context
  discipline/instructions/detection between attempts, and disclose
  what changed.
- **Lost artifacts:** results scored on a machine whose disk then
  vanished. Fix: copy artifacts off after each completed unit.

## Verification checklist

- [ ] Context caps set (single result + accumulated history) and
      truncation is visible to the model.
- [ ] Worker prompt carries the anti-loop rules verbatim in substance.
- [ ] Loop detector counts no-tool streaks (incl. empty replies) and
      identical-batch repeats; thresholds configured.
- [ ] Correction ladder wired: correct → escalate → stop with
      best-so-far + disclosure; streaks reset on trigger/action.
- [ ] Watchdog and token cap set, labelled as backstops.
- [ ] Output gate: deliverables listed, re-opened, executed, stub
      markers absent before completion is claimed.
- [ ] `PROGRESS.md` checkpoint exists and matches the files on disk.
- [ ] Artifacts copied off the producing machine and verified
      (size > 0, contents listed).
- [ ] Tests cover: streak triggers correct/escalate/stop, tool
      execution resets the streak, repeat batches trigger, corrective
      messages demand action + draft, worker prompt carries the rules.

## Output format

For each run, report:

```
Task / phase:
Deliverables written (paths, sizes, executed? yes/no):
Draft first written at tool call #:
Loop events: none | corrected xN | escalated | stopped (reason)
Assumptions recorded (sub-problem, assumption, best-so-far value):
Tokens: prompt / completion / cached; tool executions:
Artifacts backed up to: (location, verified size)
Disclosure: anything incomplete, unverified, or stopped early
```

Never report "done" without the deliverable list and the execution
check. If the anti-loop stop fired, say so in the first line — the
loop is the headline, not a footnote.
