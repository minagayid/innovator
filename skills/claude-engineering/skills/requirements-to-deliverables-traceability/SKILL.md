---
name: requirements-to-deliverables-traceability
description: Use when a brief, specification, rubric, or requirement list must be turned into a set of deliverable files and sections with nothing missed and nothing wasted; covers requirement IDs, compliance matrices, mapping requirements to evidence pointers, gap-closure loops, and the twin checks of no uncovered requirements and no orphan deliverables.
---

# Requirements-to-Deliverables Traceability

## Purpose

Work fails in two quiet ways: a requirement nobody covered, discovered
at review when it is too late to fix cheaply; and a deliverable nobody
asked for, consuming effort that a real requirement needed. Both come
from the same root cause — the brief lives in one document, the work
lives in another, and the mapping between them lives in someone's head.

This skill makes the mapping explicit and mechanical. Every
requirement gets an ID, every deliverable section points back to the
requirements it satisfies, and a compliance matrix shows, at a glance,
what is covered, what is partial, and what is missing. Gaps are then
closed in deliberate loops, not by hope. The matrix is a working
instrument from day one, not a form filled in at the end to look
organised — by the end, it should already be true.

Core principles:

1. **If it is not in the matrix, it is not tracked.** Requirements
   remembered informally are requirements that get dropped.
2. **Coverage means evidence, not intention.** A requirement is covered
   when a specific file and section contains checkable content for it,
   not when someone plans to write it.
3. **Every deliverable must earn its place.** Content that maps to no
   requirement is either deleted, justified as supporting evidence, or
   a sign a requirement was missed in extraction.
4. **Ambiguity is recorded, not resolved silently.** Where the brief
   is unclear, the interpretation chosen is written next to the
   requirement so a reviewer can challenge the interpretation, not
   just the output.
5. **The matrix is updated when the work changes**, in the same step —
   a stale matrix is worse than none, because it certifies falsely.

## When to use

- Starting any task governed by a brief, specification, terms of
  reference, request for proposals, marking rubric, or acceptance list.
- Multi-file deliverables: report + drawings + calculations + data,
  where requirements scatter across files.
- Handing work between people or agents, so the receiver can see what
  is done, partial, and untouched without re-reading everything.
- Pre-submission or pre-review audits: proving completeness before a
  grader, client, or regulator finds the gap.
- Scoping effort: deciding what to build first by requirement weight,
  dependency, and risk.

Pair it with **calculation-verification-workflow** (the numbers inside
the mapped sections are right) and **submission-rubric-optimization**
(weighting effort by points when the requirement list is a rubric).
This skill guarantees the right things exist; those guarantee quality.

## Inputs needed

- The governing document(s): brief, spec, rubric, contract clauses,
  acceptance criteria — the authoritative version, with its date or
  version noted. If several documents govern, note precedence.
- The deliverable list as currently planned: file names, formats, and
  intended sections, even if provisional.
- Constraints that act as requirements: format rules, page/word
  limits, file naming, deadlines, standards to comply with, things
  explicitly excluded.
- Who judges coverage and how: automated checks, human review,
  rubric points, contractual acceptance tests.
- Any prior matrix, checklist, or partial mapping to build on rather
  than restart.

## Method

### 1. Extract requirements atomically

Read the governing document once, slowly, and split it into atomic
requirements — one obligation per row:

- Split compound sentences. "Provide X and Y, in format Z" is three
  requirements, because each can pass or fail independently.
- Capture implicit requirements: format, naming, units, language,
  limits, standards referenced, exclusions ("do not include…").
  Exclusions are requirements too; violating one fails the same way.
- Capture quantitative thresholds exactly as written ("at least",
  "no more than", ranges, tolerances). Do not paraphrase numbers.
- Note the source location for each (section, page, clause) so any
  row can be traced back to the governing text in seconds.
- Mark interpretation where the text is ambiguous: what you take it
  to mean, and what alternative reading exists. Flag high-risk
  ambiguities for clarification instead of guessing quietly.

Extraction quality decides everything downstream. A requirement
missed here is invisible to every later check.

