---
name: structural-load-paths
description: Use when designing or checking a building frame, support structure, or load-bearing invention, to trace every load from its point of application to the foundation and verify members, connections, stability, and deflections along the way.
---

# Structural Load Paths & Frame Analysis Checks

## Purpose

A structure is safe only if every load has a continuous, adequate route
to the ground. This skill forces that route to be drawn, quantified, and
checked element by element: slab to beam, beam to column, column to
footing, and lateral load to bracing, walls, diaphragm, and foundation.

It catches the classic failures that member-only checks miss: a strong
beam hung from a weak connection, a column landing on a slab that was
never designed for a point load, a lateral system that exists on one
floor but not the next, and uplift that nobody traced because gravity
"obviously" dominates.

Consult the governing standard family for the project (for example
ASCE/SEI 7 for loads and combinations, ACI 318 for reinforced concrete,
AISC 360 for steel, EN 1990/1991/1992/1993 in the Eurocode system, and
the local building code). This skill gives method and sanity ranges;
the adopted code gives the binding numbers.

## When to use

- Concept design of any frame: buildings, canopies, racks, platforms,
  machine supports, enclosures, bridges, towers, signage.
- Checking someone else's frame model or calculation package.
- Assessing an existing structure for a change of use or added load.
- Designing the support structure for an invention (tank, PV array,
  equipment skid, prototype rig) before fabrication.
- Investigating cracking, excessive deflection, or vibration complaints.
- Value-engineering: proving a removed member was not secretly essential.

## Inputs needed

### Geometry and system

- Plans, sections, elevations with grid dimensions and storey heights (m).
- Member sizes, materials, grades (e.g. concrete f'c / fck in MPa,
  steel fy in MPa, timber grade and moisture class).
- Support conditions actually achievable: pinned, fixed, sliding,
  bearing length, base plate and anchor details.
- Lateral system identification per direction: moment frames, braced
  bays, shear walls, cores, diaphragms, and their locations in plan.
- Openings, discontinuities, transfer levels, cantilevers, setbacks.
- Construction sequence if it changes the load path (propping,
  staged stressing, temporary bracing, erection loads).

### Loads

- Dead loads: self-weight (concrete ~24-25 kN/m3, steel 78.5 kN/m3),
  finishes, partitions, services, cladding, soil/water where relevant.
- Imposed/live loads by occupancy, with pattern loading where required.
- Wind: basic wind speed, terrain/exposure, topography, pressure
  coefficients, internal pressure, directionality.
- Seismic: site class, spectral accelerations, importance/risk category,
  structural system factors, irregularities.
- Snow, rain/ponding, flood, earth pressure, hydrostatic uplift.
- Equipment loads: static weight, dynamic/amplification, maintenance
  and replacement scenarios, accidental impact where credible.
- Thermal, shrinkage, creep, settlement-imposed deformations.
- Construction and maintenance loads: stored materials, MEWP, craneage.

### Criteria

- Strength design format (LRFD / partial factors) and load combinations.
- Serviceability limits: deflection, drift, vibration, crack width.
- Robustness / disproportionate-collapse requirements for the class.
- Fire resistance period and how it is achieved (cover, protection).
- Design life and exposure class for durability.

Missing any of these? State the assumption, bound it conservatively,
and flag which checks it controls.

## Method

1. **Draw the gravity load path.** On plan and section, arrow every load
   from origin to foundation. Each arrow must land on an element that
   exists in the design. Pay special attention to transfers, hangers,
   edge beams, stair/void trimmers, and plant supports.

2. **Draw the lateral load path separately for each direction.**
   Wind/seismic on facade -> cladding rails -> floor diaphragm ->
   collectors/drag struts -> vertical lateral elements -> foundation.
   Confirm the path exists at *every* level, including roof and any
   level where the system changes (podium, setback, transfer).

