---
name: context-budget-management
description: Use when an LLM agent works with large files, long tool histories, or many turns and must keep prompts within a token budget without losing the facts that matter; covers sizing and clipping tool results, middle-truncation, history trimming, notes-file offloading, summarization triggers, per-call prompt budgeting, and cached-prefix stability.
---

# Context Budget Management

## Purpose

Context is a budget, not a warehouse. Every character fed back to the
model is re-read — and usually re-billed — on every subsequent call,
competes for attention with the instructions that actually matter,
and pushes the agent toward the failure mode where it keeps analysing
a huge history instead of acting. Most "the agent got worse over a
long task" complaints are context problems wearing a model costume:
the prompt grew until the task description, the constraints, and the
recent state were a small fraction of what the model saw.

This skill treats the prompt as an engineered artifact with a size
limit, a composition, and a maintenance schedule. The goal is not
the smallest possible prompt; it is a prompt where every block earns
its place, where large source material lives on disk and is consulted
by targeted re-reads, and where the stable prefix stays byte-identical
so provider caching can do its work.

Core principles:

1. **Disk is memory; context is working set.** Files hold everything.
   The prompt holds only what the next few decisions need.
2. **Extract once, then work from the extract.** A large input is read
   once or twice, distilled into a short notes file, and never pasted
   whole into history again.
3. **Truncate visibly, never silently.** The model must know material
   was clipped, how much, and how to get the rest.
4. **Trim oldest first, protect the anchors.** The task statement,
   constraints, plan, and latest state survive; stale tool output is
   the first to go.
5. **Stability is money.** A byte-identical prefix is cacheable; a
   prefix that changes every call is billed at full price every call.

## When to use

- Agent tasks over large inputs: specifications, codebases, datasets,
  logs, drawings-as-text, long documents, API dumps.
- Any run expected to exceed ~20 model calls, where history growth
  compounds.
- Harness design: deciding tool-result caps, history caps, and what
  the system prompt contains.
- Debugging a run that degraded, slowed, or became expensive mid-task.
- Cost reviews where prompt tokens dominate completion tokens.

Pair it with **agent-anti-loop-execution** (what to do when context
blow-up has already stalled the agent) and
**cost-aware-model-execution** (what the tokens cost and when to
stop). This skill prevents the blow-up; those two handle the
consequences.

## Inputs needed

- The model's context window and the provider's pricing for fresh vs.
  cached prompt tokens.
- The input inventory: file names, sizes, formats, and — crucially —
  which values must be extracted from each, decided before reading.
- The deliverable list and output directory, so extracts and notes
  have a durable home.
- A per-task token or cost budget, if one exists, to size the caps.
- The tool surface: does the read tool support offset/limit, search,
  or line ranges? If not, wrapping it is part of this skill's work.

## Method

### 1. Size everything before reading anything

Inventory first, read second. List files with sizes; estimate tokens
at roughly 4 characters per token for English prose, 3 for code and
dense numeric tables. A 400 KB log is ~100k tokens — that single fact
should decide the reading strategy before any of it enters context.

For each large input, write down the extraction target first: "from
spec.pdf: design pressures, material grades, the three tables in
section 7." An agent that knows what it is looking for reads
surgically; an agent told to "read the spec" reads everything and
keeps it all.

### 2. Clip tool results at the boundary

Cap a single tool result fed back to the model. Working defaults:
**12,000 characters** for a routine result, up to ~30,000 for a
deliberately requested large read, never unbounded. The cap is
enforced by the harness/tool wrapper, not by asking the model to be
brief — the model cannot un-see what it was fed.

Use **middle-truncation**: keep the head and the tail, cut the middle.
Heads carry titles, headers, schemas, first rows, and setup; tails
carry totals, conclusions, final errors, and exit status. The middle
of a long output is usually repetition. A 60/40 head/tail split is a
good default; for logs, favour the tail (the last error matters
most); for documents, favour the head.

Always insert a visible marker stating what was removed and how to
retrieve it, for example:

```
[... 84,213 characters truncated from the middle; full output saved
to run-log.txt — re-read with offset/limit or search for a pattern ...]
```