### 2. Assign stable IDs

Give each requirement a short, stable identifier and never reuse or
renumber IDs once work references them:

- Prefix by category: `REQ-F` functional, `REQ-D` deliverable/format,
  `REQ-Q` quality/performance, `REQ-C` constraint/exclusion — or by
  source section if that is how reviewers navigate.
- Sequential numbers within category: `REQ-F-01`, `REQ-F-02`, …
- If a requirement splits later, keep the parent ID and add suffixes
  (`REQ-F-04a`, `REQ-F-04b`) so existing references stay valid.
- If a requirement is withdrawn, mark it `withdrawn` with the reason;
  do not delete the row. Deletion erases the audit trail.

### 3. Map requirements to deliverables

For each requirement, record where it will be satisfied:

- **Deliverable:** exact file name (or planned file name).
- **Location:** section heading, sheet, page range, drawing number,
  or function/module — specific enough that a reviewer lands on the
  evidence in under a minute.
- **Evidence type:** calculation, drawing, table, test result,
  statement, dataset. Naming the type forces the question "what
  would prove this?" before writing begins.
- **Owner / status:** who or what produces it, and its state
  (not started, drafted, complete, verified).

Many-to-many is normal: one section may satisfy several requirements;
one requirement may need evidence in two files. Record all links;
do not force a tidy one-to-one that misrepresents the work.

### 4. Build the compliance matrix

The matrix is the single source of truth. Minimum columns:

| ID | Requirement (short) | Source | Deliverable | Location | Evidence | Status |
|---|---|---|---|---|---|---|
| REQ-F-01 | … | Brief §3.2 | report.pdf | §4.1, Table 2 | Margin table | Verified |
| REQ-D-02 | … | Brief §6 | data.xlsx | Sheet `inputs` | Dataset | Drafted |

Keep it in a file that lives with the deliverables (`TRACEABILITY.md`,
a spreadsheet, or a table in the main document's appendix if the
audience benefits). A matrix only in chat or memory does not exist
for the next person, agent, or session.

Status vocabulary, used strictly:

- **Not started** — mapped, no content yet.
- **Drafted** — content exists, not yet checked against the requirement.
- **Complete** — content satisfies the requirement as interpreted.
- **Verified** — independently checked (recomputed, re-read against
  source text, tested) by a route other than the author's say-so.
- **Partial** — some aspect covered; the gap is named in the row.
- **Blocked / waived** — cannot or need not be met; reason and
  authority recorded. Never silently drop to this state.

### 5. Run the twin orphan checks

Two mechanical passes, repeated at every milestone:

- **Uncovered requirements:** filter the matrix for rows with no
  deliverable, no location, or status below complete. Each is either
  scheduled, escalated, or explicitly waived — none left ambiguous.
- **Orphan deliverables:** list every file and major section, and
  confirm each maps to at least one requirement. An orphan is
  deleted, merged, justified in writing as supporting context, or —
  importantly — investigated as a possible missed requirement.
  Orphans often reveal extraction gaps: someone built it because
  the brief implied it somewhere you did not capture.

Also check the reverse of exclusions: content that a constraint
forbids (wrong format, prohibited claim, out-of-scope section)
is a defect even if it is excellent work.

### 6. Close gaps in loops

Work the uncovered/partial list deliberately:

1. Sort gaps by consequence: mandatory vs scored vs nice-to-have;
   dependencies first (a requirement whose evidence feeds others).
2. For each gap, decide: produce the evidence, strengthen partial
   evidence, seek clarification, or request a waiver. Record the
   decision in the row.
3. Produce or fix the content, update the evidence pointer to the
   real location (headings move during drafting — pointers rot).
4. Re-run the twin checks. New content creates new orphans and
   sometimes new implied requirements; the loop ends when both
   checks come back clean, not when effort runs out.
5. Verify a sample of "complete" rows against the source text
   verbatim. Status inflation — marking drafted work complete — is
   the matrix equivalent of a false test pass.

Time-box each loop and report remaining gaps honestly. A short,
accurate gap list beats a matrix massaged to all-green.

