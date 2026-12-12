---
name: spillway-hydraulics
description: Use when sizing or checking a spillway, overflow weir, chute, stilling basin, or dam outlet for discharge capacity, water-surface profile, cavitation, energy dissipation, and freeboard.
---

# Spillway & Hydraulics Checks

## Purpose

Provide a repeatable, first-principles check of a spillway system from
reservoir to downstream channel: can it pass the design flood without
overtopping, choking, cavitating, or destroying its own energy dissipator,
and what margins remain under uncertainty?

This skill covers uncontrolled and gated overflow crests, side-channel
and labyrinth variants at screening level, ogee and broad-crested weirs,
chute flow, hydraulic jumps and stilling basins, flip buckets, culvert /
conduit outlets, and tailwater interaction. It is a checking and
preliminary-sizing method, not a substitute for physical modelling,
2D/3D CFD, or a dam-safety review by a qualified engineer where life
safety is at stake. State that limitation in every deliverable.

Consult, as applicable and in their current editions: USBR design
guidance for small dams and spillway hydraulics, USACE Hydraulic Design
Criteria / EM guidance, FHWA Hydraulic Engineering Circulars (HEC series)
for culverts and channels, and the governing dam-safety regulator's
flood and freeboard criteria. Cite the family and edition consulted;
do not reproduce their text or charts verbatim — recompute from formulas
and record chart-read values with their source.

## When to use

- Sizing a new overflow crest, chute, or stilling basin for an invention,
  pond, tank overflow, small dam, or building / site flood-relief feature.
- Checking an existing spillway against a revised design flood, raised
  crest, blocked-gate case, or changed tailwater.
- Reviewing a calculation package: verifying discharge coefficients,
  profile computation, jump location, basin length, slab uplift, and
  freeboard claims.
- Comparing alternatives (crest length vs. height, chute vs. conduit,
  basin vs. flip bucket) on capacity, footprint, and risk.
- Diagnosing distress: cavitation pitting, slab uplift, side-wall
  overtopping, downstream scour, vibration, or air-demand problems.

Do not use alone for: final design of a high-hazard dam, gated spillway
hoist / structural design, seismic / liquefaction analysis, sediment
routing, or water-quality / fish-passage design. Flag those as separate
specialist scopes.

## Inputs needed

Collect and tabulate before calculating; mark every value as measured,
assumed, or derived, with source and date.

### Hydrology and reservoir

- Design floods: inflow hydrographs or peak flows for each check case
  (e.g. service, design, check / probable maximum flood as the regulator
  defines them), in m3/s or ft3/s — pick one unit system and stay in it.
- Reservoir area–capacity curve, normal pool, crest elevation, dam crest
  elevation, minimum operating level.
- Flood routing assumptions: starting pool, gate operation rule,
  coincident wind / wave setup, debris blockage allowance.
- Downstream tailwater rating curve Q vs. elevation, and its uncertainty
  band (channel change, downstream control, ice, debris).

### Geometry

- Crest type (ogee, broad-crested, sharp, labyrinth, side-channel),
  crest elevation, net crest length, pier / abutment count and thickness,
  approach channel width and depth, contraction geometry.
- Chute: length, slope profile (each reach), width (constant / converging
  / diverging), wall height, cross-section, transitions, aerator slots,
  drain and joint details.
- Energy dissipator: basin floor elevation, length, width, end sill,
  baffle blocks / chute blocks, side-wall profile; or flip-bucket radius,
  lip angle and elevation, plunge-pool depth.
- Materials and roughness: concrete finish, joints / offsets, expected
  ageing; Manning n or equivalent roughness with justification.
- Foundations: uplift drainage, cutoff, anchor details, allowable
  bearing / scour depth, geology at the exit.

### Operating cases

- All gates open; one gate inoperable; gates at partial opening;
  power / hoist failure; debris blockage fraction; ice if relevant.
