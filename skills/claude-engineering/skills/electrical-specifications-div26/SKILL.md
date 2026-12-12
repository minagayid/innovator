---
name: electrical-specifications-div26
description: Use when writing, reviewing, or coordinating electrical specification sections in CSI MasterFormat Division 26 style, including submittals, products, execution, testing, and interfaces with drawings.
---

# Electrical Specifications (Division 26 Style) Writing & Review

## Purpose

Produce electrical specification sections that are buildable, biddable,
and enforceable: the right products, performance, installation,
testing, and documentation, with no contradictions between specification,
drawings, schedules, and referenced standards. Division 26 in CSI
MasterFormat covers electrical work (26 00 00 series: general electrical
requirements, conductors and cables, wiring devices, switchboards,
panelboards, transformers, lighting, and related systems); neighbouring
divisions cover communications (27) and electronic safety / security
(28), and interfaces must be explicit.

This skill is about specification craft and technical review. It does
not replace electrical design calculations (load, fault level, cable
sizing, protection coordination, arc-flash) — it ensures those designs
are specified, submitted, installed, and tested as intended. Reference
the governing electrical code and standards families for the project
jurisdiction (e.g. NFPA 70 / NEC in the US, IEC 60364 family elsewhere,
plus product standards from UL / IEC / NEMA / IEEE families as
applicable). Cite editions; do not reproduce copyrighted code or
standard text, and never invent a clause number.

## When to use

- Drafting a new Division 26 section or a project electrical
  specification from a master / template.
- Reviewing a consultant / contractor specification for gaps,
  contradictions, unenforceable language, and missing testing.
- Coordinating specification with drawings: equipment schedules,
  one-line diagrams, panel schedules, lighting schedules.
- Evaluating product substitutions / "or equal" requests against
  specified performance.
- Preparing submittal, testing, commissioning, and closeout
  requirements for electrical systems.
- Scoping electrical work for an invention, test rig, or building
  retrofit where a clear written requirement prevents unsafe improvisation.

Do not use alone to certify code compliance, size conductors / protective
devices, or approve energisation. Those need qualified electrical design
and inspection under local rules.

## Inputs needed

### Project and design basis

- Jurisdiction, governing electrical code and edition, authority having
  jurisdiction (AHJ), utility requirements, inspection regime.
- Design basis: supply voltage / phases / frequency, earthing / grounding
  system, fault level at origin, load schedule, diversity assumptions,
  essential / standby power strategy, future expansion allowance.
- Drawings: one-line diagram, panel schedules, equipment layouts,
  lighting and small-power layouts, containment routes, earthing layout.
- Equipment schedules with ratings that the specification must match
  exactly (voltage, current, fault rating, ingress protection, etc.).

### Specification structure

- MasterFormat numbering adopted by the project and section list;
  Division 01 general requirements (submittals, quality, closeout)
  that Division 26 sections rely on — do not duplicate or contradict them.
- Specifying method per section: prescriptive (named products),
  performance (criteria + verification), or proprietary with equals.
  Client / procurement constraints on sole-sourcing.
- Reference standards list with editions and which parts apply.

### Interfaces

- Division 27 / 28 systems sharing containment, power, or rooms.
- Mechanical plant power / controls interfaces, building management
  system points, fire alarm interfaces, generator / UPS scope split.
- Builder's work: penetrations, fire stopping, supports, access,
  working clearances, room environmental conditions.

If drawings and design basis are unavailable, limit output to a section
outline with placeholders flagged — do not fill ratings by guesswork.

## Method

1. **Map the section list before writing prose.** List every Division 26
   section needed for the scope, with number and title in project
   convention, plus interface sections in 27 / 28 and Division 01.
   Typical families include: general electrical requirements; earthing /
   grounding and bonding; conductors and cables; raceways / conduit and
   cable tray; wiring devices; switchboards and panelboards;
   transformers; motor control; lighting fixtures and controls;
   standby generation / UPS interfaces where in Division 26 scope.
   Delete inapplicable master sections explicitly rather than leaving
   them to be priced by mistake.

