---
name: equipment-takeoff-schedules
description: Use when producing or checking a device/equipment takeoff, bill of quantities, or equipment schedule from drawings, a model, a P&ID, or a specification — counting, measuring, tagging, and reconciling mechanical, electrical, plumbing, controls, and process devices without double-counting or omissions.
---

# Device/Equipment Takeoff & Schedules

## Purpose

Produce a complete, traceable count and schedule of equipment and
devices that reconciles across drawings, specifications, and models,
so procurement, costing, installation, testing, and handover all work
from the same list. A takeoff is not a pile of numbers: every line
must trace to a source (drawing, tag, room, system), state its unit
and measurement rule, and survive an independent recount.

This skill covers takeoff method, schedules, and reconciliation for
building and process equipment. It does not set prices, select
vendors, or replace a quantity surveyor's bill-of-quantities rules
for a specific contract. State the measurement standard / contract
basis being followed, or that none was specified.

Reference families to consult (do not reproduce their text): RICS
NRM / CESMM / local standard method of measurement for construction
quantities, CSI MasterFormat / UniFormat for classification, ISA
5.1 for P&ID instrument tagging, ASHRAE / CIBSE equipment schedule
practice, NFPA 70 (NEC) / IEC for electrical device definitions,
and manufacturer submittal requirements for schedule data fields.

## When to use

- Building an equipment schedule: AHUs, pumps, fans, chillers,
  boilers, terminal units, valves, dampers, sensors, controllers.
- Electrical takeoff: switchboards, panels, breakers, transformers,
  UPS, generators, luminaires, receptacles, cable tray, conduit.
- Plumbing/process takeoff: fixtures, pumps, tanks, valves, traps,
  instruments, specialty items from P&IDs and plans.
- Checking a contractor/vendor bill of quantities against drawings
  for omissions, double counts, wrong units, or scope gaps.
- Procurement packages: splitting a takeoff into buy-out packages
  with spares, attic stock, and long-lead flags.
- Cost estimating, carbon estimating, or spares/maintenance planning
  that depends on counts being right.
- Handover / asset register seed data: tag, location, system, duty.
- Reviewing an invention / prototype parts list (BOM) for the same
  failure modes: untagged items, mixed units, missing consumables.

## Inputs needed

### Source documents (record revision/date of each)

- Drawings: plans, sections, schematics, riser diagrams, P&IDs,
  single-line diagrams, control diagrams — with revision status
  (for construction / for tender / preliminary).
- Specifications: equipment performance, materials, accessories,
  spares, testing, and inclusions/exclusions per section.
- Model (BIM) export if available, with element categories and
  parameters; note model level of development / detail.
- Room data sheets, door/hardware schedules, finish schedules where
  devices depend on room type.
- Existing schedules from designer/vendor to be checked, not copied.

### Measurement rules (agree before counting)

- Unit per item type: each (ea), metre (m), square metre (m2),
  kilogram (kg), set, lot — and what "set" includes.
- Length measurement: centreline, face-to-face, or routed length;
  whether fittings, valves, insulation, supports are included in
  pipe/duct length rate or counted separately.
- Waste / cutting allowance [%] and where it applies (cable, pipe,
  duct sheet, insulation) vs. where it must not apply (equipment).
- Spares and attic stock: quantity or % per item type, separate line.
- Rounding: lengths to 0.1 m / 1 m, counts always integers, weights
  to stated precision. Never round a count.
- Inclusions: starters, VFDs, controls, isolation valves, flexible
  connections, bases, hangers, testing/commissioning, freight.

### Classification and tagging

- Tagging convention: system–equipment–number (e.g. CHW-P-01),
  instrument loop tags, panel/circuit numbering, room numbering.
- Classification system for grouping (MasterFormat, Uniclass, NRM,
  client asset hierarchy) and cost-code mapping if required.
- Location hierarchy: building / floor / room / zone / system.

