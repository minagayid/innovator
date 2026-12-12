---
name: shoring-excavation-support
description: Use when designing, checking, or comparing temporary or permanent excavation support — sheet piles, soldier piles, contiguous/secant piles, diaphragm walls, soil nails, anchors, struts, walers, berms, and dewatering — for basements, trenches, shafts, and invention prototypes that retain soil or water.
---

# Shoring & Excavation Support Checks

## Purpose

Provide a repeatable, auditable method to size and check an excavation
support system for earth pressure, water pressure, surcharge, structural
capacity, embedment, basal stability, global stability, movement, and
constructability. The output must make assumptions explicit so another
engineer can reproduce every number, see which limit state governs, and
know what field verification is still required.

This skill covers preliminary and checking calculations. It does not
replace a site-specific geotechnical investigation, a licensed
geotechnical/structural design, or local excavation-safety law. Flag
that boundary in every deliverable.

Reference families to consult (do not reproduce their text): Eurocode 7
(EN 1997) for geotechnical design approaches, ASCE 7 for loads, ACI 318
for reinforced concrete, AISC 360 for steel, AASHTO / FHWA earth-retention
guidance for walls and anchors, OSHA 29 CFR 1926 Subpart P and local
equivalents for trench/excavation worker protection, and CIRIA / ICE
guidance on embedded walls and movements.

## When to use

- A basement, pit, trench, shaft, tunnel portal, or utility excavation
  deeper than about 1.2–1.5 m needs support, sloping, or benching.
- Comparing sheet pile vs. soldier pile and lagging vs. contiguous
  bored piles vs. diaphragm wall vs. soil-nailed slope.
- Checking strut/waler/anchor loads, pile embedment, or toe kick-out.
- Estimating wall deflection and settlement behind the wall near
  buildings, roads, utilities, or vibration-sensitive equipment.
- Reviewing a contractor's temporary-works proposal for completeness.
- Sizing a retaining element for a prototype, test rig, or invention
  that holds back soil, aggregate, slurry, or water.
- Deciding whether dewatering, a cut-off, or a berm changes the design
  pressures enough to matter.

Do not use this skill alone for: rock-slope design, landslide
remediation, cofferdams in tidal water, or seismic liquefaction
assessment. Those need specialist analysis; note them as exclusions.

## Inputs needed

Collect or explicitly assume, with source and date for each:

### Geometry and staging

- Excavation depth `H` [m], plan dimensions, corner geometry, batter.
- Retained ground level, formation level, adjacent ground levels.
- Construction stages: dig depth at each stage, when each strut/anchor/
  slab is installed, preload, and when it is removed.
- Permanent structure that will eventually prop the wall, if any.
- Working space, plant access, crane/plant surcharge locations.

### Ground and groundwater

- Stratigraphy: layer thickness [m], description, unit weight
  `gamma` [kN/m3], saturated unit weight `gamma_sat` [kN/m3].
- Effective strength: friction angle `phi'` [deg], cohesion `c'` [kPa].
- Undrained shear strength `cu` [kPa] for clays, with depth profile.
- Stiffness: Young's modulus `E'` [MPa] or shear modulus, and whether
  values are small-strain, operational, or empirical.
- Permeability `k` [m/s] per layer; confined aquifer head if present.
- Groundwater level behind wall, in front of wall, seasonal range,
  tidal/perched water, and design flood level.
- Rock head, obstructions, contaminated ground, existing foundations.

### Loads and neighbours

- Surcharge `q` [kPa]: traffic, storage, plant, adjacent foundations
  (load, depth, distance from wall), stockpiles, spoil heaps.
- Line/point loads behind the wall and their distance `a` [m].
- Seismic coefficient or design spectrum if required locally.
- Adjacent assets: building type, foundation depth, distance, allowable
  settlement/angular distortion, utility type and tolerance.
- Vibration limits, noise limits, working-hours constraints.

### Materials and system

- Wall type, section properties per metre run: area, second moment of
  area `I` [m4/m or cm4/m], section modulus `Z` [m3/m], steel grade
  `fy` [MPa] or concrete `fck` [MPa] and reinforcement.
- Strut section, length, spacing, waler section, connection details.
- Anchor: free length, fixed length, inclination, bond stress assumed,
  corrosion protection, test load.
- Design life: temporary (often < 2 years) vs. permanent; corrosion
  allowance for steel in soil/water [mm] and coating system.
- Tolerances: pile verticality (commonly 1:75 to 1:200 specified),
  wall alignment, dig tolerance / overdig allowance [m].

If any of `phi'`, `cu`, groundwater, or surcharge is unknown, run a
sensitivity band (low / best estimate / high) rather than a single
point value, and label the result "preliminary — pending investigation".

