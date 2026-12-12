---
name: eor-review-corrections
description: Use when managing Engineer of Record review and correction cycles — comment logs, resubmittals, delegated design, shop-drawing review, and closing authority or peer-review comments without losing traceability.
---

# EOR Review & Correction Cycles

## Purpose

Run review-and-correction cycles so that every comment from the Engineer
of Record (EOR), authority, peer reviewer, or client is answered with a
traceable change or a reasoned rebuttal, resubmitted cleanly, and closed
only on evidence. The EOR is the licensed engineer professionally
responsible for the design; others (contractors, fabricators, delegated
designers, reviewers) work within that responsibility structure, and
confusing who owns which decision is how unsafe or unbuildable work
gets approved by accident.

This skill covers design-development / construction-document review,
permit correction cycles, shop-drawing and submittal review,
delegated-design review, RFI responses that change design, and
field-change review. It is a process and traceability method; it does
not confer licensure, seal documents, or replace the EOR's judgement.

Consult the project contract and jurisdiction rules first: who is EOR
for each discipline, sealing / signing requirements, delegated-design
rules, authority correction procedures, and standard contract families
(e.g. AIA / EJCDC style documents in the US, or local equivalents)
for submittal and RFI procedure. Apply the contract as written; where
it is silent, propose the procedure in this skill in writing.

## When to use

- Receiving authority / plan-check correction comments and preparing a
  resubmittal.
- EOR review of shop drawings, fabrication drawings, delegated-design
  calculations, product submittals, and test reports.
- Peer review or value-engineering review where comments must be
  dispositioned without diluting design responsibility.
- Coordinating multi-discipline comments (structural, civil, MEP,
  architectural, geotechnical) into one correction cycle.
- Auditing whether a correction cycle actually closed comments or
  merely replied to them.
- Setting up comment-log discipline for an invention / prototype that
  will face external technical review.

Do not use to: stamp or seal work, direct a contractor's means and
methods, approve a substitution beyond delegated authority, or close a
life-safety comment on verbal assurance. Escalate those to the EOR /
authority as applicable.

## Inputs needed

### Responsibility map

- EOR per discipline, licence jurisdiction, seal / signature requirements,
  and who may respond to which comment class.
- Delegated-design scope: elements designed by contractor's engineer
  (e.g. connections, shoring, curtain wall, fire protection layout),
  performance criteria they must meet, and EOR review limits.
- Reviewers: authority, peer reviewer, client, insurer, commissioning
  agent — with their authority (must-comply vs. advisory).
- Contract procedure: submittal stamps / action codes, review periods,
  resubmittal rules, RFI procedure, change-order route for cost / time
  impacts.

### Documents under review

- Issued set with revision IDs: drawings, specifications, calculations,
  reports (geotechnical, survey, energy, fire), and their transmittals.
- Comment source documents verbatim: correction list, redlines, review
  letter, marked PDFs — preserved unedited as received.
- Previous cycles: prior comment logs, responses, resubmittals, and
  which comments were closed, carried, or reopened.
- Governing codes and standards with editions, as cited in the design;
  local amendments.

### Programme constraints

- Resubmittal deadlines, permit expiry, procurement / fabrication dates
  affected, long-lead items, construction sequence hold points.
- Cost / time impact route: which corrections are design development,
  which are scope change, who decides.

If responsibility or code edition is unclear, resolve that first;
answering comments against the wrong code or by the wrong party wastes
the cycle.

## Method

1. **Register the cycle.** Assign a cycle ID (e.g. permit correction 1,
   shop-drawing review round 2), record documents and revisions under
   review, comment source, date received, response due date, and EOR /
   reviewer identities. Archive comment source exactly as received.