If drawings and specification disagree, log the conflict; do not
silently pick one. The takeoff must show which source governed.

## Method

1. **Freeze the source set.** List every document, revision, and date
   used. A takeoff without a source list cannot be checked or updated
   when revisions arrive. Note documents known to be missing.

2. **Define the schedule structure first.** Columns before counting:
   tag, description, system, location, quantity, unit, duty/size,
   specification reference, drawing reference, remarks. Agree units
   and measurement rules (above) and write them at the head of the
   schedule.

3. **Count by system, then reconcile by location.** First pass by
   system (e.g. all chilled-water pumps from schematic + plans),
   second pass by room/zone (everything in Plant Room 1). The two
   totals must match; differences are omissions or double counts.

4. **Use tags as the primary key.** Every equipment item gets a unique
   tag; count = number of tags. Untagged repeated devices (valves,
   dampers, sensors, receptacles) are counted by type/size/location
   with the counting rule stated. Duplicate tag = error until proven
   otherwise; missing tag in sequence = investigate, do not renumber
   silently.

5. **Measure lengths/areas from routed geometry.** Pipe/duct/tray/
   cable lengths from plan + section (vertical drops, risers, offsets),
   not plan distance alone. Add fitting counts separately where the
   measurement rule requires. State waste allowance separately from
   net measured quantity so both can be audited.

6. **Cross-check against schematics.** P&ID / riser / single-line
   counts vs. plan counts vs. specification quantities. Instruments
   on P&ID, valves on schematic, breakers on single-line: each must
   appear once in the schedule or be listed as excluded with reason.

7. **Check accessories and interfaces.** For each major equipment
   item list required accessories: isolation, drain/vent, flexible
   connections, starter/VFD, controls/sensors, base/inertia block,
   insulation, labelling, testing. Scope gaps live at interfaces
   between packages (who supplies the VFD? the control valve actuator?
   the fire damper access panel?).

8. **Apply spares, waste, and procurement rounding as separate lines.**
   Net installed quantity, spares/attic stock, waste allowance, and
   order quantity are four different numbers. Show all four; never
   bury spares inside the installed count.

9. **Sanity-check densities and ratios.** Devices per m2, per room,
   per floor; kW per pump/fan vs. system load; valve count per coil;
   breaker count vs. panel schedule; luminaires vs. lighting layout
   grid. Outliers flag counting errors or design anomalies.

10. **Independent recount / sampling.** Recount a sample (at least
    one floor / one system / 10% of lines) by a different route
    (e.g. from model vs. from drawings) and report variance. For
    high-value items, 100% recount.

11. **Change control.** When a revision arrives, delta the takeoff:
    added / deleted / changed lines with reason and revision ref.
    Never overwrite quantities without a change log.

## Key formulas & checks

Define every symbol at first use. Counts are integers; lengths in m.

### Quantity build-up

```
Q_order = Q_installed + Q_spares + Q_waste        [ea or m]
Q_waste = Q_net_measured * w                       [m]
```

- `Q_installed`: net installed quantity from drawings/model.
- `Q_spares`: spares/attic stock per specification (ea).
- `w`: waste/cutting allowance fraction [-], e.g. cable 0.05–0.10,
  pipe 0.03–0.05, duct sheet/insulation 0.05–0.15 depending on
  fabrication — state value and source; equipment `w = 0`.
- Order rounding to pack/coil/drum sizes is a procurement step;
  record it separately from `Q_order` so estimating and buying
  do not diverge silently.

### Length takeoff

```
L_total = sum(L_plan_i) + sum(L_vertical_j) + sum(L_offset_k)   [m]
L_cable = L_route * (1 + w) + L_terminations                    [m]
```

- `L_plan_i`: horizontal routed length of segment i [m], measured
  centreline unless rule states otherwise.
- `L_vertical_j`: riser/drop lengths [m] — the most commonly missed
  component; a plan-only takeoff under-measures multi-storey runs.