### 7. Maintain through change

- When the brief changes, diff it against the extraction: new
  requirements get new IDs, changed ones get a revision note and
  their status reset to drafted until re-checked, withdrawn ones
  are marked, not deleted.
- When deliverables restructure, update location pointers in the
  same edit. Broken pointers destroy reviewer trust in the matrix.
- At submission, freeze a copy of the matrix with the deliverables
  so the judged state is reconstructable later.

## Rules and conventions

| Rule | Convention |
|---|---|
| One obligation per row | Split compounds; each row pass/fail alone |
| IDs stable | Never renumber/reuse; split with suffixes |
| Evidence pointer | File + section/sheet/page; findable in <1 min |
| Coverage claim | Only with checkable content in place |
| Status honesty | Drafted ≠ complete ≠ verified |
| Orphan rule | Every section maps to ≥1 requirement or is cut/justified |
| Exclusion rule | Forbidden content is a defect, however good |
| Change rule | Brief change → matrix diff same day; pointers updated with edits |

Working defaults: extract before drafting anything substantial;
first matrix within the first working session; twin checks at every
milestone and before any submission; verify at least the mandatory
rows by re-reading source text, not from memory of it.

## Failure modes

- **Extraction miss:** a requirement buried in a footnote, appendix,
  or referenced standard never enters the matrix, so no check ever
  flags it. Fix: slow first read, implicit-requirement sweep,
  orphan investigation.
- **Compound rows:** "design and cost the system" marked complete
  when only the design exists. Fix: atomic split at extraction.
- **Pointer rot:** sections renumbered, matrix still cites old
  locations; reviewer finds nothing and discounts everything.
  Fix: update pointers in the same edit as restructuring.
- **Status inflation:** rows marked complete on intention or draft.
  Fix: strict status vocabulary, sample verification against source.
- **Matrix as decoration:** built at the end from the finished work,
  so it can only confirm, never catch. Fix: matrix first, maintained live.
- **Silent interpretation:** ambiguous requirement resolved by guess,
  discovered wrong at review. Fix: interpretation recorded in-row,
  high-risk items clarified early.
- **Orphan bloat:** unrequested sections consuming pages, words, and
  reviewer patience. Fix: orphan check with delete/justify discipline.
- **Waiver drift:** requirements quietly abandoned without authority
  or record. Fix: blocked/waived status requires reason + authority.

## Verification checklist

- [ ] Governing document(s) identified with version/date; precedence
      noted where several apply.
- [ ] Requirements extracted atomically, including implicit format,
      limit, standard, and exclusion requirements; numbers verbatim.
- [ ] Every requirement has a stable ID and a source location;
      ambiguities carry a recorded interpretation.
- [ ] Every requirement maps to deliverable + location + evidence
      type, or is explicitly blocked/waived with reason.
- [ ] Compliance matrix saved as a file with the deliverables;
      statuses use the strict vocabulary.
- [ ] Uncovered-requirement check run: zero rows unmapped or below
      complete without a scheduled action.
- [ ] Orphan-deliverable check run: every file/section maps to a
      requirement or is cut/justified; exclusions checked.
- [ ] Gap-closure loop run to clean or remaining gaps reported
      honestly with consequence ranking.
- [ ] Sample of complete/verified rows re-checked against source
      text verbatim; evidence pointers spot-tested for findability.
- [ ] Matrix frozen with the submitted deliverable set.

## Output format

```
Governing document(s): name, version/date, precedence
Requirements extracted: N total (by category), M ambiguous (IDs)
Matrix location: file path
Coverage: verified a / complete b / drafted c / partial d /
  not started e / blocked-waived f (with reasons)
Uncovered requirements: IDs + planned closure or waiver
Orphan deliverables: sections/files + delete/justify decision
Interpretations recorded: ID → reading chosen, alternative
Gap-closure loops run: count, what closed, what remains
Disclosure: requirements at risk, clarifications outstanding
```

Never report "all requirements covered" without the matrix counts
behind it. If rows remain partial or blocked, they are the headline
of the report, not a footnote.