2. **Transcribe comments into a log, one row per comment.** Fields:
   comment ID (reviewer's ID plus internal sequence), discipline,
   sheet / specification / calculation reference, comment text verbatim,
   category (code, coordination, completeness, constructability,
   advisory), severity (must-fix for permit / safety, must-fix for
   construction, advisory), owner, due date, status. Never paraphrase
   a comment into something easier to answer.

3. **Triage before responding.** Group duplicates, split compound
   comments into separately closable items, flag comments that conflict
   with each other or with governing code, and identify comments that
   imply scope / cost / time change for the change-order route. EOR
   confirms triage for their discipline.

4. **Assign each comment a disposition type.**
   - *Accept and revise* — document will change as requested.
   - *Accept in principle, revise differently* — intent met by another
     means; explain equivalence.
   - *Clarify* — design already complies; point to exact sheet / detail /
     calculation line proving it, and improve annotation if it misled.
   - *Rebut with evidence* — comment is incorrect under governing code /
     facts; cite code section (paraphrased, with edition), calculation,
     or test evidence. Rebuttal is a technical argument, not a preference.
   - *Defer to defined stage* — legitimately resolved later (e.g. shop
     drawing, delegated design); state stage, criteria, and hold point
     preventing construction before resolution.
   - *Scope change* — requires client / authority decision and commercial
     route before design change.

5. **Make the change in the native document, then cloud / tag it.**
   Revise drawings, specifications, and calculations together; a drawing
   change that contradicts an unrevised specification creates the next
   comment. Use the project revision convention (clouds, deltas,
   revision table) and update sheet register / transmittal. See the
   site-sheet revision control skill for drawing mechanics.

6. **Write the response to stand alone.** Per comment: disposition,
   what changed, exact location (sheet, detail, specification section,
   calculation page), revision ID where the change appears, and evidence
   for clarify / rebut dispositions. "Done", "See revised drawings", or
   "Will comply" without location is not a response.

7. **Internal check before resubmittal.** A checker other than the author
   verifies: every log row has a response, every claimed change exists
   at the cited location, no unlogged changes slipped in, cross-
   references still resolve, calculations match revised geometry /
   loads. Record checker initials per discipline.

8. **Resubmit as a coherent package.** Transmittal listing documents and
   revisions, comment-response log, clouded sheets (plus clean set if
   required), revised calculations / reports. State what is unchanged.
   Partial resubmittals must say which comments they do and do not address.

9. **Track reviewer closure, not just response.** Status per comment:
   open, responded, closed by reviewer, reopened, superseded. Only the
   reviewer (or EOR, for internal review) closes a comment; the author
   marking their own homework closed is a process failure. Record
   closure date and evidence (approval stamp, letter, meeting minute).

10. **Handle reopened and new comments as a new cycle.** Carry forward
    unclosed items with history intact; do not renumber in a way that
    breaks traceability to earlier cycles. Analyse why comments reopen
    (change not made, made elsewhere, new conflict) and fix the cause.

11. **Control shop-drawing / delegated-design review boundaries.**
    EOR review stamp states the action (approved, approved as noted,
    revise and resubmit, rejected) and the limit: review for general
    conformance with design intent, not verification of dimensions,
    quantities, means and methods, or delegated-design calculations
    beyond stated criteria — per contract wording. Delegated designer
    seals their work where required; EOR checks criteria, loads,
    interfaces, and compatibility, and records that check.

12. **Escalate conflicts explicitly.** Comment vs. code, reviewer vs.
    EOR judgement, cost vs. compliance: raise to the decision-maker
    named in the contract / jurisdiction with options and recommendation.
    Never resolve a life-safety conflict by quietly following the
    cheaper instruction.

13. **Close the cycle and file the record.** Final log with all comments
    closed or formally carried with owner and date, issued revisions,
    approvals, and lessons (recurring comment types to prevent next time).
    Retention per contract / licence requirements.

## Key formulas & checks

Review control is qualitative, but cycle health and technical spot
checks are measurable.

### Cycle metrics

- Response completeness:
  `responded comments / total comments`; target 1.00 at resubmittal.
- First-pass closure rate:
  `comments closed at first resubmittal / comments resubmitted`.
  Persistently below about 0.8 signals weak internal checking or
  unclear comments — investigate cause, do not just work faster.
- Reopen rate: `reopened comments / closed comments`; target near 0.
  Any reopened life-safety comment triggers root-cause review.
- Ageing: `days open = today - date received` per comment; report
  count open beyond agreed review period (commonly 7–14 calendar days
  for submittals, authority periods vary) by owner.
- Change traceability:
  `clouded changes with log ID / total clouded changes`; target 1.00.
  Unlogged changes found on diff are findings, however good they are.

### Technical spot-check discipline

When a comment touches calculation, recompute the governing line
independently rather than rereading the author's arithmetic:

- Load path: sum of reactions = sum of applied loads [kN]; imbalance
  beyond rounding (about 0.5%) means a load is missing or double-counted.
- Units: every quantity carries units; conversion factors shown once.
  Mixed-unit calculations are rejected back for correction, not
  mentally converted by the reviewer.
- Code citation: standard / code, edition, section, and the value taken
  from it, paraphrased. A citation that cannot be located in that
  edition is treated as no citation.
- Demand / capacity ratio: `DCR = demand / capacity` [dimensionless];
  DCR ≤ 1.0 required under the governing design method, with demand
  and capacity on the same basis (factored vs. service, same load
  combination). Report governing DCR and combination, not only "OK".
- Deflection / serviceability: computed deflection [mm] vs. limit
  (often expressed as span / ratio, e.g. L/240, L/360 by element and
  finish sensitivity — confirm governing criteria); state load basis
  (total vs. live, creep included or not).
- Geotechnical interface: foundation bearing pressure [kPa] vs.
  allowable / factored resistance from the geotechnical report, same
  load basis, settlement estimate [mm] vs. tolerance. Mismatched basis
  is the most common foundation-review error.
- Electrical interface: available fault current [kA] vs. equipment
  interrupting / SCCR rating [kA]; load current [A] vs. conductor /
  device ratings after derating. See Division 26 skill for formulas.
- Fire / life-safety interface: occupant load, exit width [mm per
  occupant or total mm], travel distance [m], fire-resistance ratings
  [hours] — values from governing code edition, checked on plan
  geometry, not only in a table.

### Sampling rule for large submittals

- 100% check: life-safety, structural primary elements, ratings,
  interfaces, anything the comment log specifically raised.
- Sampled check: repetitive details / schedules — define sample
  (e.g. first instance of each type plus random 10–20%); if sample
  fails, expand to 100% of that type. Record sample basis in the log
  so "reviewed" has a defined meaning.

### Review-period planning

- `resubmittal date = comment receipt + response duration`;
  `approval date ≈ resubmittal + reviewer period + (reopen risk buffer)`.
  Plan procurement / fabrication from approval date, not resubmittal
  date. State both dates and the buffer assumption in programme updates.

## Common failure modes

- **Reply without change.** Log says "complied", drawings unchanged;
  reviewer reopens, cycle and credibility both suffer. Verify cited
  locations before resubmitting.
- **Change without reply.** Drawings revised, log silent; reviewer
  cannot find the fix and comments again.
- **Unlogged extra changes.** Well-meant improvements bundled into a
  correction resubmittal confuse review and may break coordination.
  Log everything or submit separately.
- **Paraphrased comments.** Hard comment softened in transcription;
  response answers the soft version. Keep verbatim text.
- **Author closes own comments.** Status set to closed on response;
  no reviewer closure evidence. Separate responded from closed.
- **Compound comment, partial answer.** Three issues in one comment,
  one addressed, row marked done. Split into closable items.
- **Rebuttal by assertion.** "Not required" with no code edition,
  section, or calculation. Evidence or revise — those are the options.
- **Deferred into oblivion.** "By contractor later" with no criteria,
  stage, or hold point; element gets built undesigned.
- **Delegated design boundary blur.** EOR stamp read as verifying
  fabricator dimensions / calculations; or delegated designer assumes
  EOR checked their design. Stamp wording and criteria prevent this.
- **Specification / drawing divergence.** Correction made on drawing,
  specification still requires the old detail; contractor prices /
  builds the conflict.
- **Wrong code edition.** Responses cite superseded code; authority
  rejects wholesale. Confirm edition and local amendments at triage.
- **Cost / time impact ignored.** Correction changes scope; work proceeds
  without change route, dispute follows. Flag at triage.
- **Verbal closure.** Meeting agreement never minuted or logged; next
  reviewer re-raises the comment. Minute it, log it, reference it.
- **Renumbering chaos.** Comment IDs change each cycle; history and
  traceability lost. Stable IDs with cycle suffixes only.

## Verification checklist

- [ ] Cycle registered: documents, revisions, comment source archived verbatim
- [ ] Responsibility map confirmed: EOR per discipline, delegated scope, reviewers
- [ ] Governing code / standard editions and local amendments confirmed
- [ ] Every comment logged verbatim, categorised, severity-rated, owned, dated
- [ ] Compound comments split; duplicates grouped; conflicts flagged
- [ ] Disposition per comment: revise / revise differently / clarify /
      rebut with evidence / defer with hold point / scope change
- [ ] Changes made in natives; drawings, specs, calculations revised together
- [ ] Changes clouded / tagged; revision IDs and register updated
- [ ] Response per comment cites exact location and revision of change
- [ ] Clarify / rebut responses carry code / calculation evidence
- [ ] Independent checker verified claimed changes exist at cited locations
- [ ] No unlogged changes in resubmittal (diff checked)
- [ ] Transmittal lists documents, revisions, unchanged items, purpose
- [ ] Closure recorded only on reviewer / EOR evidence, with date
- [ ] Reopened / new comments carried as new cycle with history intact
- [ ] Shop-drawing stamp action and review limits per contract wording
- [ ] Cost / time impacts routed through change procedure where applicable
- [ ] Cycle metrics reported: completeness, closure rate, ageing by owner
- [ ] Final record filed: log, approvals, issued revisions, lessons

## Output format

Produce a correction-cycle pack containing:

1. **Cycle summary** — cycle ID, documents / revisions, comment counts
   by discipline / severity / status, key dates, next milestone.
2. **Comment-response log** — ID, verbatim comment, reference, category,
   severity, owner, disposition, response with exact change location,
   status, closure evidence.
3. **Resubmittal transmittal** — documents and revisions issued, purpose,
   superseded list, comments addressed / not addressed.
4. **Change summary** — what changed per sheet / section, tied to comment IDs.
5. **Evidence annex** — code citations (paraphrased, with edition),
   calculation excerpts, test / report references supporting clarify /
   rebut dispositions.
6. **Open-items list** — unclosed comments, owner, due date, hold points
   preventing affected construction / procurement.
7. **Metrics and lessons** — closure / reopen rates, ageing, recurring
   comment types, prevention actions.

Write responses so a reviewer who has never seen the project can find
each change in under a minute. If a comment cannot be closed, say why,
what decision or input is needed, and from whom — an honest open item
is progress; a false closure is a liability.