- Low-flow, design-flow, and check-flow cases — the worst case for jump
  sweep-out is often not the maximum flow.
- Construction / diversion stage if the spillway must pass flows before
  completion.

If any of design flood, crest geometry, or tailwater is missing, stop
and request it or carry it as an explicit, sensitivity-tested assumption.
Never invent a design flood.

## Method

1. **Fix the unit system and datum.** State SI or US customary, vertical
   datum, and elevation reference. Convert once, at input, and show
   conversions. Mixed units are the most common spillway arithmetic error.

2. **Define check cases and acceptance criteria first.** For each case
   list: inflow, starting pool, gate state, blockage, required freeboard,
   and pass/fail rule (e.g. "pool must not exceed dam crest minus
   freeboard; jump must remain in basin; no cavitation index below
   threshold"). Agree criteria before seeing results.

3. **Route the flood or set the pool.** For a reservoir, route the
   hydrograph through storage and the spillway rating to get maximum
   pool and outflow. For a screening check with a fixed pool, state that
   routing was not done and treat outflow = inflow as conservative only
   where storage is genuinely negligible.

4. **Build the crest rating curve Q(H).** Compute discharge over a range
   of heads, not only at design head. Apply approach-velocity head,
   submergence reduction if tailwater drowns the crest, and pier /
   abutment contraction. Plot or tabulate Q vs. pool elevation; check
   monotonicity and smoothness.

5. **Check crest pressure and cavitation at the crest.** For an ogee
   designed for head Hd, operating at H > Hd lowers crest pressure.
   Estimate minimum pressure head and compare with vapour pressure plus
   margin. If H/Hd is well above about 1.3–1.5, expect negative crest
   pressures needing explicit justification or a redesign.

6. **Compute the chute water-surface profile.** Use the standard-step /
   direct-step energy method reach by reach from a control section.
   Supercritical flow: start at the crest / control and step downstream.
   Account for slope changes, width changes, friction, and air bulking
   where velocities are high. Record depth, velocity, Froude number,
   and specific energy at each station.

7. **Check chute containment.** Required wall height = flow depth
   (bulk­ed for air where relevant) + freeboard for waves, roll waves,
   and superelevation on curves. Check every reach, especially slope
   breaks, convergences, and the basin entry. A chute that contains the
   mean depth but not the wave height will overtop.

8. **Check cavitation along the chute.** Compute cavitation index at
   high-velocity, low-pressure points (slope breaks, offsets, aerator
   downstream face). Where index is low and velocity exceeds roughly
   15–20 m/s (50–65 ft/s), surface irregularities matter: specify
   finish tolerances, grinding of offsets, or aeration. Do not claim
   safety from mean pressure alone.

9. **Size / check the energy dissipator.**
   - Stilling basin: find incoming depth y1, velocity V1, Froude Fr1;
     compute sequent depth y2; compare y2 with tailwater depth over the
     basin floor for the full flow range; size basin length and check
     appurtenances; check jump position at low, design, and high flow.
   - Flip bucket: compute jet trajectory, impact distance, plunge-pool
     scour estimate, and clearance from the dam toe and abutments at
     low flow (jet falls close) and high flow (jet travels far).
   - Conduit / culvert outlet: check inlet vs. outlet control, exit
     velocity, and downstream riprap / apron sizing.

10. **Check uplift and slab stability.** Estimate uplift pressure under
    chute and basin slabs for drains working and drains blocked.
    Compare uplift force with slab weight plus anchorage, with the
    project factor of safety. A hydraulically perfect basin that lifts
    its floor slab has failed.

11. **Check downstream scour and exit conditions.** Estimate scour
    depth / riprap size at the exit, verify the exit does not undermine
    the basin, cutoff, or dam toe, and check bank erosion and return
    currents at abutments.

12. **Run sensitivities.** Vary, one at a time and in a worst-credible
    combination: discharge coefficient ±5–10%, roughness over its
    plausible range, tailwater ± its uncertainty band, blockage, and
    starting pool. Report which input the conclusion is most sensitive
    to. A design that passes only at nominal values is not yet a design.

13. **Cross-check by an independent route.** Recompute headline discharge
    with a second formula or a hand estimate (e.g. weir equation vs.
    orifice / energy estimate), and check magnitudes: velocity from
    Torricelli, depth from continuity, energy balance inlet to outlet.
    Investigate any discrepancy over about 5% before reporting.

14. **Report with margins, not just pass/fail.** Give capacity margin,
    freeboard remaining, jump containment margin, and cavitation margin
    for each case, plus the governing case and the next action.

## Key formulas & checks

Use one unit system throughout. Symbols are defined at first use in the
deliverable as well as here.

### Weir / crest discharge

- `Q = C * L_e * H^(3/2)`
  - Q = discharge [m3/s or ft3/s]
  - C = discharge coefficient [m^0.5/s or ft^0.5/s]; typical ogee values
    about 2.0–2.2 in SI (about 3.6–4.0 in US units) near design head,
    lower for broad-crested crests (about 1.6–1.8 SI). Always state the
    source and head range; C varies with H/Hd, approach depth, and
    crest shape — it is not a universal constant.
  - L_e = effective crest length [m or ft], after contraction deduction
  - H = total head on crest = pool elevation − crest elevation +
    approach velocity head [m or ft]

- Contraction deduction (screening form):
  `L_e = L - 2 * (N * K_p + K_a) * H`
  - L = net crest length between abutments, piers excluded [m or ft]
  - N = number of piers; K_p = pier contraction coefficient
    (dimensionless, roughly 0.01–0.02 for rounded piers, higher for
    square); K_a = abutment coefficient (roughly 0.1–0.2 depending on
    rounding). Confirm coefficients from current guidance for the
    actual pier shape; do not reuse screening values for final design.

- Approach velocity head: `h_v = V_a^2 / (2 * g)`
  - V_a = mean approach velocity = Q / approach flow area [m/s]
  - g = 9.81 m/s2 (32.2 ft/s2)

- Submergence: if tailwater rises above crest, free-flow weir formula
  overstates Q. Apply a recognised submergence reduction or model as
  orifice / drowned weir, and state which. Never ignore a drowned crest.

### Specific energy, critical depth, Froude number

- Specific energy: `E = y + V^2 / (2 * g) = y + Q^2 / (2 * g * A^2)`
  - y = flow depth [m]; V = mean velocity [m/s]; A = flow area [m2]
- Critical depth, rectangular channel: `y_c = (q^2 / g)^(1/3)`
  - q = discharge per unit width = Q / B [m2/s]; B = channel width [m]
- Froude number: `Fr = V / sqrt(g * D)`
  - D = hydraulic depth = A / T [m]; T = top width [m].
  - Fr < 1 subcritical, Fr = 1 critical, Fr > 1 supercritical.
    Chute flow is normally strongly supercritical (Fr often 3–10);
    a computed Fr near 1 on a steep chute signals an error or a choke.

### Friction and profile

- Manning (SI): `V = (1/n) * R^(2/3) * S_f^(1/2)`; `Q = V * A`
  - n = Manning roughness [s/m^(1/3)]; finished concrete often
    n ≈ 0.012–0.016 for profile work, higher if aged / jointed.
  - R = hydraulic radius = A / P [m]; P = wetted perimeter [m]
  - S_f = friction slope [m/m], dimensionless
  - US units: `V = (1.486/n) * R^(2/3) * S_f^(1/2)`, R in ft, V in ft/s.
- Energy equation between sections 1 and 2:
  `z1 + y1 + alpha1*V1^2/(2g) = z2 + y2 + alpha2*V2^2/(2g) + h_f + h_local`
  - z = bed elevation [m]; alpha = kinetic-energy correction
    (dimensionless, about 1.0–1.1 for screening);
    h_f = S_f,avg * reach length [m]; h_local = local losses [m].
  - Solve stepwise; iterate because S_f depends on depth.

### Hydraulic jump and stilling basin

- Sequent (conjugate) depth, rectangular horizontal basin:
  `y2 = (y1/2) * (sqrt(1 + 8*Fr1^2) - 1)`
  - y1, Fr1 = depth [m] and Froude number entering the jump;
    y2 = depth after the jump [m].
- Jump length (screening): `L_j ≈ 6 * y2` for a free jump; basins with
  chute blocks, baffle blocks, and end sill are commonly shorter,
  often in the range 3–5 * y2 depending on Fr1 and appurtenances.
  State which basis is used; do not shorten a basin on screening
  formulas alone.
- Tailwater check: tailwater depth over basin floor, y_t [m], must be
  at least about y2 (with project margin, commonly y_t / y2 ≥ 1.0 and
  often designed near 1.05–1.10 at design flow) across the operating
  range, or the jump sweeps out. Excess tailwater (y_t >> y2) drowns
  the jump and can also be damaging — check both bounds.
- Energy loss in jump:
  `delta_E = (y2 - y1)^3 / (4 * y1 * y2)` [m]. Sanity-check that the
  basin, not the downstream channel, absorbs this energy.

### Cavitation

- Cavitation index: `sigma = (p0 - p_v) / (rho * V^2 / 2)`
  - p0 = local reference (mean) absolute pressure [Pa];
    p_v = vapour pressure of water at site temperature [Pa]
    (about 2.3 kPa at 20 °C);
    rho = water density [kg/m3], about 1000;
    V = local velocity [m/s].
  - Equivalent head form: `sigma = (h_atm + h_pressure - h_vapour) /
    (V^2/(2g))`, all heads in m of water; h_atm falls with altitude
    (about 10.3 m at sea level).
  - Screening guidance: incipient cavitation on smooth surfaces often
    begins around sigma ≈ 0.2–0.3; offsets and roughness raise the
    critical sigma. Treat sigma below about 0.25 at high velocity as
    a flag requiring aeration, reshaping, or specialist review — not
    as a precise pass/fail line.

### Flip bucket trajectory (screening, no air drag)

- Exit velocity V0 [m/s] at lip angle theta above horizontal [degrees],
  lip elevation z_lip [m], impact water / bed elevation z_imp [m]:
  - Horizontal distance to fall to z_imp:
    solve `z_imp = z_lip + x*tan(theta) - g*x^2/(2*V0^2*cos^2(theta))`
    for x [m]. Report x at minimum and maximum flow; the minimum-flow
    jet landing near the toe is a common governing case.
- Scour estimates are empirical and geology-dependent; present a range
  from at least two methods and never a single precise depth.

### Freeboard

- `Freeboard = dam crest elevation - maximum pool elevation
  - wave runup allowance - settlement allowance` [m].
- Required freeboard comes from the regulator / project criteria, not
  from habit. State required vs. provided for each flood case,
  including wind setup where fetch is significant.

### Uplift (screening)

- Uplift pressure at a point under slab: `u = rho * g * h_u`
  - h_u = pressure head at that point [m], interpolated between
    upstream head and drain / downstream head for each drain condition.
- Factor of safety against uplift:
  `FS = (slab weight + anchorage force) / uplift force` (dimensionless).
  Use the project-required FS; if none is given, flag the gap rather
  than assuming one.

## Common failure modes

- **Design flood understated or routing omitted.** Capacity looks fine
  until the hydrograph is routed from a full pool. Always state starting
  pool and whether routing was done.
- **Constant discharge coefficient.** Using one C for all heads, ignoring
  approach velocity, contraction, or submergence, overstates capacity
  exactly when it matters.
- **Profile stepped the wrong way.** Supercritical profiles computed
  upstream from tailwater, or subcritical profiles from the crest,
  produce plausible-looking wrong depths.
- **Mean depth contained, waves not.** Roll waves, cross-waves from
  piers / convergences, and curve superelevation overtop chute walls
  that pass a mean-depth check.
- **Air bulking ignored.** High-velocity chute flow entrains air and
  bulks; unbulked depth understates wall height and basin entry depth.
- **Cavitation at details, not averages.** Offsets at joints, gate slots,
  and slope breaks pit concrete while reach-average sigma looks safe.
- **Jump sweep-out at intermediate flow.** Basin checked only at maximum
  Q; at a lower Q the tailwater is too low and the jump leaves the basin.
- **Drowned jump.** Excess tailwater pushes the jump onto the chute,
  causing vibration and wall overtopping.
- **Slab uplift with blocked drains.** Drains assumed perfect forever;
  blocked-drain case lifts chute or basin slabs.
- **Flip jet too close at low flow.** Scour hole migrates back to the
  dam toe; or jet strikes an abutment / opposite bank at high flow.
- **Tailwater curve taken as exact.** Channel change, debris, or a
  downstream structure shifts tailwater and invalidates basin design.
- **Blockage ignored.** Debris, ice, or one inoperable gate removes
  capacity that the freeboard calculation assumed present.
- **Unit and datum mixing.** ft vs. m, crest vs. pool elevation, gauge
  vs. absolute pressure in cavitation checks.
- **Exit scour undermining.** Riprap sized for velocity but not placed
  deep / wide enough; toe and cutoff exposed over time.

## Verification checklist

- [ ] Unit system, datum, and sign conventions stated; conversions shown
- [ ] Design / check floods, starting pool, gate and blockage cases listed
- [ ] Routing done, or its omission stated with justification
- [ ] Crest rating Q(H) tabulated over a range, not a single point
- [ ] C source, H/Hd range, contraction, approach head, submergence handled
- [ ] Crest pressure checked at maximum H/Hd
- [ ] Chute profile stepped in correct direction; depth, V, Fr, E tabulated
- [ ] Wall height checked with waves / bulking / superelevation + freeboard
- [ ] Cavitation index checked at slope breaks and details, altitude included
- [ ] y1, Fr1, y2, basin length, and y_t/y2 checked across full flow range
- [ ] Flip-bucket trajectory checked at min and max flow (if applicable)
- [ ] Uplift checked with drains working and blocked; FS stated
- [ ] Downstream scour / riprap and abutment return currents addressed
- [ ] Sensitivities run: C, roughness, tailwater, blockage, starting pool
- [ ] Independent magnitude cross-check agrees within about 5%
- [ ] Freeboard required vs. provided for each case, wave/settlement included
- [ ] Limitations stated: screening vs. final design, modelling still needed

## Output format

Produce a structured check note containing:

1. **Summary table** — each check case, governing result, margin, verdict.
2. **Inputs table** — value, unit, source, measured/assumed/derived flag.
3. **Rating curve** — Q vs. pool elevation table (and chart if tooling allows).
4. **Profile table** — station, bed elevation, depth, velocity, Fr, E,
   required wall height.
5. **Dissipator check** — y1, Fr1, y2, y_t, y_t/y2, basin length required
   vs. provided, for low / design / high flow.
6. **Cavitation and uplift checks** — locations, indices / FS, thresholds used.
7. **Sensitivity results** — what changes the verdict, and by how much.
8. **Findings and recommendations** — numbered, each tied to a calculation
   line; distinguish "fails criterion", "passes with small margin", and
   "cannot verify — input missing".
9. **Limitations and next steps** — modelling, survey, geotechnical, or
   regulator inputs still required.

Never report a single capacity number without its case, assumptions,
and margin. Round results to sensible precision (discharge to 3
significant figures at most) and keep full precision only in workings.
