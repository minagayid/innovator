---
name: site-sheet-revision-control
description: Use when issuing, revising, checking, or reconciling landscape and site drawing sheets so revisions, clouds, tags, schedules, and references stay consistent across a set.
---

# Landscape/Site Sheet Revision Control

## Purpose

Keep a landscape / site drawing set internally consistent through
revision cycles: every changed element clouded and tagged, every tag
explained, every schedule and reference updated, and no superseded
sheet still in circulation. Most site errors are not design errors —
they are version errors: planting built from an old schedule, levels
set out from a superseded grading plan, a detail referenced but never
issued.

This skill gives a sheet-by-sheet revision method for site plans,
grading and drainage, planting plans and schedules, hardscape /
materials plans, details, and specification cross-references. It suits
building projects, invention test sites, and landscape works generally.

Consult the project drawing standard first (sheet numbering, title
block, revision convention), then generic good practice from CAD / BIM
standards families (e.g. ISO 19650 information management concepts,
national CAD standards, CSI / Uniclass classification where used).
Apply the project's convention; where none exists, propose one in
writing and use it consistently. Do not reproduce proprietary standard
text.

## When to use

- Issuing a revised site / landscape set for pricing, approval,
  construction, or record (as-built).
- Checking someone else's revision: are clouds, deltas, schedules,
  quantities, and cross-references complete and mutually consistent?
- Merging comments from architect, civil, structural, MEP, landscape,
  and client into one coordinated site revision.
- Reconciling planting / materials schedules against plans after a
  design change (species, sizes, quantities, areas).
- Auditing a set before a milestone issue to catch stale references,
  duplicate sheet numbers, missing details, and unclouded changes.
- Setting up revision control for a new project or prototype site.

Do not use as a substitute for design checking of levels, drainage,
planting suitability, or structural adequacy — this skill controls
consistency and traceability; technical adequacy needs its own checks,
which should be referenced as completed or outstanding.

## Inputs needed

### Project conventions

- Sheet numbering scheme (discipline prefix, series, sequence), title
  block fields, revision numbering / lettering convention, status
  codes (e.g. preliminary, for approval, for construction, as-built),
  and issue / transmittal procedure.
- CAD / BIM standard: layer / object naming, lineweights, text styles,
  north point, scale and units, coordinate system and datum (levels
  reference, grid origin), file naming and folder / CDE structure.
- Revision cloud and delta (triangle) convention, including whether
  clouds are removed at the next issue or retained, and how a revision
  description is worded.

### Current set

- Sheet register: every sheet number, title, current revision, status,
  date, author / checker. The register is the single source of truth;
  if it disagrees with title blocks, resolve before issuing.
- Native files plus issued PDFs, and the previous issued set for
  comparison (overlay / diff). Never revise from a printed set alone
  if natives exist.
- Schedules in native form: planting schedule, materials / finishes
  schedule, tree schedule, furniture / equipment schedule, quantities.
- Linked references: architectural / civil base plans with their
  revision dates, survey, utility records, specification sections.

### Change instructions

- Marked-up drawings, comment logs, RFIs, meeting decisions, client
  instructions — each with an ID so every change can be traced to an
  instruction. Uninstructed changes discovered during checking must be
  flagged, not silently incorporated.
- Approvals required per change (client, authority, arborist, ecologist,
  drainage approver) and their status.

If the previous issued set or sheet register is unavailable, state that
a full diff cannot be verified and limit conclusions accordingly.

## Method

1. **Freeze the baseline.** Archive the last issued set read-only
   (PDF + natives) with its transmittal. All revision work happens on
   copies. Record baseline sheet revisions in the register.

2. **Log every instructed change.** One line per change: ID, source
   instruction, sheets affected, schedules affected, specifications
   affected, approvals needed. This log drives clouds, deltas, and the
   revision descriptions; anything changed but not logged is a finding.

3. **Update base information first.** Replace architectural / civil /
   survey underlays with current revisions; check alignment, grid,
   north, scale, and levels datum after replacement. Many "landscape
   errors" are stale bases. Record base revision dates on each sheet
   or in the register.

4. **Revise geometry, then annotation, then schedules — in that order,
   then reconcile.** Move / resize elements; update tags, labels,
   levels, dimensions; then regenerate or hand-update schedules from
   the revised geometry. Never update a schedule quantity without a
   corresponding plan change, or vice versa, without logging why.

5. **Cloud and delta every change.** Draw a revision cloud around each
   changed area (not one giant cloud around the whole sheet unless the
   whole sheet changed), place a delta triangle with the new revision
   identifier adjacent to each cloud, and ensure clouds do not obscure
   the change itself. Unchanged areas get no cloud; changed areas
   without clouds are the classic audit failure.

6. **Write revision descriptions that mean something.** In the title
   block revision table: revision ID, date, description, author /
   checker initials. Description states what changed and why / per
   which instruction, e.g. "Revised tree positions to suit utility
   diversion, per instruction C-014" — not "Updated" or "As discussed".
   One revision entry per issue per sheet; do not overwrite history.

