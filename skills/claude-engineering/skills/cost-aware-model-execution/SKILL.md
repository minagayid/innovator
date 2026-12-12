---
name: cost-aware-model-execution
description: Use when LLM agent work runs against a token, credit, or money budget — especially free-credit or never-pay constraints — and must account tokens per phase, exploit cached-token pricing, enforce budget guards with safety buffers, apply stopping rules, route subtasks to cheaper models, and judge spend by cost per deliverable.
---

# Cost-Aware Model Execution

## Purpose

Model calls feel free one at a time and expensive in aggregate. A
long agent run re-reads its growing history on every call, so cost
compounds quadratically with turn count if nobody is watching; a
single looping phase can burn more than the rest of the task
combined; and on free-credit or never-pay budgets, overspend is not
an embarrassment — it is a hard failure that can end the work or
create a bill the user explicitly refused.

This skill makes cost a managed quantity: measured per phase,
forecast before it is spent, guarded by buffers and stopping rules,
and judged against what it produced. The aim is not the cheapest
possible run; it is a run where every unit of spend was a decision,
the budget boundary is never crossed by surprise, and the final
report can state plainly what the deliverable cost.

Core principles:

1. **Measure, or it will surprise you.** Log prompt, completion,
   and cached tokens per call; aggregate per phase.
2. **The guard fires before the limit, not at it.** Safety buffers
   absorb estimation error; the last slice of budget is reserve,
   not spending money.
3. **Never-pay means never.** Free credit only, no payment method
   added, no pay-as-you-go fallback, stop rather than exceed.
4. **Route by difficulty.** Cheap models for mechanical subtasks,
   strong models where judgement decides the outcome.
5. **Judge cost per deliverable.** Tokens spent are meaningless
   until divided by verified output produced.

## When to use

- Any agent run with a token, credit, or money cap — set by the
  user, a free tier, or common sense.
- Long or multi-phase runs (research → draft → verify → package)
  where one phase can silently consume the whole budget.
- Designing harness accounting: per-call logging, guards, alerts.
- Choosing models for a pipeline with mixed-difficulty subtasks.
- Post-run reviews: where did the budget go, what would cheaper
  routing or tighter context have saved?

Pair it with **context-budget-management** (prompt size is the main
cost driver), **agent-anti-loop-execution** (loops are the main
cost accident), and **early-draft-iteration** (a draft that exists
makes stopping safe).

## Inputs needed

- The budget: total tokens/credit/money, its source (free credit,
  subscription quota, paid cap), expiry if any, and the user's
  hard rules (never-pay, per-task cap, approval thresholds).
- Pricing: per-token rates for prompt, completion, and cached
  prompt tokens for each candidate model; free-tier limits and
  reset cadence if applicable.
- The phase plan: expected phases, rough call counts, and which
  phases are optional polish vs. essential.
- The deliverable list, so cost can be attributed to output.
- Current balance/quota state, checked — not remembered — at start.

## Method

### 1. Account tokens per call, aggregate per phase

Log every model call: timestamp, phase, model, prompt tokens,
cached prompt tokens, completion tokens, tool executions, and
whether it produced a state change (file written, decision made).
Aggregate by phase and by model. Without this log, every later step
in this skill is guesswork, and a cost overrun is discovered from
the invoice instead of the dashboard.

Read the aggregates for the classic signatures:

- **Prompt-dominated spend** (prompt ≫ completion): history is
  being re-read; fix with context discipline and caching (step 3).
- **Call-count explosion** in one phase: looping, drip-serial tool
  use, or a sub-problem past its attempt cap.
- **Zero-output spend:** calls with no tool execution and no file
  change — pure reasoning burn; the anti-loop skill's territory.
- **One phase eating the budget:** re-plan phase shares before the
  next run; consider routing or scope cuts for that phase.

### 2. Budget by phase before spending

Divide the total budget across phases up front, with reserves.
A working split for deliverable work: exploration/extraction ~20%,
drafting ~35%, improvement passes ~25%, verification/packaging/
reporting ~10–15% held as reserve, contingency ~5–10%. Adjust to
the task, but write the split down (in `PROGRESS.md` or the run
plan) so drift is visible against an intention.

Forecast a phase before starting it: expected calls × expected
prompt size × rate. If the forecast exceeds the phase share, shrink
the phase (narrower reads, cheaper model, fewer passes) before
starting — mid-phase is the worst time to discover the arithmetic.

Re-forecast at phase gates with actuals: spend so far, remaining
budget, remaining phases. If the remaining work no longer fits,
cut scope deliberately (optional polish first) rather than letting
the guard cut it arbitrarily.

### 3. Exploit cached-token pricing

