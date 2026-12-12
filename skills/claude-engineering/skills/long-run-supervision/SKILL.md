---
name: long-run-supervision
description: Use when a background, evaluation, training, or batch agent run lasts long enough that nobody watches it turn by turn; covers stall detection signatures, artifact backup off-host after each completed unit, preemption-proofing, intervention ladders, budget guards, and check logs that make status reporting factual.
---

# Long-Run Supervision

## Purpose

A long run fails in two expensive ways: it stalls silently while burning
budget, or it succeeds and then loses the artifacts. Both failures are
supervision failures, not model failures. This skill is the discipline of
watching a run from outside the process that produces it: define what
progress looks like in observable signals, check those signals on a
schedule, copy every completed unit off the producing host immediately, and
intervene on a ladder that starts read-only and ends with a reduced-scope
relaunch — never with a blind restart of the identical setup.

Core principles:

1. **Progress is files and tool execution, not activity.** Network traffic,
   CPU warmth, and model calls flowing are not progress. A new or growing
   deliverable, a completed unit, a checkpoint on disk — that is progress.
2. **The producing host is not storage.** Preemptible/spot instances,
   ephemeral containers, and notebook kernels can vanish without warning.
   Anything that exists only there does not exist.
3. **Supervision is scheduled, not remembered.** Checks happen on a timer
   with a written log, so a stall is caught at the first check after its
   threshold, not when someone happens to ask.
4. **Intervene in order.** Diagnose read-only before touching anything; stop
   gracefully before killing; relaunch with reduced scope or a changed
   configuration, never identical.
5. **Budget is a guardrail with a trip wire.** Spend and time are checked
   against pre-set limits at every check, and the stop rule is decided
   before the run starts, not negotiated mid-stall.

## When to use

- Any background run expected to exceed ~30 minutes: batch evaluations,
  training/fine-tuning jobs, large agent task queues, data-processing
  sweeps.
- Runs on preemptible, spot, shared, or otherwise reclaimable compute, where
  the disk may disappear with the host.
- Overnight or unattended runs where status must be reported to a
  stakeholder who cannot see the machine.
- Multi-unit runs (a list of tasks, shards, folds, or seeds) where partial
  completion has value if — and only if — the finished units are preserved.
- After any incident where a run burned budget with no output, or finished
  and the outputs were lost.

Pair it with **agent-anti-loop-execution** (preventing and breaking loops
inside the run) and **artifact-packaging-verification** (proving the copied
artifacts are complete and usable). This skill guarantees the run is watched
and its outputs survive; it does not make the work itself correct.

## Inputs needed

- The unit list: what counts as one completed unit (task, shard, epoch,
  file), how many there are, and where each unit writes its artifacts.
- The artifact location on the producing host and the backup destination
  off-host (object storage, a stable machine, a repository), with write
  access verified before launch.
- Budgets: wall-clock limit, spend/token cap, the reserve buffer that must
  remain unspent, and who may authorise exceeding them.
- The check interval and the stall thresholds (defaults below).
- Host facts: is the compute preemptible? What is the preemption notice
  period, if any? Does the disk survive a stop? If unknown, assume the
  worst: no notice, disk gone.

## Method

### 1. Before launch: make the run supervisable

- Write the run plan down: unit list, expected duration per unit, artifact
  paths, backup destination, budget, stop rules. A run whose plan lives only
  in a chat message cannot be supervised by anyone (or anything) else.
- Verify the backup path end-to-end with a dummy file: write on the host,
  copy off, list and size-check at the destination, delete the dummy.
  Discovering a broken credential at hour six is a choice, not bad luck.
- Confirm each unit writes artifacts incrementally (per unit, not one dump
  at the end) and that a progress/checkpoint file is updated as units
  complete. If the job only writes at the end, wrap or patch it — an
  all-or-nothing run on reclaimable compute is a gamble.
- Record the starting state: host identity, code/config version, launch
  time, starting budget/credit balance. Every later check is a diff against
  this baseline.
- Prefer a stable (non-preemptible) host when the artifacts are the
  deliverable and the price difference is affordable. If spot is used
  anyway, say so in the plan and shorten the backup interval to per-unit
  without exception.

### 2. Stall detection: the signatures

Judge progress by observable state, in this order of reliability:
deliverable files created/growing, checkpoint/progress file advancing,
tool-execution records, process CPU/block I/O. Network I/O alone is
explicitly **not** a criterion — model API calls generate steady network
traffic while nothing executes.

- **Calls flowing, no file/tool progress:** model calls or API requests
  continue, token/spend counters climb, but no file has changed and no tool
  has executed in the environment. This is the classic reasoning-loop
  signature. Threshold: report and act at **45 minutes** of zero file/tool
  progress; do not wait for the next routine check if the threshold is
  crossed between checks.