## Method

1. **Define the design situation.** State temporary vs. permanent,
   design life, consequence class, and which code family and partial-
   factor approach will be used. List every construction stage; the
   worst stage is often an intermediate dig before the next prop is in,
   not the final depth.

2. **Draw the section.** One dimensioned cross-section per distinct
   condition: ground layers, water levels both sides, wall toe, props,
   anchors, surcharges, adjacent foundations. All calculations refer
   to this drawing; no orphan numbers.

3. **Choose earth-pressure model.** Rankine for a first check with
   vertical wall / horizontal surface; Coulomb when wall friction
   `delta` or sloping backfill matters; log-spiral or numerical model
   when geometry is irregular. State `delta` assumed (often 0 to
   2/3 `phi'`; use 0 if unsure — it is conservative for active load
   on a vertical wall in most cases, but check passive side separately).

4. **Compute characteristic pressures stage by stage.** Effective
   vertical stress, pore pressure, active pressure behind, passive
   pressure in front of the toe. Add surcharge and water separately;
   never bury water inside an "equivalent fluid" number without saying so.

5. **Check embedment and toe stability.** For a cantilever wall, solve
   horizontal and moment equilibrium about the toe (or use Blum /
   free-earth / fixed-earth idealisation and say which). For a propped
   wall, solve prop load and required embedment together. Apply the
   chosen partial factors / factor of safety to passive resistance —
   passive pressure needs movement to mobilise, so do not take full
   passive at working load without a movement check.

6. **Check basal heave and hydraulic failure.** In clay, compare
   overburden stress at formation with undrained bearing capacity.
   In granular soil with upward flow, compare hydraulic gradient with
   critical gradient. Check uplift on any base slab / plug and
   piping/internal erosion at the toe and through gaps in lagging.

7. **Check global (overall) stability.** Trial slip surfaces passing
   behind, under, and in front of the wall, including surfaces that
   go below the toe and behind anchors. Use limit-equilibrium slices
   (e.g. Bishop / Morgenstern-Price) or a recognised chart method for
   screening. The wall section alone passing does not prove the slope
   as a whole passes.

8. **Size structural elements.** Wall bending moment and shear envelope
   per stage; strut axial load including preload, temperature, and
   eccentricity; waler bending between struts; anchor design load,
   free/fixed length, and bond; lagging spanning between soldier piles;
   connections (bolts, welds, bearing) — connections govern surprisingly
   often in temporary works.

9. **Estimate movements.** Cantilever walls move most at the top;
   propped walls bulge between props. Use empirical ratios for screening
   (see formulas) and a beam-on-elastic-foundation or finite-element
   model when neighbours are sensitive. Convert wall deflection to a
   settlement trough behind the wall and compare with asset tolerances.

10. **Design water control.** Decide cut-off vs. dewatering vs. both.
    Estimate inflow, drawdown outside the excavation, settlement from
    drawdown in compressible layers, discharge quality/permits, and
    what happens if pumps stop (standby, alarm, flood-up time).

11. **Detail constructability and safety.** Installation method
    (driven / pressed / bored), vibration, spoil, headroom, sequence
    drawings, exclusion zones, edge protection, access/egress, rescue,
    inspection hold points, and trigger levels for monitoring
    (green / amber / red) with named actions at each level.

12. **Independent check and sensitivity.** Re-run with `phi'` −2 deg,
    water +0.5 m, surcharge +50%, and one prop assumed ineffective
    where consequence warrants. Report which input the answer is most
    sensitive to; that input gets verified first on site.

## Key formulas & checks

Define every symbol at first use in the deliverable. Units below are SI.

### Earth pressure coefficients (Rankine, vertical wall, level surface)

```
Ka = (1 - sin phi') / (1 + sin phi') = tan^2(45deg - phi'/2)
Kp = (1 + sin phi') / (1 - sin phi') = tan^2(45deg + phi'/2)
K0 = 1 - sin phi'        (normally consolidated soil, Jaky)
```