Silent truncation is a correctness hazard: the model reasons as if
it saw everything and invents the missing middle. The marker converts
a hidden gap into a known unknown it can act on.

### 3. Offload to a notes file, then drop the source

After reading a large input, immediately write the extracted facts —
values, decisions, file locations, open questions — into a short
notes file (`notes.md` or `PROGRESS.md`) in the working directory.
Then treat the source as closed: subsequent turns work from the
notes, and the source is re-opened only for a targeted lookup
(search for a term, read a line range), never re-read whole.

The notes file is the agent's durable memory. It survives context
trimming, summarization, restarts, and handoffs to another agent.
Keep it structured: facts with their source location (file + section
or line), decisions with their rationale in one line, assumptions
flagged as assumptions, and a "still needed" list. A notes file that
mixes verified facts with guesses, unlabelled, is worse than none.

Rule of thumb: if a fact will be needed more than twice, it belongs
in the notes file, not in repeated re-reads.

### 4. Trim history oldest-first, with protected anchors

Cap accumulated tool history in the prompt. Working default:
**240,000 characters** (~60k tokens) for a large-window model; scale
to at most half the context window so the model always has room to
reason and reply. When the cap is exceeded, prune in this order:

1. Oldest tool results first — their extracts should already be in
   the notes file; if they are not, extract before pruning.
2. Superseded drafts and stale file versions (keep the latest).
3. Verbose reasoning from early turns (keep decisions, drop debate).

Never prune: the system prompt, the original task statement, hard
constraints (budgets, formats, prohibitions), the current plan, the
notes-file summary, and the most recent few tool results. These are
the anchors; an agent that loses its constraints mid-task will
violate them confidently.

Prune in chunks, not drips: removing one small result per call
changes the prompt prefix every call and destroys cache reuse (see
step 7). Prefer trimming to ~70% of cap in one operation, then
letting history grow back to the cap before trimming again.

### 5. Summarize on triggers, not on vibes

Summarization replaces a span of history with a compact digest. It is
lossy, so it is a deliberate act with triggers:

- History crosses the cap and pruning tool results is not enough.
- A phase completes (research done, draft written) and its detail is
  no longer needed — only its conclusions are.
- The task hands off to a fresh agent or a fresh session.
- Prompt cost per call has grown to dominate the budget.

A good summary preserves, in order: the goal and constraints;
decisions made and why; verified facts with sources; current state
of each deliverable (path, completeness); open questions and
assumptions; and exact identifiers (file names, values, version
numbers) copied character-for-character. It drops: exploration paths
that led nowhere (one line: "tried X, failed because Y"), raw tool
output, and reasoning that produced no decision.

Summarize into the notes file first, then let the prompt carry the
summary. If the summary is wrong, the notes file is where it gets
corrected — and a summary that exists only inside one prompt dies
with that prompt.

Never summarize away numbers the deliverable depends on. If a value
matters, it goes in the notes file verbatim with its source, and the
summary points at it.

### 6. Budget each call before making it

Estimate the prompt before sending: system + task + history + new
tool results. If a single call's prompt would exceed the planned
share of the task budget, shrink first — clip the new result harder,
trim history, or split the work — rather than sending and hoping.

Watch the ratio, not just the total. When prompt tokens per call are
10–50x completion tokens, the agent is mostly re-reading its own
history. That is the signature of missing offloading: facts that
should live in a notes file are being carried in context instead.

Reserve headroom for the reply: a prompt that fills 98% of the
window leaves no room for a useful completion and invites cut-off
output. Working rule: prompt ≤ 75% of window for routine calls.

### 7. Keep the cached prefix stable

Most providers cache the longest common prefix of consecutive prompts
and bill cached tokens at a steep discount. Cache hits require
**byte-identical** prefixes, so composition order matters:

- Put the most stable content first: system prompt, tool definitions,
  task statement, constraints, reference material that never changes.
- Put volatile content last: latest tool results, current state,
  timestamps, anything that changes per call.
- Never embed per-call values (clock time, random IDs, call counters)
  in the early prompt; one changed byte invalidates everything after
  it.
- Append rather than edit: growing history at the end preserves the
  prefix; rewriting an early block forfeits the cache for the whole
  prompt.