2. **Use the three-part section format consistently.**
   - Part 1 — General: scope, references, definitions, submittals,
     quality assurance, delivery / storage, warranty, interfaces.
   - Part 2 — Products: materials, equipment, performance, ratings,
     accessories, finishes, source quality / factory tests.
   - Part 3 — Execution: installation, tolerances, interfaces,
     field quality control, testing, commissioning support, closeout.
   Every requirement lives in exactly one part; cross-refer, do not repeat
   with slightly different wording.

3. **Write Part 1 to make the section enforceable.**
   - References: standard family, designation, edition, and the aspect
     invoked. Delete references never used in Parts 2–3.
   - Submittals: product data, shop drawings, samples, test reports,
     calculations (short-circuit, coordination, arc-flash, voltage drop,
     lighting) with who prepares / seals them where required.
   - Quality: installer qualifications, manufacturer authorisation,
     mock-ups, pre-installation meetings, inspection hold points.
   - Warranty and maintenance data aligned with Division 01.

4. **Write Part 2 as verifiable product criteria.** For each product:
   type, ratings (voltage, current, fault withstand / interrupting,
   temperature, ingress protection), materials, performance thresholds,
   accessories, and compliance standard. Name manufacturers only under
   the project's specifying method; where "or equal" is allowed, define
   the salient characteristics an equal must meet and the substitution
   procedure / deadline. Avoid "or similar" with no criteria.

5. **Match every rating to the drawings and calculations.** Create a
   ratings cross-check table: specification value vs. one-line /
   schedule value vs. calculated requirement, for switchboard bus and
   fault rating, breaker frames / trips, transformer kVA / impedance,
   cable types / sizes where specified, lighting fixture wattage /
   lumen output / controls. Resolve mismatches in favour of the design
   calculation, then correct the other documents — log each correction.

6. **Specify protection and safety performance, not just hardware.**
   Interrupting rating at available fault current, selective coordination
   where required (life-safety / essential systems), ground-fault
   protection where code / design requires, surge protection type /
   location / ratings, arc-flash labelling inputs, working clearances
   and dedicated equipment space by reference to code. State study
   deliverables and settings approval before energisation.

7. **Write Part 3 for installation reality.** Containment installation,
   conductor pulling / bending / termination, torque requirements by
   manufacturer instruction, identification / labelling of circuits,
   equipment, and phases, earthing connections and test points,
   fire stopping of penetrations, separation from other services,
   access and maintainability. Include tolerances and what constitutes
   rejection (damaged insulation, unsupported cable, unlabelled circuits).

8. **Specify field testing with acceptance values.** Insulation resistance,
   continuity / earthing resistance, polarity, phase rotation, breaker /
   relay functional tests, lighting controls functional test, thermographic
   survey where specified, and integrated systems tests with generator /
   UPS / fire alarm interfaces. For each: method standard family,
   instrument, sample (100% vs. sampled), acceptance threshold or
   "per manufacturer / code", record format, retest rule. A test with
   no acceptance value is an observation, not a test.

9. **Coordinate interfaces explicitly.** Table of interfaces: system,
   provided by, powered by, controlled by, containment by, tested with.
   Cover fire alarm shutdowns, HVAC controls power, BMS monitoring
   points, communications room power / earthing, security systems,
   lifts, and utility metering. Unowned interfaces are where projects fail.

10. **Edit for enforceable language.** Use imperative mood ("Provide",
    "Install", "Test"); delete "should", "where possible", "as required"
    without a requirement source, "best practice", and "to the
    satisfaction of" without criteria. Define "furnish", "install",
    "provide" once in Division 01 / 26 00 00 and use consistently.
    Every "per code" names the code; every "per manufacturer" requires
    submitted instructions on site.

11. **Review cycle.** Independent check: section list vs. scope, ratings
    table, references used vs. listed, submittals vs. Division 01,
    testing vs. commissioning plan, drawings vs. specification notes.
    Resolve comments in a log; do not silently delete a requirement to
    close a comment.

12. **Issue control.** Section revision, date, status, and change summary
    per issue; superseded sections withdrawn. Specification issued for
    construction must match the drawing issue it accompanies — record
    both issue IDs together.

## Key formulas & checks

Specification review needs enough calculation literacy to spot rating
mismatches. These are screening checks; design calculations govern.

### Load, current, power

