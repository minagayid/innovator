---
name: tool-use-discipline
description: Use when an LLM agent must act through tools — files, shell, APIs, search, code execution — and needs rules for acting every turn, batching independent calls, avoiding identical repeats, reading errors and recovering from failures, verifying effects after writes, and choosing the cheapest sufficient tool for each step.
---

# Tool-Use Discipline

## Purpose

An agent's intelligence is only worth what its tool use delivers.
The common failures are not reasoning failures: the agent plans for
ten turns without touching anything, re-runs the identical command
that just failed, reads a whole file when a search would do, writes
a file and never checks it landed, or burns an expensive call on a
question a cheap one answers. Each is small; together they decide
whether a run finishes in twenty calls or two hundred.

This skill is the operating discipline for the action layer: when to
act, how to combine calls, how to respond to failure, and how to
prove an action worked. It assumes the agent already knows what it
is trying to achieve; it governs how each step is executed.

Core principles:

1. **Act every turn.** A turn that neither executes a tool nor
   writes/updates a deliverable is a turn spent, not invested.
2. **Independent calls travel together.** If call B does not need
   call A's result, they belong in the same batch.
3. **Never repeat an identical call expecting a different result.**
   Change something — arguments, approach, or understanding — or
   stop and record why.
4. **Errors are information.** Read the whole error, classify it,
   and let the classification choose the recovery.
5. **A write is not done until it is verified.** Intended state and
   actual state are different things until checked.
6. **Cheapest sufficient tool wins.** Cost is tokens, time, money,
   and side effects; spend the minimum that settles the question.

## When to use

- Any agent task executed through tools, especially long autonomous
  runs where nobody corrects course turn by turn.
- Writing or reviewing the tool-use section of a worker prompt.
- Designing a harness: batching support, repeat detection, error
  surfacing, verification hooks.
- Debugging a run that was slow, expensive, or finished with output
  that did not match what the agent claimed.

Pair it with **agent-anti-loop-execution** (mechanical detection
when discipline fails anyway), **context-budget-management**
(keeping tool results from flooding the prompt), and
**early-draft-iteration** (what the actions should produce first).

## Inputs needed

- The tool inventory: names, what each does, side effects (read-only
  vs. state-changing), cost/latency class, and output size behaviour
  (does it truncate? can it take offset/limit or a query?).
- The deliverable list and output locations, so "act" always has a
  concrete target.
- Constraints: which tools are forbidden, which actions need
  approval, what must never be sent externally.
- Failure budget: how many attempts a sub-problem gets before the
  agent records an assumption and moves on (default: 3).

## Method

### 1. The act-every-turn rule

Every turn must either execute a tool or write/update a deliverable
file. Planning is allowed *inside* a turn that also acts; planning
as a substitute for acting is not. Practical tests:

- If the last two turns produced only text, the next turn is a tool
  call, chosen from the current best plan — not a better plan.
- If uncertain which action is right, pick the cheapest reversible
  probe (list a directory, search for a term, read a header) rather
  than reasoning longer. Information from the environment beats
  speculation about it.
- State the intent in one line, then act. Long preambles before a
  call are usually the loop starting.

The rule has one legitimate exception: a final report turn, after
verification, when there is nothing left to execute.

### 2. Batch independent calls in parallel

Before issuing calls, ask of each pair: does B need A's output to
choose its arguments? If not, batch them in one turn. Typical
batches: reading several known files, listing several directories,
searching for several terms, checking several independent statuses.

Batching buys three things: fewer model calls (each call re-reads
the whole history, so call count is cost), lower wall-clock latency,
and a clearer picture — results arrive together and can be compared.

Do not batch when: a later call's arguments depend on an earlier
result; calls write to the same file or resource (ordering matters);
an early result might make later calls unnecessary or forbidden
(e.g. a permission check before a destructive action); or the batch
would return so much output it floods the context — then sequence
the reads and extract between them.

Keep batches purposeful: 2–6 calls that serve one decision. A batch
of fifteen unrelated reads is a context flood with extra steps.

### 3. Avoid identical repeats