- `L_terminations`: tails at both ends for termination/testing [m],
  commonly 0.3–1.0 m per end for cable depending on equipment.
- Duct quantity may be by length, by surface area [m2] for sheet
  metal/insulation, or by weight [kg]; state which and the gauge/
  thickness basis. Insulation area ≈ duct surface area + fitting
  allowance (often +10–20% — state it).

### Weight and support quantities (screening)

```
W_pipe_steel ≈ 7850 * pi * t * (D - t) * L      [kg]
N_hangers ≈ L / s_hanger + N_fittings_allowance  [-]
```

- `t`: pipe wall thickness [m]; `D`: outside diameter [m];
  `L`: length [m]; steel density 7,850 kg/m3.
- `s_hanger`: support spacing [m] per material/size/code.
  Hanger count from length alone undercounts at bends, valves,
  and equipment connections — add explicit allowance.
- Equipment weights from vendor data govern structure/lifting;
  takeoff must carry operating weight (with fluid) and shipping
  weight separately where they differ materially.

### Density / ratio sanity checks

```
Density = Q / A_floor          [ea/m2]  or per 100 m2
Ratio_valves_per_coil = Q_control_valves / Q_coils   [-]
```

- Screening examples (verify against design intent, not as rules):
  receptacles / data outlets per workstation; luminaires per m2 vs.
  lux calculation; sprinkler heads per m2 vs. hazard spacing
  (roughly 9–21 m2/head depending on hazard/code); VAV boxes per
  zone; sensors per AHU/zone; breakers per panel vs. spare capacity
  (often 20–25% spare ways specified).
- A ratio far from the design basis means recount or redesign —
  report it either way.

### Schedule duty checks (does the scheduled item match the load?)

```
Pump hydraulic power  P_h = rho * g * Q * H / eta_pump    [W]
Fan power             P_f = Q_air * delta_p / eta_fan     [W]
Motor input           P_in = P_shaft / eta_motor          [W]
```

- `Q`: flow [m3/s]; `H`: head [m]; `delta_p`: pressure rise [Pa];
  `eta`: efficiency [-] at duty point.
- Schedule must state duty point (flow + head/pressure), not only
  motor kW or nominal size. A schedule of sizes without duties
  cannot be procured or commissioned against.
- Electrical schedule: load [kW/kVA], voltage, phases, starter/VFD,
  cable size, protective device — reconciled with single-line and
  panel schedules; connected load vs. demand load distinguished.

### Reconciliation arithmetic

```
Variance = Q_source_A - Q_source_B
Variance_pct = Variance / Q_source_A * 100    [%]
```

- Report variance per system between drawing count, model count,
  specification quantity, and vendor bill. Variance ≠ 0 requires
  a written resolution, not averaging.
- Completeness check: every tag on drawings appears in schedule;
  every schedule line traces to a drawing/spec reference. Orphans
  in either direction are listed explicitly.

## Schedule content — minimum fields by type

### Rotating / major equipment (pumps, fans, AHUs, chillers, boilers)

Tag; system; location; quantity; duty (flow, head/pressure,
temperature); motor kW / voltage / starter type; efficiency at duty;
dimensions / weight (operating + shipping); noise data reference;
specification clause; drawing reference; accessories included;
spares; remarks (long-lead, witness test, etc.).

### Terminal / repeated devices (VAV, FCU, valves, dampers, sensors)

Type; size/range; quantity by size (never one lumped total across
sizes); location/zone list or drawing reference; control interface
(actuator, signal type); specification reference. A total without
size breakdown cannot be ordered.

### Electrical devices

Panel/board tag; rating [A/kVA]; ways / breaker schedule reference;
load per circuit; cable type/size/length basis; containment type/
size/length; device counts by type (luminaire, receptacle, switch,
detector) by floor/room; earthing/bonding items; testing scope.

### Instruments and controls