- Three-phase apparent power: `S = sqrt(3) * V_LL * I`
  - S = apparent power [VA or kVA]; V_LL = line-to-line voltage [V];
    I = line current [A].
- Single-phase: `S = V * I` [VA]; real power `P = S * pf`
  - P [W or kW]; pf = power factor [dimensionless, 0–1].
- Check: transformer kVA, switchboard A rating, and feeder breaker size
  must form a coherent chain at the stated voltage. A 400 A board fed
  from a transformer that can only deliver 250 A at rated kVA, or vice
  versa, needs explanation (future load, diversity) in writing.
- Demand load: `S_demand = sum(S_connected * demand_factor_i)`
  - demand_factor [dimensionless] per load class from code / design
    basis. Specification must state whether spare capacity (commonly
    20–25% in boards where specified) is included or additional.

### Fault level and interrupting rating

- Approximate fault current at transformer secondary:
  `I_sc ≈ S_rated / (sqrt(3) * V_LL * Z_pu)`
  - I_sc [A]; S_rated = transformer rating [VA]; Z_pu = impedance
    [per unit, e.g. 0.05 for 5%]. Add utility source and motor
    contribution per study; screening value only.
- Check: every breaker / fuse interrupting rating [kA] at its voltage
  must equal or exceed available fault current at its location from
  the short-circuit study. Series ratings only where listed / tested
  as a combination and specified as such.
- Equipment short-circuit current rating (SCCR) [kA] must likewise meet
  or exceed available fault current; specify SCCR for panels, motor
  control, and packaged equipment, not only breaker interrupting rating.

### Voltage drop (screening)

- Three-phase: `delta_V ≈ sqrt(3) * I * L * (R*cos(phi) + X*sin(phi))`
  - delta_V [V]; I [A]; L = one-way route length [m or ft, consistent
    with R, X units]; R, X = conductor resistance / reactance
    [ohm per unit length] at operating temperature;
    phi = phase angle, cos(phi) = pf.
- `delta_V % = 100 * delta_V / V_LL` [%].
  - Common design targets (confirm project / code guidance): about
    ≤3% for branch circuits, ≤5% feeder + branch combined. Specify the
    target and require calculation submittals for long runs.

### Conductor and protection coordination checks

- Ampacity chain: conductor ampacity (after derating for temperature,
  grouping, installation method) ≥ protective device rating ≥ load
  current basis, per governing code rules. Specification must require
  derating calculations where containment is grouped / hot.
- Selective coordination: upstream device must not trip for downstream
  fault within the specified current / time range; require coordination
  study and settings table as submittal, with curves. "Coordinated"
  without a study deliverable is unenforceable.
- Earth fault loop / grounding: specify maximum earth electrode
  resistance only where the design basis sets one (values such as
  5 ohm or 25 ohm appear in various contexts — never copy a number
  without its system context); otherwise specify test method and
  design-calculated acceptance.

### Lighting checks

- Connected lighting power density: `LPD = sum(P_fixture) / A`
  - LPD [W/m2]; P_fixture including driver / ballast losses [W];
    A = floor area [m2]. Compare with energy code / project target.
- Efficacy: `eta = luminous_flux / P_input` [lm/W]. Specify minimum
  efficacy, colour rendering index (CRI / Ra), correlated colour
  temperature [K], rated life basis, and dimming / controls protocol —
  not merely "LED fixture".
- Maintained illuminance target [lux] by space type comes from the
  lighting design; specification requires photometric submittals
  proving it with the submitted fixture, not a catalogue cousin.

### Ingress, environment, clearances

- IP code (IEC 60529 family) or NEMA enclosure type must match location:
  dry indoor, damp, wet, dusty, corrosive. State both where project
  uses both systems; do not treat IP and NEMA as exact equivalents.
- Ambient temperature rating: equipment rated for room / outdoor ambient
  [degC] including solar / enclosure heating; derate where required.
- Working clearance and dedicated space: by governing code, verified on
  layouts; specification states contractor must not encroach with other
  services, and drawings must show the space.

### Submittal and testing completeness metrics

- Ratings reconciled: `matched ratings / total ratings in cross-check
  table`; target 1.00 before construction issue.