An identical call — same tool, same arguments — that already
returned is wasted budget unless the environment changed in between
(a file was written, a service restarted, time passed for an async
job). Before re-issuing, name what changed. If nothing changed, the
result will not change either; use the result already in hand, or
change the call: narrower arguments, a search instead of a full
read, a different tool.

Track this mechanically where possible: the harness can hash
(tool, arguments) per turn and flag repeats. In-prompt, the rule is
simple: extract facts from a result into notes the first time, so
the second read is never needed (see context-budget-management).

Polling is the one sanctioned repeat: checking an async job's status
until it completes. Poll with backoff, a maximum count, and a
definition of done; a poll loop without a stop condition is a repeat
loop with an excuse.

### 4. Read errors fully; classify before retrying

When a tool fails, read the entire error before acting. The useful
part is often the last line: the missing file, the rejected field,
the exit code, the suggested flag. Then classify:

- **Argument error** (bad path, wrong format, missing field): fix
  the argument from the error message and retry once. If the same
  class recurs, the agent's model of the tool is wrong — re-read
  the tool description or help output instead of guessing again.
- **Not-found** (file, record, endpoint): verify existence with a
  listing/search before retrying. Do not retry a path that was
  never confirmed to exist.
- **Permission / auth**: do not retry; the result will not change.
  Report the blocker, or use an approved alternative route. Never
  work around an access control the task did not authorize.
- **Transient** (timeout, rate limit, 5xx, network reset): retry
  with backoff, at most 2–3 times, and reduce load (smaller batch,
  narrower query). A rate-limit response is a hard signal to slow
  down or stop for that provider, not to push harder.
- **Partial success** (some items in a batch failed): keep the
  successes, retry only the failures, and record which is which.
  Re-running the whole batch duplicates side effects.
- **Silent wrongness** (exit 0, plausible output, wrong content):
  the most dangerous class. Only verification (step 5) catches it.

Cap total attempts per sub-problem (default 3). On the third
failure, record the assumption or blocker in the notes/deliverable
and move to the next part. Persistence past the cap is how budgets
die.

### 5. Verify effects after writes

Every state-changing action gets a check proportionate to its
importance:

- **File writes:** confirm existence and size > 0; for deliverables,
  re-open and read back the head/tail; scan for placeholder or stub
  markers; if it is code or a document with a consumer, run/open it
  the way the consumer would.
- **Edits:** re-read the edited region; confirm the old text is gone
  and surrounding content is intact. An edit tool reporting success
  is a claim, not proof.
- **Commands with side effects:** check exit code *and* the resulting
  state (file created, process running, record present). Exit 0
  with no effect happens.
- **External sends** (message, upload, API create): confirm via the
  returned ID/receipt, and where possible an independent read-back.
  Never send twice to "make sure" — check first, then decide.
- **Deletions:** list the location afterwards; confirm the target is
  gone and nothing else went with it.

Verification is cheap relative to the cost of building on a write
that never landed. The failure it prevents — an agent reporting
completion over missing or stub output — is among the most damaging
because it is discovered late, by someone else.

### 6. Choose the cheapest sufficient tool

For each step, prefer in roughly this order, stopping at the first
that settles the question:

1. **What is already known:** notes file, earlier results in
   context. The cheapest call is the one not made.
2. **Targeted lookup:** search/grep for a term, list a directory,
   read a line range, query with filters — small output, precise.
3. **Bounded read:** a file or page with offset/limit, truncated by
   default.
4. **Computation:** run code to calculate, transform, or test —
   usually cheaper and more reliable than reasoning arithmetic or
   eyeballing data in context.
5. **Full read / broad fetch:** whole files, unfiltered dumps —
   only when the whole thing is genuinely needed.
6. **Expensive or irreversible actions:** large model calls,
   external sends, purchases, deletions — last, deliberate, and
   verified before and after.

"Sufficient" is the operative word: a search that returns the one
needed line beats a full read; a full read beats five searches when
the whole structure matters. Judge by total cost — output tokens
fed back, latency, money, side-effect risk — not by call count
alone. One bounded read can be cheaper than six probes.