7. **Advance revision identifiers correctly.** Every sheet changed in
   this issue gets the next revision ID in sequence; unchanged sheets
   keep their ID and are not reissued as if new. Status code changes
   (e.g. preliminary to construction) are recorded even if geometry
   did not change. Check title block, file name, register, and
   transmittal all carry the identical ID.

8. **Reconcile schedules against plans by count and area.**
   - Planting: count symbols / tags per species on plan; compare with
     schedule quantity; check sizes, spacing, density calculations for
     mass planting (area x density, rounded sensibly, wastage stated).
   - Trees: every tree symbol has a schedule line; every schedule line
     appears on plan; retained / removed / new status consistent with
     tree protection plan.
   - Hardscape / materials: measure areas per finish from plan geometry;
     compare with schedule areas; check edge / kerb lengths, joints,
     and build-up references.
   - Furniture / equipment: count instances vs. schedule; check
     foundations / services references.
   Report variances numerically; do not force agreement by editing the
   schedule to match an unchecked plan.

9. **Check cross-references in both directions.** Every detail callout
   points to an existing detail on an issued sheet; every detail on a
   detail sheet is called out somewhere or marked typical / not used;
   section / elevation markers match their target sheets; specification
   section references exist and describe the same material / workmanship
   as the drawing note. Broken references are listed, not assumed.

10. **Check levels, dimensions, and setting-out consistency.** Spot
    levels agree between grading plan, sections, and drainage plan;
    falls compute correctly (level difference / distance); dimensions
    that locate the same element on two sheets agree; coordinates /
    grid references use one datum. Recompute a sample of falls and
    closure dimensions independently.

11. **Check coordination with other disciplines.** Site elements vs.
    building footprint, door thresholds, ramps, utility routes and
    easements, drainage runs and chambers, lighting columns, structural
    foundations, tree root protection areas. Record clashes as issues
    with owners, not as silent moves.

12. **Run the pre-issue audit.** Sheet register vs. title blocks vs.
    file names vs. transmittal; duplicate / missing sheet numbers;
    scales and north points; text legibility at issued size; layers /
    lineweights; PDF generated from current natives (check PDF metadata
    date / revision stamp); superseded sheets watermarked or withdrawn
    from the shared folder.

13. **Issue with a transmittal.** List sheets, revisions, status, purpose
    of issue, superseded revisions, and recipients. State what the issue
    is for (approval / pricing / construction) and what it is not for.
    A drawing without a stated status will be built from anyway.

14. **Close the loop.** File instruction log, check prints, approvals,
    and transmittal together; update the register; notify holders of
    superseded sheets. For record / as-built issues, mark surveyed
    deviations explicitly rather than reissuing design intent as fact.

## Key formulas & checks

Drawing control is mostly counting and consistency, but site sheets
carry quantities that must recompute correctly.

### Planting quantities

- Mass planting count: `N = A * d`
  - N = number of plants [count]; A = planted area [m2];
    d = planting density [plants/m2]. Round up to whole plants;
    state rounding and any wastage / spares allowance separately —
    do not hide spares inside density.
- Spacing to density (square grid): `d = 1 / s^2`
  - s = spacing [m]; d [plants/m2]. Example: s = 0.5 m gives
    d = 4 plants/m2.
- Spacing to density (triangular / offset grid):
  `d = 2 / (sqrt(3) * s^2)` [plants/m2], about 15% denser than square
  at same spacing. State grid type; mixing them understates quantities.
- Hedge / linear planting: `N = L / s + 1` for a single row including
  both ends, adjusted for corners and gaps
  - L = hedge length [m]; s = spacing along row [m]; N [count].
  - For multi-row hedges multiply rows and check stagger.

### Areas, lengths, volumes

- Area variance check:
  `variance % = 100 * (A_schedule - A_measured) / A_measured`
  - A [m2]. Flag variances beyond about 1–2% for hardscape areas
    (measurement method stated) and any variance for counted items.
- Kerb / edge length: measure polyline length [m] from geometry;
  compare with schedule; allow for corners, drops, radii explicitly.
- Topsoil / mulch / aggregate volume: `V = A * t * (1 + f)`
  - V [m3]; A [m2]; t = finished thickness [m];
    f = bulking / settlement / wastage factor [dimensionless],
    commonly 0.05–0.15, stated explicitly. Label loose vs. compacted
    volume.

### Levels and falls

- Gradient: `fall % = 100 * (z1 - z2) / L`
  - z1, z2 = levels [m, same datum]; L = horizontal distance [m].
  - Check against accessibility and drainage intent: e.g. paths
    commonly at or below about 5% (1:20) before ramps / handrails are
    triggered by local rules; paved falls to drainage commonly about
    1–2.5%. Confirm against governing local requirements; do not treat
    these screening values as compliance proof.
- Crossfall: same formula across path width; check it does not push
  wheelchairs / water into thresholds or planting.
- Level closure: sum of level changes around a loop or along a route
  must close to zero within rounding (about ±0.01 m on spot levels).
  Non-closure means a transcription error somewhere.