- Tests with acceptance values: `tests with numeric / code threshold /
  total specified tests`; target 1.00.
- Interfaces owned: `interfaces with named provider + tester / total
  interfaces`; target 1.00.

## Common failure modes

- **Copy-paste master spec.** Sections for systems not in scope remain;
  bidder prices them or excludes them unpredictably. Delete and log.
- **Ratings contradict drawings.** Spec says 65 kA, one-line says 42 kA,
  study says 50 kA available. Cross-check table prevents this.
- **"Or equal" with no salient characteristics.** Substitution becomes
  cheapest product with same headline rating and worse everything else.
- **References listed, never invoked — or invoked, never listed.**
  Either way unenforceable; reconcile both directions.
- **Testing without acceptance values.** Insulation test "performed"
  with no megohm threshold, sample, or record format.
- **Division 01 contradiction.** Submittal, warranty, or closeout rules
  differ between general and electrical sections; contractor follows
  the cheaper one.
- **Interface orphan.** Fire alarm shutdown, BMS point, or generator
  start signal owned by nobody; discovered at commissioning.
- **Code edition drift.** Spec cites an old code edition while AHJ
  enforces a newer one, or mixes NEC and IEC requirements incoherently.
- **Performance specified, verification omitted.** Coordination,
  voltage drop, lighting levels claimed with no calculation submittal.
- **Labelling and identification vague.** Circuits unlabelled or labelled
  inconsistently with panel schedules; maintenance becomes hazardous.
- **Fire stopping unspecified.** Penetrations through rated walls left
  to improvisation; specify listed systems and inspection.
- **Spare capacity ambiguous.** "Provide spare ways" with no count,
  rating, or space vs. breaker distinction; board arrives full.
- **Proprietary controls lock-in by accident.** Lighting / metering
  protocol specified so only one vendor can ever maintain it, without
  client decision recorded.
- **Warranty and spares omitted.** No spare lamps / drivers / fuses,
  no maintenance data, no training where systems are complex.

## Verification checklist

- [ ] Section list mapped to scope; inapplicable master sections deleted / logged
- [ ] Three-part format consistent; requirements not duplicated with variations
- [ ] References current edition, invoked in Parts 2–3, no orphans either way
- [ ] Submittals listed with calculations, studies, and seal requirements
- [ ] Product criteria verifiable: ratings, performance, standards, accessories
- [ ] "Or equal" salient characteristics and substitution procedure defined
- [ ] Ratings cross-check table complete: spec = drawings = calculations
- [ ] Fault / SCCR / coordination / surge / ground-fault requirements specified
- [ ] Voltage-drop and derating calculation submittals required where relevant
- [ ] Installation, labelling, fire stopping, clearances, access specified
- [ ] Field tests: method, sample, acceptance value, record, retest rule
- [ ] Interface table complete with provider, power, control, tester per interface
- [ ] Division 01 alignment checked: submittals, quality, warranty, closeout
- [ ] Language enforceable: imperative, defined terms, no vague qualifiers
- [ ] Lighting: efficacy, CRI, CCT, controls protocol, photometric submittal
- [ ] Enclosure / IP / NEMA and ambient ratings match locations
- [ ] Spares, maintenance data, training, as-builts specified
- [ ] Issue revision / status recorded and matched to drawing issue

## Output format

Produce, as applicable:

1. **Section(s)** in three-part format with project numbering, or a
   marked-up review of existing sections.
2. **Section list and scope map** — included, deleted, interface sections.
3. **Ratings cross-check table** — item, specification, drawing,
   calculation, verdict, correction made.
4. **Submittal register** — submittal, section clause, type, reviewer,
   required before (procurement / installation / energisation).
5. **Testing matrix** — test, method family, sample, acceptance value,
   record, witness / hold point.
6. **Interface table** — system, provider, power, control, containment, tester.
7. **Review comment log** — numbered comments, severity, disposition,
   where corrected.
8. **Open items** — decisions / inputs still needed, with owner; placeholders
   in the specification flagged in one list, never buried in prose.

Flag any rating or requirement that could not be verified against
drawings / calculations. A specification that looks complete but rests
on guessed ratings is worse than an outline that admits its gaps.