- `Ka`, `Kp`, `K0`: active, passive, at-rest coefficients [-].
- `phi'`: effective angle of shearing resistance [deg].
- Typical `Ka`: phi' 25deg → 0.41; 30deg → 0.33; 35deg → 0.27; 40deg → 0.22.
- Typical `Kp`: phi' 25deg → 2.46; 30deg → 3.00; 35deg → 3.69; 40deg → 4.60.
- Overconsolidated clay: `K0` can exceed 1.0; do not default to Jaky
  for stiff clay, compacted fill, or a wall that cannot yield. A rigid
  basement wall often must be designed closer to `K0` than `Ka`.

Coulomb coefficients with wall friction `delta` [deg] and backfill
slope `beta` [deg] are standard textbook forms; write the form used
in full rather than citing "Coulomb" alone.

### Pressures at depth z

```
sigma_v  = sum(gamma_i * h_i) + q            [kPa]
u        = gamma_w * h_w                     [kPa]
sigma'_v = sigma_v - u                       [kPa]
sigma_a  = Ka * sigma'_v - 2 c' sqrt(Ka) + u   [kPa]
sigma_p  = Kp * sigma'_v + 2 c' sqrt(Kp) + u   [kPa]
```

- `sigma_v`: total vertical stress [kPa = kN/m2].
- `gamma_i`: unit weight of layer i [kN/m3]; typical moist soil
  17–20, saturated 19–21, concrete 24, water `gamma_w` = 9.81.
- `h_i`: layer thickness [m]; `q`: uniform surcharge [kPa].
- `u`: pore-water pressure [kPa]; `h_w`: head of water above point [m].
- `c'`: effective cohesion [kPa]; take `c' = 0` for long-term checks
  in most soils unless testing justifies otherwise. Tension cracks:
  ignore negative `sigma_a`; assume crack may fill with water where
  that is credible, adding hydrostatic pressure in the crack.
- Depth of tension crack (cohesive soil): `z0 = 2 c' / (gamma sqrt(Ka))` [m].

Resultant of a triangular distribution over depth `H` [m]:
`Pa = 0.5 * Ka * gamma * H^2` [kN/m run], acting at `H/3` above base.
Trapezoidal / layered distributions: integrate numerically in slices
of ≤ 0.25 m and show the slice table or a pressure diagram.

### Surcharge effects

- Uniform surcharge: `delta_sigma_a = Ka * q` [kPa], rectangular.
- Line load `P` [kN/m] at distance `a` [m] behind wall: use elastic
  (Boussinesq / Flamant) distribution or a 2:1 dispersion screening;
  state which. Screening: spread load at 2 vertical : 1 horizontal
  and apply `Ka` to the added vertical stress at wall depth.
- Adjacent strip footing: check both added wall pressure and whether
  the footing sits inside the active wedge (roughly within
  `H * tan(45deg - phi'/2)` of the wall) — if so, underpinning or a
  stiffer wall may be needed regardless of pressure arithmetic.

### Embedment — free-earth support (single prop, screening)

Take moments about the prop level to solve required embedment `d` [m]
below formation such that factored passive moment ≥ active moment.
Then prop load `R` [kN/m] from horizontal equilibrium:

```
R = Pa_total - Pp_mobilised
```

Apply partial factor on passive (Eurocode 7 approaches vary; a
traditional global factor of 1.5–2.0 on passive resistance or on
`Kp` is common in screening — state the value, never hide it).
Add an overdig allowance below formation (commonly 0.3–0.5 m in
temporary works, more where plant digs blind) before solving.

Cantilever walls: embedment is usually governed by rotation/deflection
and toe stability, not bending strength. Expect `d` roughly
0.5–1.0 × retained height in granular soil as a sanity band only —
always calculate.

### Basal heave (clay, undrained)

```
FS_heave = (Nc * cu) / (gamma * H + q)
```

- `Nc`: bearing-capacity factor [-], about 5.14 for a long strip at
  surface, rising toward ~7–9 for deep/narrow excavations (Skempton /
  Bjerrum–Eide charts).