### Tree and planting checks (screening)

- Root protection area (where local guidance uses it): radius commonly
  related to stem diameter, e.g. `r = 12 * d_stem` capped per guidance
  - r [m]; d_stem = stem diameter at 1.5 m [m]. Confirm current local
    arboricultural guidance; record retained-tree constraints on plan.
- Canopy / spacing check: mature spread [m] vs. spacing and distance
  to buildings, lights, signs, utilities. A schedule that fits at
  planting size but not at maturity is a future defect.

### Revision completeness metrics

- Cloud coverage: `changed areas clouded / total changed areas`
  from the change log; target 1.00. List unclouded changes.
- Reference integrity: `valid callouts / total callouts`; target 1.00.
- Schedule reconciliation: counted items with zero variance / total
  counted items; list every variance with magnitude.

### Scale and units checks

- Printed scale check: measure a known dimension on the PDF at 100%
  and compare with stated scale; state "do not scale" where the
  project requires figured dimensions only.
- Units: site dimensions in metres to 2–3 decimal places, levels in
  metres to 2–3 decimals, areas m2, volumes m3 — or the project's
  stated units, applied uniformly. Mixed mm / m on one sheet must be
  labelled per dimension.

## Common failure modes

- **Unclouded change.** Geometry moved, no cloud / delta; reviewers and
  builders miss it. Diff against baseline to catch these.
- **Cloud without change / delta without description.** Noise that
  destroys trust in the revision system.
- **Schedule drift.** Plan revised, schedule quantities / species /
  sizes left from previous issue; procurement orders the wrong plants.
- **Stale base plan.** Landscape set built on superseded architecture /
  civils; thresholds, footprints, utilities no longer align.
- **Revision ID mismatch.** Title block, file name, register, and
  transmittal disagree; nobody knows which sheet is current.
- **Reissuing unchanged sheets as new.** Inflates revisions, hides real
  changes, causes needless re-pricing.
- **Broken detail references.** Callout to a detail that was deleted,
  renumbered, or never drawn; builder improvises.
- **Levels transcribed, not computed.** Spot level copied from old
  grading; falls no longer drain or exceed accessibility limits.
- **Density / spacing confusion.** Square vs. triangular grid, centres
  vs. clear spacing; quantities out by 10–20%.
- **Retained / removed tree confusion.** Protection plan, planting plan,
  and schedule tell three different stories; a retained tree is felled.
- **Superseded sheets left in circulation.** Old PDFs in shared folder,
  site cabin, or email thread get built from. Withdraw and watermark.
- **Status misuse.** Preliminary sheet built from; construction issue
  still marked preliminary so contractor will not build. Status is a
  control, not decoration.
- **One giant cloud.** Whole sheet clouded for a two-tree move; reviewer
  cannot find the change.
- **History overwritten.** Revision table edited to hide an earlier
  issue; traceability and liability record lost.

## Verification checklist

- [ ] Baseline archived; change log complete with instruction IDs
- [ ] Base plans current; alignment, grid, north, datum verified
- [ ] Every logged change made, clouded, and delta-tagged
- [ ] No unclouded changes found on overlay / diff against baseline
- [ ] Revision descriptions specific, dated, authored / checked
- [ ] Revision IDs agree: title block = file name = register = transmittal
- [ ] Unchanged sheets not reissued; status codes correct per sheet
- [ ] Planting counts reconciled plan vs. schedule, species and sizes
- [ ] Tree status consistent: protection, planting, schedule
- [ ] Hardscape areas / kerb lengths measured vs. schedule, variances listed
- [ ] Furniture / equipment counts vs. schedule
- [ ] All detail / section callouts resolve; orphan details flagged
- [ ] Specification references exist and match drawing notes
- [ ] Spot levels, falls, crossfalls recomputed on a sample; closure checked
- [ ] Coordination checked: thresholds, utilities, drainage, lighting, roots
- [ ] Scales, units, north points, legibility checked at issued size
- [ ] PDFs generated from current natives; superseded sheets withdrawn
- [ ] Transmittal states purpose, status, superseded revisions, recipients

## Output format

Produce a revision control pack containing:

1. **Sheet register** — sheet number, title, previous revision, new
   revision, status, date, changed yes/no.
2. **Change log** — instruction ID, description, sheets / schedules /
   specs affected, approval status.
3. **Reconciliation tables** — planting, trees, hardscape, furniture:
   plan count / area, schedule count / area, variance, action.
4. **Reference audit** — broken / orphan callouts listed with locations.
5. **Coordination issues** — clash, disciplines involved, owner, due date.
6. **Pre-issue audit result** — checklist above with pass / fail / n/a
   and evidence (file names, dates).
7. **Transmittal** — issue purpose, sheets and revisions issued,
   superseded list, recipients, limitations.

When checking another party's revision, report findings numbered by
sheet, each tied to a cloud, tag, schedule line, or reference, and
distinguish "must fix before issue" from "advisory". Never silently
correct another party's set without logging the correction as a change.