Providers typically bill cached prompt tokens at a steep discount,
and cache hits require byte-identical prompt prefixes. Cost-aware
execution therefore includes prompt composition (detailed in
context-budget-management): stable content first, volatile content
last, no timestamps or counters early, append rather than edit,
batch prefix changes into single calls.

Track the cached share of prompt tokens per phase. A healthy long
run shows it high and rising; a sudden drop marks a prefix change —
find what changed. When comparing models or harnesses, compare
*effective* cost with realistic cache shares, not headline rates:
a pricier model with a stable prefix can cost less than a cheap
model whose prompt thrashes.

Also count what caching cannot save: completion tokens are never
cached, so verbose reasoning and over-long outputs are full price.
Ask for concise outputs where the deliverable allows; cap
completion length per call type.

### 4. Enforce budget guards with safety buffers

Guards are mechanical checks in the harness or run script, not
intentions in a prompt. Layer them:

- **Soft guard (phase share exceeded):** warn, re-forecast, require
  a deliberate decision to continue, cut scope, or reroute.
- **Hard guard (total budget minus buffer reached):** stop the
  phase/run with best-so-far deliverable and explicit disclosure.
  The buffer — working default **10–15% of total, or a fixed floor**
  (e.g. stop while ~$25 of credit remains, if that is the user's
  rule) — absorbs estimation error, in-flight calls, and price
  surprises. Spending into the buffer requires the user's explicit
  say-so, in advance.
- **Rate guard:** spend velocity alarm — e.g. budget burn per
  15 minutes far above plan means a loop, not progress; pause and
  inspect before continuing.
- **Per-call guard:** a single call whose prompt exceeds a set
  ceiling is shrunk or refused before sending; one giant call
  should never be a material fraction of the budget.

Verify the guard actually fires: test it with a tiny artificial
budget before trusting it on a real run. An untested guard is a
comment, not a control.

### 5. Apply stopping rules without negotiation

Decide stopping rules before the run, when judgement is calm:

- Hard guard reached → stop, package best-so-far, disclose.
- Phase share exceeded by a set factor (e.g. 1.5x) without the
  phase's exit criterion met → stop the phase, record assumption/
  blocker, move on or end.
- No state change for a set number of consecutive calls → treat as
  loop; correct once, escalate once, then stop (anti-loop ladder).
- Marginal pass value below marginal cost: improvement passes stop
  when they stop changing decisions or scores (early-draft rules).

Stopping is safe only because a complete draft exists early and
checkpoints preserve best-so-far. Cost discipline and draft-first
discipline are one system: the draft makes stopping cheap, the
guard makes it timely.

### 6. Route subtasks to the cheapest sufficient model

Classify subtasks by what decides success:

- **Mechanical** (formatting, extraction to a schema, renaming,
  summarising bounded text, first-pass classification, boilerplate
  code): cheapest capable model, often a small/fast tier.
- **Judgement** (design decisions, ambiguous trade-offs, final
  review, anything whose error is expensive to detect): strongest
  model the budget allows.
- **Verification:** a model at least as capable as the producer for
  the checks that matter; cheap verification that misses errors is
  false economy. Mechanical checks (tests, linters, schema
  validation, arithmetic in code) beat any model — use tools first.

Route deliberately and log the routing, so quality problems can be
traced to a tier. Escalate on evidence: if the cheap tier fails a
subtask twice, promote that subtask rather than retrying cheaply
forever — three cheap failures usually cost more than one strong
success, in tokens and in time. Conversely, if the strong tier is
doing work the cheap tier demonstrably handles, demote it next run
and bank the difference.

Mind switching costs: a different model may not share the prompt
cache, so per-call routing that thrashes the prefix can erase the
saving. Route by phase or by stable subtask stream where possible.

### 7. Never-pay / free-credit discipline

When the rule is never pay — free tiers and trial credit only —
treat it as a hard constraint, not a preference:

- Confirm the funding state before starting: credit balance,
  expiry, what happens at zero (stop vs. auto-bill). If zero means
  billing and no payment method is on file, confirm that too; if a
  payment method exists, the guard buffer becomes critical.
- Never add a payment method, upgrade a plan, or enable
  pay-as-you-go to keep a run alive. The run stops; the user
  decides.
- Prefer free quotas deliberately: schedule heavy work inside
  quota windows, use free-tier models where sufficient, and let
  quota resets — not money — pace optional work.
- Watch expiry: credit that expires unused is waste, but rushing
  low-value spend to beat expiry is also waste. Plan valuable work
  into the window; let the remainder lapse.
- Report balance and payable amount at every status update, in the
  user's terms ("credit left: X; payable: $0.00"), so trust is
  maintained by numbers, not assurances.