- **Environment idle:** the process exists but CPU and block I/O are flat,
  logs have stopped, and no calls are flowing. Causes: deadlock, waiting on
  input/approval, hung network call, dead child process. Threshold: **15–30
  minutes** of flat signals on a job that should be busy.
- **Progress but too slow:** units complete, but the rate projects
  completion past the wall-clock or budget limit. Compute projected finish
  at every check: elapsed + remaining units × mean unit time. A run that
  will finish at 140% of budget is already a problem at 50% elapsed.
- **Checkpoint frozen, files growing:** scratch/log files grow but the
  progress file and deliverables do not advance. The job is busy on
  something that is not the deliverable (retry storm, verbose logging loop,
  re-processing the same input).
- **Silent death:** process gone, no completion marker, artifacts partial.
  Distinguish clean finish (completion marker + all units accounted) from
  crash/preemption (neither). Never infer success from silence.

### 3. Artifact backup: after each completed unit

- Copy artifacts off-host **as each unit completes**, not at the end of the
  run and not on a leisurely schedule. The unit is the backup granularity:
  losing the host should cost at most the unit in flight.
- Verify every copy at the destination: file present, size > 0, size matches
  source (or checksum matches for large/binary artifacts), and the set of
  files for the unit is complete against the expected inventory. A copy
  command that exited 0 is not verification.
- Keep scores/metrics and artifacts together. A score whose artifact is lost
  cannot be submitted, audited, or reproduced; a results table without the
  underlying files is a claim, not a deliverable.
- Never overwrite a verified backup with an unverified newer copy in place;
  write to a new versioned location or verify first, then replace. A
  corrupted re-copy must not destroy the last good one.
- Log each backup in the check log: unit, destination path, file count,
  total size, verified yes/no, timestamp.

### 4. Preemption-proofing

- Assume the host can vanish at any moment with no notice, whatever the
  provider's documentation promises. Design so that assumption costs at most
  one in-flight unit.
- Keep the authoritative copy of code, config, and inputs off-host too, so a
  relaunch does not depend on recovering them from the dead machine.
- Make units idempotent or resumable: a relaunched run skips units whose
  verified artifacts already exist at the backup destination instead of
  redoing (and re-paying for) finished work.
- If a preemption notice mechanism exists (metadata endpoint, signal, queue
  warning), wire it to an emergency flush: stop starting new units, copy
  everything present, write a state file. Treat it as a bonus, never as the
  plan — notices are missed.
- After any host loss, inventory what survived at the backup destination
  before relaunching, and record exactly which units were lost and must be
  redone. Do not reconstruct the loss from memory.

### 5. Intervention ladder

Escalate in order; do not skip rungs because the situation feels urgent —
urgency is when read-only diagnosis matters most.

1. **Watch:** a threshold is approached but not crossed, or one check looks
   anomalous. Shorten the check interval, note it in the log, change
   nothing. Many stalls are slow phases (large input load, checkpoint write)
   that resolve.
2. **Diagnose read-only:** inspect logs, process state, file timestamps,
   spend counters, and the progress file without modifying the run. Answer
   three questions: Is it executing tools/writing files? Where exactly is it
   stuck? What will the next 30 minutes cost if nothing changes?
3. **Nudge/correct in place:** if the harness supports it, inject a
   corrective instruction (see agent-anti-loop-execution) or clear the
   specific blocker (stale lock, full disk, expired credential refreshed).
   One correction, then watch for file/tool progress within a short window.
4. **Graceful stop:** ask the run to stop and flush state; wait a bounded
   time; copy everything present off-host and verify. Preserve the partial
   results and the logs — they are failure evidence, not clutter.
5. **Hard kill:** only if graceful stop fails or spend is running away. Copy
   artifacts and logs immediately after; a killed run's disk may be
   reclaimed next.
6. **Relaunch reduced/changed:** restart with a smaller scope (fewer units,
   the failed unit isolated), a fixed configuration, or added detection —
   and state explicitly what changed and why the same failure should not
   recur. Relaunching the identical setup after a stall is how the same
   budget gets burned twice.

### 6. Budget guards

- Set three numbers before launch: total cap, reserve buffer (spend stops
  when remaining credit approaches the buffer, not zero), and per-unit
  expected cost. A run with no reserve rule will spend the last credit on a
  stall.
- Check spend at every supervision check and log it next to progress: units
  done, elapsed, spent, projected total. Cost without progress, or progress
  without cost, is half a picture.
- Trip wires: projected total > cap, spend rate with zero units completed in
  the window, or remaining credit within the reserve buffer — each triggers
  the intervention ladder at rung 2 immediately, and rung 4 if diagnosis
  shows a stall.