- `cu`: undrained shear strength below formation [kPa].
- `H`: excavation depth [m]. Screening target: `FS_heave ≥ 1.5`
  temporary, higher for permanent / sensitive neighbours; follow the
  governing code's partial factors where they apply.
- If `FS_heave` is low: deepen wall toe into stronger layer, berm,
  stage the dig, improve ground, or reduce dig depth per bay.

### Hydraulic uplift / piping (granular soil, upward flow)

```
i  = delta_h / L          [-]
ic = gamma' / gamma_w     [-]   (critical gradient, often ~0.9-1.0)
FS_piping = ic / i
```

- `i`: hydraulic gradient [-]; `delta_h`: head difference [m];
  `L`: seepage path length [m]; `gamma' = gamma_sat - gamma_w` [kN/m3].
- Screening target `FS_piping ≥ 1.5–2.0`. Also check uplift pressure
  under a slab/plug: `u_base ≤ (weight of slab + soil) / FS`.

### Struts, walers, anchors

```
Strut design load  N_Ed = R * s_strut * k_stage   [kN]
Waler moment (simply supported screening)  M = w * s_strut^2 / 8  [kNm]
Anchor bond length  L_b = T_Ed / (pi * D * tau_bond)   [m]
```

- `s_strut`: horizontal strut spacing [m], commonly 3–6 m.
- `k_stage`: allowance ≥ 1.0 for preload, temperature, eccentricity,
  and load redistribution; state it (1.1–1.25 is a common screening
  allowance, not a code value).
- `w`: waler line load [kN/m] = wall reaction per metre run.
- `T_Ed`: anchor design load [kN]; `D`: grout body diameter [m],
  typically 0.10–0.20 m; `tau_bond`: ultimate bond stress [kPa] from
  ground type and, for real work, from site anchor trials — never
  from a table alone for permanent anchors.
- Strut buckling: check effective length with actual end conditions
  and any intermediate bracing / king posts; long struts across wide
  excavations are buckling-governed. Temperature: restrained steel
  strut, `delta_N ≈ E * A * alpha * delta_T` with `alpha ≈ 12e-6 /K`;
  a 20 K swing can add a large load — allow movement or design for it.
- Anchor free length must carry the fixed length beyond the active
  wedge / potential slip surface, plus a margin (commonly ≥ 1.5 m or
  beyond a line at `45deg + phi'/2` from the toe — state the rule used).

### Wall structural check (per metre run)

```
M_Ed [kNm/m]  from staged pressure diagram (envelope, not one stage)
sigma = M_Ed / Z   [kPa -> MPa]   for steel sheet piles (elastic screening)
```

- `Z`: elastic section modulus [m3/m]. Compare with `fy / gamma_M`.
- Reinforced concrete piles/walls: design as RC section per ACI 318 /
  Eurocode 2 with crack-width limits where water retention matters
  (often 0.2–0.3 mm). Check shear, and pile-to-capping-beam connection.
- Corrosion: deduct allowance from steel thickness before computing
  `Z` for permanent works; rates depend on soil/water aggressivity.

### Movement screening

- Cantilever wall top deflection: often 0.5–2% of `H` in granular soil,
  more in soft clay — screening only.
- Propped wall max deflection: often 0.1–0.5% of `H` with good
  workmanship and stiff props; soft clay / deep digs can exceed this.
- Settlement trough behind wall: max settlement commonly 0.5–1.0 ×
  max wall deflection, extending roughly 1–2 × `H` behind the wall
  (wider in clay). Compare angular distortion with asset limits:
  e.g. 1:500 cautious for sensitive buildings, 1:300–1:150 increasing
  damage risk for masonry — use asset-specific criteria, not these
  screening numbers, for decisions.
- If predicted movement exceeds tolerance: stiffer wall (higher `EI`),
  more prop levels, preload, berms, top-down construction, compensation
  grouting, or underpinning — in that order of usual practicality.

### Dewatering inflow (screening, Dupuit-type)

```
Q ≈ k * (H1^2 - H2^2) / (2 * L)    [m3/s per m run, unconfined, 1-D]
```

- `k`: permeability [m/s]; `H1`, `H2`: saturated thickness up/downstream
  [m]; `L`: flow path [m]. For a pit, use equivalent-well formulas and
  state radius of influence assumed. Always add standby capacity
  (commonly 100% standby pumps) and a power-failure plan.

## Common failure modes