- Batch necessary prefix changes (a trim, a summary swap) into one
  call, accepting one cache miss, instead of dribbling changes.

Measure it: log cached vs. fresh prompt tokens per call. A healthy
long run shows a high and rising cached share; a flat zero means
something volatile sits near the front — find it.

## Rules and formulas

- **Token estimate:** `tokens ≈ chars / 4` (prose), `chars / 3`
  (code, tables, logs). Estimate before reading; verify against the
  provider's reported usage after the first calls and recalibrate.
- **Single-result cap:** 12,000 chars routine; 30,000 max deliberate.
  Anything larger is saved to a file and read by ranges.
- **History cap:** ≤ min(240,000 chars, 50% of window in chars).
  Trim to ~70% of cap when triggered.
- **Middle-truncation split:** 60% head / 40% tail default; logs
  25/75; documents 75/25. Marker always states chars removed and
  the retrieval route.
- **Prompt ceiling per call:** ≤ 75% of context window, leaving room
  for reasoning + completion.
- **Re-read rule:** a large file is read whole at most twice per
  task; after that, targeted ranges/search only, facts from notes.
- **Cache discipline:** stable-first ordering; no volatile bytes in
  the first 90% of the prompt; prefix changes batched.
- **Notes rule:** any fact needed 3+ times lives in the notes file
  with its source location, not in carried history.

## Failure modes

- **Context blow-up stall:** history grows until the agent analyses
  instead of acting. Cause: unbounded tool results, no offloading.
  Fix: caps at the boundary (step 2) + notes file (step 3).
- **Silent truncation:** clipped output with no marker; the model
  invents the missing middle. Fix: visible marker + retrieval route.
- **Anchor loss:** trimming removes the constraints or task statement;
  the agent drifts or violates a hard rule. Fix: protected-anchor
  list, enforced by the harness, not the model's memory.
- **Summary drift:** each summarization paraphrases the last, values
  mutate, identifiers corrupt. Fix: summarize from source notes,
  copy identifiers verbatim, keep numbers out of prose summaries.
- **Cache thrash:** timestamps or edited early blocks zero the cache
  every call; cost multiplies. Fix: stable-first ordering, batched
  prefix changes, cached-token logging.
- **Re-read loop:** the same large file read whole every few turns.
  Fix: extract-once rule; count reads per file and refuse repeats.
- **Notes rot:** the notes file is written once and never updated, so
  the agent trusts stale facts. Fix: update notes at every phase
  gate and whenever an assumption changes; date or version entries.
- **Over-trimming:** caps so tight the agent re-reads constantly to
  recover pruned facts, spending more than it saves. Fix: raise caps
  or improve extracts; measure re-reads as the signal.

## Verification checklist

- [ ] Input inventory done: sizes known, extraction targets written
      before any large read.
- [ ] Tool results capped by the harness; truncation uses
      middle-truncation with a visible marker and retrieval route.
- [ ] Notes file exists, structured (facts+sources, decisions,
      assumptions, open items), and updated at phase gates.
- [ ] History cap set; trimming is oldest-first with protected
      anchors; trims happen in chunks, not drips.
- [ ] Summarization triggers defined; summaries preserve constraints,
      decisions, state, and verbatim identifiers.
- [ ] Per-call prompt estimated; prompt ≤ 75% of window; prompt/
      completion ratio watched.
- [ ] Prompt ordered stable-first; no volatile bytes early; cached
      vs. fresh tokens logged per call and cache share healthy.
- [ ] No large file read whole more than twice; re-reads are targeted.

## Output format

For each run or harness review, report:

```
Task / phase:
Context window / model:
Caps: single result ___ chars; history ___ chars; prompt ceiling ___
Largest inputs (file, size, extraction target, reads so far):
Notes file: path, last updated, sections present
Truncations applied: count, largest clipped (chars removed)
Trims / summaries: when, what span, what was preserved
Per-call prompt: typical / max tokens; prompt:completion ratio
Cache: cached share of prompt tokens (recent calls), prefix issues
Disclosure: any fact known to be lost, stale, or unverified
```

Never report "context is fine" without the caps and the cache share.
If a trim or summary dropped something the deliverable depends on,
say so in the first line and name the recovery route.