Loop tag; measured variable; range; sensor type; transmitter/
controller I/O type (AI/AO/DI/DO count reconciled with controller
I/O schedule); location; calibration/testing scope. I/O count is a
takeoff in its own right — controllers sized from it.

### Valves and specialties (P&ID takeoff)

Tag or line reference; type (gate/globe/ball/butterfly/check/control);
size; pressure class; material; end connection; actuator/operator;
quantity by type+size+class matrix. Control valves additionally:
Cv/Kv, characteristic, actuator, fail position.

## Common failure modes

- **Double-counting across drawings:** same pump on plan, schematic,
  and vendor package list counted three times. Tag-based counting
  prevents this; description-based counting invites it.
- **Plan-only lengths:** risers, drops, and offsets missed; cable/
  pipe order short by 10–30% on multi-storey buildings.
- **Lumped sizes:** "valves — 240 ea" with no size/class breakdown;
  unorderable and unpriceable.
- **Accessories omitted:** equipment counted, but starters, VFDs,
  isolators, flexibles, bases, insulation, controls, and testing
  in nobody's scope.
- **Spares buried or forgotten:** installed count inflated by spares
  (cost/space error) or spares missing entirely (handover failure).
- **Revision drift:** takeoff from superseded drawings; quantities
  correct for a design that no longer exists.
- **Model trust without verification:** BIM count includes design
  options, placeholder elements, duplicated families, or misses
  items below model detail level (hangers, fittings, small valves).
- **Unit errors:** duct in m vs. m2, cable in m vs. drum, insulation
  thickness mm vs. m, weights lb vs. kg, flow L/s vs. m3/h.
  State unit on every line; convert once, visibly.
- **Interface scope gaps:** control valve supplied by mechanical,
  actuator by controls, power by electrical — each assuming another
  package includes it.
- **Existing / demolition confusion:** retained, relocated, demolished,
  and new items mixed in one quantity in refurbishment work.
- **Rounding counts:** percentages applied to equipment counts and
  rounded down; 2.4 pumps is a method error, not a quantity.

## Verification checklist

- [ ] Source document list with revisions/dates at head of takeoff.
- [ ] Measurement rules, units, inclusions/exclusions stated.
- [ ] Every equipment item uniquely tagged; tag sequence checked.
- [ ] Count by system reconciles with count by location.
- [ ] Schematic/P&ID/single-line counts reconciled with plan counts.
- [ ] Lengths include verticals, offsets, terminations; waste separate.
- [ ] Quantities broken down by size/type/class, never lumped.
- [ ] Accessories and package interfaces listed per major item.
- [ ] Spares/attic stock as separate lines; order quantity derived.
- [ ] Density/ratio sanity checks run; outliers explained.
- [ ] Duty points on schedule, not only sizes/motor kW.
- [ ] Electrical loads reconciled with panel/single-line schedules.
- [ ] Controls I/O count reconciled with controller schedule.
- [ ] Sample recount by independent route; variance reported.
- [ ] Conflicts between drawings/spec/model logged with resolution.
- [ ] Change log started for future revisions.

## Output format

Produce, in this order:

1. **Takeoff summary:** scope, source revisions, measurement rules,
   total lines, total equipment count, governing exclusions.
2. **Equipment schedule(s)** in table form with the minimum fields
   above, grouped by system, quantities by size/type.
3. **Length/area quantities** (pipe, duct, tray, cable, insulation)
   with net, waste, and order quantities separated.
4. **Reconciliation table:** drawing vs. model vs. spec vs. vendor
   quantities per system, variance, resolution.
5. **Accessories & interface matrix:** item, accessory, supplying
   package, installing package.
6. **Spares and long-lead list** with lead-time flags.
7. **Sanity-check results:** densities/ratios vs. design basis.
8. **Conflicts, assumptions, exclusions, next verifications.**

Use one row per tag for major equipment and one row per type+size
for repeated devices. Keep quantities as integers for counts and
show units in every column header. A schedule that cannot be sorted,
filtered, and traced to a drawing reference is not finished.