3. **Build the load take-down.** Tributary areas per column/wall at each
   level; accumulate axial load to foundations. Include facade line
   loads, transfer point loads, and overturning axial increments.
   Cross-check total base reaction against total applied load
   (agreement within ~1-2% before combinations).

4. **Define load cases and combinations.** Per the adopted code
   (e.g. ASCE 7 combinations or EN 1990 expressions). Always include:
   gravity max, gravity min + uplift, lateral both directions,
   pattern live load, construction stage, and accidental where required.
   Minimum-dead-load cases govern uplift, overturning, and anchorage.

5. **Choose analysis model fidelity honestly.**
   - Hand methods (tributary, portal/cantilever approximations) for
     concept sizing and independent checks.
   - 2D frames where behaviour is genuinely planar and torsion is small.
   - 3D model where torsion, irregularity, transfer, or diaphragm
     flexibility matters.
   Record element types, releases, diaphragm assumption (rigid/semi/
   flexible), P-delta on/off, cracked stiffness modifiers, soil springs.

6. **Sanity-check the model before believing it.**
   - Reactions balance applied loads per case.
   - Deflected shape looks like the load (no mechanism, no wild node).
   - Moments are zero at true pins; axial loads match take-down
     within ~5-10% for regular frames.
   - Period estimate plausible: rough rule T ~ 0.1*N seconds for
     N storeys (moment frame) as an order check only.
   - Remove one lateral element mentally: does load redistribute sanely?

7. **Check members for strength.** Bending, shear, axial, combined
   axial+bending, torsion, local buckling / section classification,
   lateral-torsional buckling with real unbraced lengths, web crippling
   at supports, punching shear at flat-slab columns.

8. **Check connections as members.** Bolt/weld groups under combined
   shear, tension, moment, prying; base plates and anchors under
   uplift and moment; bearing stresses; embedment and breakout in
   concrete; slip where serviceability or fatigue matters. Connections
   should not be the brittle weak link unless designed as the fuse.

9. **Check global stability.**
   - Overturning: restoring vs overturning moment, each direction,
     minimum dead load.
   - Sliding at base and at any horizontal interface.
   - Uplift: net tension at foundations/anchors, roof suction path.
   - P-delta / second-order: stability index or amplified moments
     where drift and axial load are significant.
   - Buckling of the system: sway vs non-sway classification,
     effective lengths consistent with actual restraint.

10. **Check serviceability.** Deflections (immediate + long-term creep/
    shrinkage), inter-storey drift under wind and seismic service
    levels, floor vibration (frequency and acceleration), crack widths,
    ponding on flat roofs. Compare with limits for the actual finishes
    and cladding, not generic values alone.

11. **Check robustness.** Notional removal / tying forces per code class;
    alternate load path around a damaged column or wall; continuity
    reinforcement; avoid single-point-of-failure hangers/transfers
    without explicit justification and enhanced design.

12. **Check the foundation interface.** Deliver to the geotechnical
    check: axial, shear, moment per support per combination, plus
    uplift cases and horizontal thrusts (arches, inclined members,
    retaining effects). Confirm footing type can actually receive them
    (e.g. a pad cannot resist large moment without size/weight).

13. **Reconcile with drawings.** Every modelled member, release, and
    support must be buildable as drawn; every drawn structural element
    must be in the model or explicitly justified as non-structural.
    Mismatches here are findings, not paperwork.

## Key formulas & checks

### Tributary load and take-down

```
w = q * s
P_level = q * A_trib
P_base = sum over levels (P_level) + sum (line loads * length)
```

- `w` = line load on a beam (kN/m).
- `q` = area load (kN/m2); `s` = tributary width (m).
- `P_level` = column axial increment from one level (kN).
- `A_trib` = tributary area (m2), bounded by midlines to neighbours
  unless continuity/transfer dictates otherwise.
- `P_base` = total axial at foundation (kN), before combinations.

### Simply supported beam benchmarks (independent check values)