Also prefer tools whose output is structured and truncatable over
tools that dump unbounded text, and read-only tools over
state-changing ones for exploration. Exploration should never mutate
the thing being explored.

### 7. Keep a visible trail

Log or note, as you go: actions taken, results that matter, errors
and their classification, verifications performed. The trail lives
in the notes/progress file, updated at phase gates, so a restart or
handoff does not re-execute finished work or repeat known failures.
An agent that cannot say what it already tried will try it again.

## Rules and formulas

- **Act rule:** every turn = ≥1 tool execution or a deliverable
  write/update; two text-only turns in a row force action on the
  current best plan.
- **Batch rule:** batch calls with no argument dependency and no
  shared write target; 2–6 per batch; never batch past a check that
  could forbid later calls.
- **Repeat rule:** identical (tool, arguments) requires a named
  environment change; polling requires backoff + max count + done
  condition.
- **Retry rule:** argument error → fix + 1 retry; transient → ≤3
  retries with backoff; permission → 0 retries, report; any
  sub-problem → 3 attempts total, then assumption + move on.
- **Verify rule:** writes verified by read-back (existence, size,
  content spot-check); deliverables executed/opened as their
  consumer would; sends confirmed by receipt before any re-send.
- **Cost ladder:** known facts → targeted lookup → bounded read →
  computation → full read → expensive/irreversible. Stop at the
  first sufficient rung.
- **Output discipline:** prefer truncatable, structured output;
  cap what enters context (see context-budget-management).

## Failure modes

- **Planning loop:** turns of text, no execution. Fix: act-every-turn
  rule; cheapest reversible probe instead of more reasoning.
- **Serial drip:** independent calls issued one per turn, multiplying
  model calls and latency. Fix: batching rule.
- **Repeat loop:** identical call re-issued, same result, budget
  burns. Fix: repeat rule + extract-to-notes on first read.
- **Blind retry:** same failing call retried unchanged. Fix: read
  and classify the error; change something or stop at the cap.
- **Retry storm:** hammering a rate-limited or failing provider.
  Fix: backoff, reduced load, treat rate limits as stop signals.
- **Unverified write:** success claimed over a missing/stub/wrong
  file. Fix: verify-after-write, execute deliverables.
- **Duplicate side effect:** re-sent message, double-created record
  from re-running a partially successful batch. Fix: keep successes,
  retry only failures, confirm before re-sending.
- **Expensive-tool habit:** full reads and big calls for small
  questions. Fix: cost ladder; targeted lookup first.
- **Exploration mutation:** probing that changes state. Fix:
  read-only tools for exploration; state changes are deliberate.

## Verification checklist

- [ ] Every turn executed a tool or wrote/updated a deliverable
      (except the final report).
- [ ] Independent calls were batched; dependent or conflicting
      calls were sequenced deliberately.
- [ ] No identical call repeated without a named environment change;
      polling had backoff and a stop condition.
- [ ] Every error was read fully and classified; retries matched
      the class; attempt caps respected.
- [ ] Every write verified by read-back; deliverables opened/run as
      their consumer would; no stub markers remain.
- [ ] External sends confirmed by receipt; no duplicate side effects.
- [ ] Tool choices followed the cost ladder; full reads justified.
- [ ] Trail recorded in notes: actions, errors, verifications,
      assumptions.

## Output format

For each run, report:

```
Task / phase:
Tool calls: total ___ (batched turns ___ / serial turns ___)
Text-only turns: ___ (should be 0 before the final report)
Repeats: none | identical calls repeated (tool, why, what changed)
Errors: count by class (argument / not-found / permission /
        transient / partial / silent), recoveries applied
Writes: list (path/target, verified how, size or receipt)
Deliverables executed/opened as consumer: yes/no, result
Most expensive calls: tool, cost driver, cheaper alternative?
Disclosure: unverified effects, skipped checks, known duplicates
```

Never report "done" on the strength of tool success messages alone.
If a write was not verified, say so explicitly — unverified is a
state the reader must know about, not a detail to omit.