- Free-credit and trial budgets are still budgets: exhausting them on a loop
  removes the ability to run the fixed version. Guard them with the same
  rules as cash.

### 7. Check log discipline

- One append-only log per run. Each check records: timestamp, elapsed, units
  completed/total, last file/tool progress time, spend so far and remaining,
  backups verified since last check, anomalies, action taken (including
  "none — watching").
- Report status from the log, not from impression. "Where have we got to?"
  is answered with units, elapsed, spend, last progress, and next check time
  — numbers a stakeholder can act on.
- Set the check interval from the stall thresholds: checks must be frequent
  enough that a stall is caught near its threshold. A 45-minute stall
  threshold with hourly checks means up to 105 minutes of burn. Working
  default: check every **15 minutes** for runs with meaningful per-minute
  cost, hourly only when cost per hour is negligible.
- End the log with a close-out entry: final unit accounting (done/lost/never
  started), total spend, artifact locations, incidents and interventions,
  and what would change next time.

## Key parameters & checks

| Parameter | Working default | Meaning |
|---|---|---|
| Stall report threshold | 45 min | Calls flowing, zero file/tool progress |
| Idle threshold | 15–30 min | Process alive, CPU/I/O/logs flat |
| Check interval | 15 min | Shorter if per-minute cost is high |
| Backup granularity | per unit | Copy + verify off-host on completion |
| Reserve buffer | pre-set, > 0 | Stop approaching it, not at zero |
| Projection check | every check | Elapsed + remaining × mean unit time |
| Corrections in place | 1–2 max | Then graceful stop, preserve, relaunch changed |

Tune thresholds to unit duration: a run whose normal unit takes two hours
needs a stall threshold longer than its longest silent phase, established
from a pilot unit — not guessed. Run one unit first, measure it, then set
thresholds and launch the rest.

## Common failure modes

- **Silent burn:** calls flowing for an hour+, no files, discovered by
  invoice or by asking. Fix: progress defined as files/tools, 45-minute
  threshold, 15-minute checks.
- **Vanished deliverable:** run completes on a preemptible host, host is
  reclaimed, artifacts and disk gone, only scores remain. Fix: per-unit
  off-host backup with verification; stable host when artifacts are the
  deliverable.
- **End-of-run backup:** everything copied "when it finishes" — it never
  finishes cleanly. Fix: backup granularity = unit.
- **Identical relaunch:** stall stopped, same setup restarted, same stall,
  second budget burned. Fix: rung 6 requires a named change or reduced
  scope.
- **Kill-first diagnosis:** process killed before logs/artifacts copied;
  root cause and partial results both lost. Fix: ladder order, read-only
  first, copy before kill where possible.
- **Budget by vibes:** no cap, no reserve, spend checked at the end. Fix:
  three numbers before launch, spend logged per check.
- **Status by impression:** "it's running fine" with no unit count or
  last-progress time. Fix: report only from the check log.
- **Overwrite of the last good copy:** unverified re-copy replaces a
  verified backup. Fix: versioned writes, verify-then-replace.

## Verification checklist

- [ ] Run plan written: units, artifact paths, backup destination, budgets,
  stop rules, host preemption facts (or worst-case assumption stated).
- [ ] Backup path tested end-to-end with a dummy file before launch.
- [ ] Units write incrementally; progress/checkpoint file advances per unit;
  one pilot unit measured to set thresholds.
- [ ] Check schedule running at an interval matched to the stall thresholds
  and per-minute cost.
- [ ] Each check logged: units, elapsed, last progress, spend, remaining,
  backups verified, action taken.
- [ ] Every completed unit copied off-host and verified (present, size > 0,
  size/checksum match, inventory complete).
- [ ] Budget trip wires defined (cap, reserve buffer, projection) and
  checked at every check.
- [ ] Intervention ladder followed in order; any relaunch names what changed
  or how scope was reduced.
- [ ] Close-out entry written: unit accounting, total spend, artifact
  locations, incidents, lessons.

## Output format

For each check, and in the final close-out, report:

```
Run: (name, host, preemptible? yes/no, launched at)
Units: completed / total; in flight: ; lost/never started:
Last file/tool progress: (timestamp, what changed)
Elapsed: ; projected finish: ; wall-clock limit:
Spend: so far / cap; remaining credit vs reserve buffer:
Backups: units verified off-host: ; destination:
Anomalies / stall signatures observed:
Action taken: none—watching | diagnosed | corrected | stopped |
  killed | relaunched (what changed)
Next check: (time)
```

Never report "running fine" without the unit count, last-progress time, and
spend. If a stall threshold was crossed, that is the headline of the report,
with the intervention taken — not a footnote after the progress numbers.