```
M_max = w * L^2 / 8          (uniform load)
M_max = P * L / 4            (central point load)
V_max = w * L / 2
delta = 5 * w * L^4 / (384 * E * I)
```

- `M_max` = maximum bending moment (kN*m); `V_max` = max shear (kN).
- `P` = point load (kN); `L` = span (m); `w` = uniform load (kN/m).
- `delta` = midspan deflection (m if consistent units; convert to mm).
- `E` = elastic modulus (kPa = kN/m2); `I` = second moment of area (m4).
- Use these to bracket software results for continuous members:
  support moments typically wL2/10 to wL2/12 for regular continuous spans.

### Cantilever and propped benchmarks

```
M_root = w * L^2 / 2 ;  delta_tip = w * L^4 / (8 * E * I)
M_root = P * L       ;  delta_tip = P * L^3 / (3 * E * I)
```

- Symbols as above; `L` = cantilever length (m).
- Cantilever deflection limits are usually applied to twice the length
  as an equivalent span - confirm the project criterion.

### Overturning and sliding (global)

```
FS_OT = M_restoring / M_overturning
FS_SL = (mu * N_min + passive resistance if justified) / H
e = M / N ;  kern limit e <= B/6 for full compression (rectangular base)
```

- `FS_OT`, `FS_SL` = factors of safety (dimensionless); required values
  per code/project, commonly >= 1.5 for overturning in allowable-stress
  checks; factored formats use the combinations instead - do not mix.
- `M_restoring`, `M_overturning` = moments about the toe (kN*m).
- `mu` = base friction coefficient (dimensionless, soil/interface specific).
- `N_min` = minimum vertical load concurrent with lateral load (kN).
- `H` = total horizontal load (kN); `e` = eccentricity (m);
  `B` = base width in the overturning direction (m).

### Drift and P-delta stability index

```
drift_ratio = Delta_storey / h_storey
theta = P * Delta / (V * h)
```

- `Delta_storey` = relative lateral displacement between floors (mm).
- `h_storey` = storey height (mm, same unit as Delta).
- Typical service wind drift limits: H/400 to H/600 overall;
  inter-storey seismic limits per code (often 0.01-0.025 of height,
  occupancy/system dependent) - use adopted code values.
- `theta` = stability coefficient (dimensionless).
- `P` = total gravity load above the storey (kN); `V` = storey shear (kN);
  `Delta` = storey drift (m); `h` = storey height (m).
- Small theta (order 0.05 or less) usually means second-order effects
  are minor; larger values demand explicit P-delta analysis per code.

### Column buckling benchmark

```
P_cr = pi^2 * E * I / (K * L)^2
lambda = K * L / r ;  r = sqrt(I / A)
```

- `P_cr` = elastic critical load (kN, consistent units).
- `K` = effective length factor (0.5 fixed-fixed ideal to 2.0 cantilever;
  real frames usually 0.7-1.2 braced, >1.2 sway - justify, do not assume).
- `L` = unbraced length (m); `r` = radius of gyration (m);
  `A` = cross-sectional area (m2).
- `P_cr` is an upper bound, not a design capacity: apply code column
  curves, imperfections, and combined bending.

### Vibration frequency estimate (floor)

```
f = (1 / (2 * pi)) * sqrt(k / m)  approx  18 / sqrt(delta_mm)  [Hz]
```

- `f` = fundamental frequency (Hz); `k` = stiffness (N/m);
  `m` = participating mass (kg).
- `delta_mm` = static deflection (mm) under the participating weight.
- Walking-sensitive floors often target f above ~8 Hz or pass an
  acceleration check; sensitive equipment may need far stricter limits.

### Sanity ranges for concept sizing (regular buildings)

- Slab span/depth: one-way ~20-28, two-way flat plate ~30-36
  (lightly loaded, deflection-controlled; verify by code method).