- **Toe kick-out / insufficient embedment:** passive zone over-dug,
  softened by water, or factored too optimistically. Mitigate with
  overdig allowance, toe into competent layer, berm left in place
  until props are in.
- **Basal heave in clay:** dig too deep/fast, `cu` overestimated, or
  surcharge at crest ignored. Watch for formation rising, wall toe
  moving in, cracks behind crest.
- **Hydraulic failure / piping:** upward gradient boils formation,
  fines wash through lagging gaps, voids form behind wall, sudden
  settlement. Filter/drainage detail matters as much as strength.
- **Prop or connection failure:** strut buckling, waler twisting,
  bolt group undersized, preload lost, prop removed early for access.
  Temporary-works failures are disproportionately connection and
  sequence failures, not section-size failures.
- **Anchor creep / bond failure:** fixed length in creeping clay,
  group effect, corrosion of unprotected tendon, fixed length inside
  the moving wedge.
- **Excess movement without collapse:** wall "passes" strength but
  cracks the neighbour, breaks a utility, or jams the permanent works.
  Serviceability often governs in urban excavations.
- **Water behind wall underestimated:** perched water, leaking main,
  storm filling tension crack, dewatering shutdown. Design for a
  credible high water level, not the level on the day of the visit.
- **Surcharge creep:** spoil heap, mixer, or crane moves closer than
  assumed. Paint surcharge exclusion zones on the ground and drawings.
- **Installation damage:** driven piles refuse / deflect on obstructions,
  bored piles neck in water-bearing granular soil, diaphragm wall
  trench collapses in slurry. Specify refusal / deviation criteria.
- **Stage not analysed:** intermediate dig with cantilever span longer
  than final propped span; slab cast but not yet at strength when
  props below are struck.

## Verification checklist

- [ ] Section drawing exists for every stage, with water both sides.
- [ ] `phi'`, `c'`, `cu`, `gamma`, `k` each have a source or are
      flagged as assumptions with sensitivity runs.
- [ ] `Ka`/`Kp`/`K0` choice justified; rigid-wall `K0` case considered.
- [ ] Water pressures added separately; high-water case checked.
- [ ] Surcharge values and exclusion distances stated on drawing.
- [ ] Embedment solved with stated partial factor / FS and overdig.
- [ ] Basal heave FS and piping/uplift FS computed and pass criteria.
- [ ] Global stability checked, including below-toe surfaces.
- [ ] Wall moment/shear envelope across all stages, not just final.
- [ ] Strut buckling, waler bending/torsion, connections checked.
- [ ] Anchor free length clears wedge; bond from trials or flagged.
- [ ] Deflection and settlement trough vs. neighbour tolerances.
- [ ] Dewatering inflow, drawdown settlement, standby, discharge.
- [ ] Corrosion allowance / design life consistent with temporary vs.
      permanent classification.
- [ ] Monitoring plan: instruments, frequency, green/amber/red
      trigger levels, named action and owner at each level.
- [ ] Sequence drawings, hold points, prop-removal criteria (concrete
      strength / backfill level) stated.
- [ ] Sensitivity runs done; governing input identified for site
      verification.
- [ ] Exclusions and need for licensed geotechnical design stated.

## Output format

Produce, in this order:

1. **Summary table:** system chosen, `H`, embedment `d`, prop/anchor
   levels and loads, governing limit state, predicted max deflection
   and settlement, pass/fail per check.
2. **Assumptions register:** every input, value, unit, source, and
   whether assumed or measured.
3. **Section sketch description:** geometry, layers, water, stages
   (ASCII or table if no drawing tool is available).
4. **Calculations:** pressure diagrams per stage (table of depth vs.
   `sigma_a`, `u`, `sigma_p`), equilibrium, embedment, heave, piping,
   global stability, structural sizing — each with formula, substituted
   numbers with units, and result.
5. **Movement and neighbour assessment.**
6. **Water control plan** with inflow estimate and standby provision.
7. **Construction sequence and monitoring plan** with trigger levels.
8. **Risks, exclusions, and next verifications** (investigation,
   anchor trials, utility survey, condition survey of neighbours).

State units on every number. Round final dimensions up to buildable
increments (pile length 0.5 m, strut spacing 0.25 m) and re-check after
rounding. Never present a screening estimate as a construction design.