### 8. Judge by cost per deliverable

Close the run with unit economics: total cost (tokens and money/
credit), cost per deliverable, cost per phase, cached share, and
the cost of waste (loop calls, retries, discarded passes) named
separately. Compare against the plan and the previous run. The
questions that improve the next run: which phase overran and why,
what routing change saves most, what context fix cuts prompt
re-reads, and whether the deliverable was worth its cost at all —
sometimes the right answer is a smaller deliverable, honestly
scoped, rather than a cheaper way to produce an oversized one.

## Rules and formulas

- **Per-call log:** phase, model, prompt / cached / completion
  tokens, tool executions, state change yes/no. No log, no claims.
- **Effective call cost:** `(prompt − cached) × rate_prompt +
  cached × rate_cached + completion × rate_completion`.
- **Phase split (starting point):** explore 20% / draft 35% /
  improve 25% / verify+package 10–15% reserve / contingency 5–10%.
- **Hard guard:** stop at `budget − buffer`; buffer = max(10–15%
  of budget, user-set floor). Buffer spend needs prior user approval.
- **Rate guard:** alarm when burn per interval exceeds ~2x plan;
  inspect for loops before continuing.
- **Per-call ceiling:** no single prompt above a set token ceiling
  (and never a material fraction of total budget) without shrinking.
- **Routing rule:** cheapest tier that demonstrably succeeds;
  promote after 2 failures; mechanical checks via tools before models.
- **Never-pay rule:** free credit/quota only; no payment method, no
  upgrade, no pay-as-you-go; stop rather than exceed; report
  balance + payable at each update.
- **Unit cost:** report cost per verified deliverable, waste named
  separately.

## Failure modes

- **Quadratic history burn:** every call re-reads a growing prompt;
  cost explodes late in the run. Fix: context caps, offloading,
  cache-stable prefixes.
- **Loop burn:** a stalled phase consumes the budget with zero
  output. Fix: rate guard + anti-loop detection + stopping rules.
- **Guard at the limit:** no buffer, estimation error crosses into
  billing. Fix: buffer + tested hard guard.
- **Cache thrash:** volatile early prompt bytes zero the cache;
  effective price multiplies. Fix: stable-first composition,
  cached-share monitoring.
- **Strong-model habit:** top tier used for mechanical work. Fix:
  routing by difficulty, logged and reviewed.
- **Cheap-model false economy:** repeated cheap failures, or cheap
  verification missing real errors. Fix: promote after 2 failures;
  verify with tools/strong tier where errors are costly.
- **Reserve raid:** polish passes spend the verification reserve;
  final checks skipped. Fix: reserve is guard-protected.
- **Free-credit surprise:** auto-bill at zero, expired credit,
  forgotten quota reset. Fix: confirm funding state up front,
  report balance + payable every update.
- **Unattributed spend:** total known, phases unknown, nothing
  learned. Fix: per-phase accounting and cost-per-deliverable close.

## Verification checklist

- [ ] Budget, source, expiry, and hard rules (never-pay?) confirmed
      from current state, not memory.
- [ ] Pricing known for prompt / cached / completion per model used.
- [ ] Phase budget split written down, with verification reserve
      and contingency.
- [ ] Per-call logging on; per-phase aggregates reviewed at gates.
- [ ] Cached share tracked; prefix composition stable-first.
- [ ] Soft, hard (with buffer), rate, and per-call guards set —
      and the hard guard tested with an artificial budget.
- [ ] Stopping rules defined before the run and honoured.
- [ ] Routing by difficulty, logged; promotions after repeated
      cheap failures.
- [ ] No payment method added, no upgrade, no pay-as-you-go;
      balance + payable reported.
- [ ] Close-out: cost per deliverable, waste named, lessons recorded.

## Output format

For each run, report:

```
Task / phase:
Budget: total ___ (source: free credit / quota / paid cap),
        buffer ___, expiry ___
Spend: total ___ (prompt ___ / cached ___ / completion ___ tokens;
       money/credit ___; payable ___)
By phase: explore ___ / draft ___ / improve ___ / verify ___
By model: tier, calls, cost, subtasks routed
Cached share of prompt tokens: ___%
Guards: soft/hard/rate events, actions taken
Waste: loop/retry/discarded spend ___, cause
Deliverables verified: list; cost per deliverable ___
Remaining budget / credit balance: ___; payable: ___
Disclosure: overruns, buffer use, unverified output, scope cuts
```

Never report spend as a bare total. The reader needs the phase
split, the payable amount, and the cost per verified deliverable —
and if a guard stopped the run, that fact leads the report.