- Beam depth: span/12 to span/18 typical; span/10 for heavy/transfer.
- Column axial stress at concept: 0.3-0.5 * f'c (concrete) as a
  sizing start only, before moment and slenderness checks.
- Steel beam weight: roughly 0.5-1.0 kN/m2 of floor for regular frames;
  total frame steel often 40-90 kg/m2 depending on spans/lateral system.
- Foundation bearing pressure target: set by geotechnical report,
  commonly 100-300 kPa allowable for shallow footings on competent soil.

These ranges detect gross errors; they never replace code design.

## Common failure modes

- **Broken path at transfer:** column lands on beam/slab never designed
  for the point load, or transfer exists in gravity but not lateral.
- **Diaphragm assumed, not built:** rigid-diaphragm model over a floor
  with large openings, no collectors, or untied precast units.
- **Connection weaker than member:** bolt group, weld, anchor breakout,
  or bearing governs but was never calculated.
- **Fixity fantasy:** model assumes fixed bases/pins that the detail
  cannot deliver; moments go to the wrong place.
- **Uplift ignored:** light roof, canopy, or tank checked for gravity
  only; anchors and holding-down path missing.
- **Torsion surprise:** lateral elements eccentric to mass centre;
  edge frames overloaded while average drift looks fine.
- **Soft/weak storey:** open ground floor, discontinued wall, mezzanine;
  drift and damage concentrate there.
- **Pattern loading omitted:** continuous spans and flat slabs
  under-designed for alternate-span live load.
- **Construction stage governs:** unpropped spans, stacked materials,
  incomplete bracing - the finished structure was fine, the half-built
  one was not.
- **Deflection/vibration failure:** strength passes, finishes crack,
  cladding binds, occupants complain; long-term creep not added.
- **Foundation mismatch:** large moments/thrusts delivered to pads or
  piles never checked for them; differential settlement unconsidered.
- **Model artefacts:** mechanisms hidden by solver stabilisation,
  releases creating hinges nobody detailed, units off by 1000.

## Verification checklist

- [ ] Gravity load path drawn and continuous to foundations, every level
- [ ] Lateral load path drawn per direction, including diaphragm/collectors
- [ ] Load take-down reconciles with model reactions (within ~5-10%)
- [ ] All code combinations run, incl. min-dead + uplift and pattern load
- [ ] Model assumptions recorded (diaphragm, releases, P-delta, stiffness)
- [ ] Equilibrium, deflected shape, and period sanity-checked
- [ ] Members checked: bending, shear, axial+bending, buckling, punching
- [ ] Connections checked to at least the force the members can deliver
- [ ] Overturning, sliding, uplift, and anchorage verified
- [ ] Drift, deflection (incl. long-term), vibration, crack width checked
- [ ] Robustness/tying/alternate path addressed for the building class
- [ ] Foundation actions issued per combination, incl. thrusts/uplift
- [ ] Drawings and model reconciled member by member
- [ ] Construction-stage load path and temporary stability considered

## Output format

Produce, in this order:

1. **System description:** structural system per direction, materials,
   lateral elements, diaphragm type, foundation interface - with a
   load-path diagram or clear annotated sketch reference.
2. **Load summary:** characteristic loads by type, combinations used,
   code/edition references.
3. **Take-down table:** per support, axial/shear/moment per combination,
   reconciled against total applied load.
4. **Analysis model note:** software/method, assumptions, sanity checks
   performed and their numeric outcomes.
5. **Member & connection checks:** table of element, governing case,
   demand, capacity, utilisation; highlight utilisation > 0.95.
6. **Global checks:** overturning, sliding, uplift, drift, P-delta,
   robustness - each with criterion, value, verdict.
7. **Serviceability results:** deflections, vibration, crack widths
   against stated limits.
8. **Findings & actions:** broken/weak path items first, each with the
   fix or evidence needed; state clearly if the frame is fit to proceed
   to detailed design, fabrication, or construction - or not, and why.
