---
name: mep-routing-coordination
description: Use when routing and coordinating mechanical, electrical, and plumbing services in a building or invention — ducts, pipes, cable tray, busway, sprinklers, and drainage — including space allocation, clash avoidance, falls, clearances, supports, access, and pressure-drop / voltage-drop checks along the route.
---

# MEP Routing & Coordination

## Purpose

Route building services so they fit in the available void, can be
installed and maintained, meet hydraulic/electrical performance along
the actual routed length (not the straight-line distance), and do not
clash with structure, architecture, or each other. Most MEP failures
are coordination failures discovered on site: a duct that fits on a
plan but leaves no room for its insulation, flange, damper actuator,
or the person who must maintain it.

This skill covers routing, space coordination, and route-dependent
checks. It does not replace discipline design (load calculations,
equipment selection, fire strategy, electrical protection studies)
or a BIM clash-detection run on a real model. State that boundary.

Reference families to consult (do not reproduce their text): ASHRAE
handbooks and SMACNA duct construction / HVAC systems duct design,
CIBSE guides (e.g. AM12, Guide B/C) for UK practice, NFPA 13 for
sprinklers, NFPA 70 (NEC) / IEC 60364 for electrical clearances and
cable installation, ASME B31 / EN 13480 for piping where applicable,
and local plumbing, fire, and building codes for separations,
fire-stopping, and access requirements.

## When to use

- Allocating ceiling void / riser / plant-room space among ducts,
  pipes, cable tray, busway, sprinklers, and structure.
- Checking a proposed route: length, bends, falls, headroom, supports,
  expansion, insulation, valves/dampers, access panels.
- Resolving a clash: which service moves, by how much, and what the
  knock-on effect is on pressure drop, drainage fall, or clearance.
- Sizing a riser/shaft for a multi-storey building or a service spine
  for a prototype / test facility.
- Reviewing drawings/models for maintainability: filter pull, coil
  pull, valve access, cable pulling, damper testing, meter reading.
- Estimating route-dependent quantities: duct/pipe/tray lengths,
  fitting counts, support counts, insulation area, fire-stopping.
- Planning installation sequence in a congested void or plant room.

## Inputs needed

### Space and structure

- Floor-to-floor height [m], slab/beam depths, beam positions and
  permitted penetration zones, ceiling type and void depth [mm].
- Grid, column positions, core/riser locations and internal dimensions.
- Finished ceiling height requirement and minimum clear headroom in
  corridors, plant rooms, car parks, loading areas [m].
- Structural capacity for suspended loads [kN/m2 or kN per hanger],
  slab type (post-tensioned slabs restrict fixings/penetrations),
  permitted hanger fixing types.
- Fire compartments, fire rating of floors/walls penetrated [min],
  smoke-control zones, acoustic separation requirements.

### Services to route (per system)

- System, fluid/medium, design flow rate, temperature/pressure,
  pipe/duct material, insulation type and thickness [mm].
- Size basis: velocity, pressure-drop rate, or code minimum — state it.
- Valves, dampers, filters, meters, traps, vents, drains: locations
  needing access, and access clearance required [mm].
- Slope/fall requirement: condensate, drainage, steam, refrigerant,
  rainwater — minimum gradient and direction.
- Separation requirements: electrical vs. water, hot vs. cold,
  potable vs. non-potable, data vs. power, gas vs. ignition sources.
- Expansion/contraction: temperature range, anchor/guide points,
  expansion loops/bellows, flexible connections at equipment/building
  movement joints.

### Performance targets

- Fan/pump duty point and allowable route pressure drop [Pa / kPa].
- Electrical: voltage drop limit [%], cable grouping/derating,
  tray fill limit, bend radius, segregation of voltage bands.
- Noise criteria in occupied rooms [NR/NC or dBA] — duct velocity
  and fitting choices affect regenerated noise.
- Energy: insulation thickness vs. heat loss/gain, duct leakage class.

### Logistics

- Largest item to pass through the route/void (AHU section, chiller,
  switchboard, tank): dimensions, weight, delivery path, lifting points.
- Installation sequence constraints, prefabrication module sizes,
  crane/hoist access, working hours, live-building constraints.
- Maintenance regime: who accesses what, how often, with what tools,
  ladder/platform/MEWP reach, isolation and drain-down points.

If void depth, beam positions, or insulation thickness are unknown,
state assumed values and show how much margin remains; do not route
to a zero-margin fit.

## Method

1. **Inventory every service in the zone.** List each duct, pipe,
   tray, busway, sprinkler main/branch, and containment with size,
   insulation, and fittings allowance. Forgotten services (condensate,
   sprinkler, BMS cabling, earthing, gas, medical/process pipework)
   are the usual cause of void overflow.

2. **Set the coordination hierarchy.** Agree priority order before
   routing, typically: (a) gravity drainage / falls that cannot rise,
   (b) large ducts and busway (hard to bend, costly to offset),
   (c) sprinkler mains and pressurised pipework, (d) cable tray /
   containment, (e) small pipework and flexible final connections.
   Structure and fire compartment lines outrank all services.

3. **Allocate zones in section.** Draw the void cross-section to scale:
   structure, each service with insulation and clearance, ceiling,
   access zone. Check the worst section (riser exit, corridor crossing,
   plant-room entry), not the typical section. Keep a stated spare
   capacity (commonly 10–25% of riser/void area for future services
   in commercial buildings — agree the figure, do not assume zero).

4. **Route in plan with real fittings.** Use actual bend radii,
   tee/branch geometry, valve/damper lengths, flange widths, and
   insulation on bends. A centreline polyline is not a route.
   Count fittings as you go; they drive pressure drop and cost.

5. **Check falls and levels end-to-end.** For every gravity system,
   tabulate invert level at start, each change, and outfall; verify
   gradient everywhere, cover depth, and clearance under beams.
   For pressurised systems, check high-point venting and low-point
   draining along the actual profile.

6. **Run route-dependent performance checks.** Duct/pipe pressure
   drop over routed length + fittings; pump/fan duty margin; cable
   voltage drop over routed length; refrigerant line length/height
   limits per manufacturer; sprinkler hydraulic remote area along
   actual pipe route. Re-check after every reroute — a clash fix
   that adds 20 m and six bends is a design change.

7. **Coordinate supports and penetrations.** Hanger spacing by size/
   material/code, support load per hanger, fixing type into structure,
   shared trapeze vs. independent supports, seismic bracing where
   required, penetration sleeves, fire-stopping system per penetration
   type/rating, acoustic sealing. No support may hang from another
   service unless designed for it.

8. **Check access and maintenance clearances.** Valve/damper/filter/
   coil/fan access, electrical working clearances, meter reading,
   sprinkler head clearance below obstructions, access panel sizes
   and locations in ceilings/walls, safe access route (ladder,
   platform, walkway) — drawn, not asserted.

9. **Resolve clashes by rule, not by eye.** For each clash: services
   involved, overlap [mm], hierarchy decision, offset geometry,
   performance impact, cost/programme impact. Hard clashes (solids
   intersect), clearance clashes (insulation/access/maintenance
   envelope), and workflow clashes (cannot install in sequence)
   are all clashes.

10. **Freeze and document.** Coordinated section(s), riser schedule,
    penetration schedule, support schedule, access panel schedule,
    and a list of remaining assumptions/tolerances. State installation
    tolerance allowed (commonly ±10–25 mm for services) and confirm
    the design still fits at worst tolerance.

## Key formulas & checks

Define every symbol at first use. Units SI.

### Void / riser space budget

```
Void_required = sum(service_depth_i + insulation_i + clearance_i)
              + structure_allowance + tolerance        [mm]
Utilisation = A_services / A_riser_or_void             [-]
```

- `service_depth_i`: duct/pipe/tray depth including flanges,
  stiffeners, valve/damper actuators, tray cover, cable bend space.
- Clearances: allow typically 25–50 mm between insulated services
  for installation, more where access is needed; electrical working
  clearances per code are often 900–1,200 mm in front of switchgear.
- Riser utilisation above ~70–80% of gross shaft area usually means
  unbuildable or unmaintainable; target 50–70% at design stage to
  leave installation and future capacity. State the basis.
- Duct aspect ratio: keep width:depth ≤ about 4:1 where possible;
  high aspect ratios raise pressure drop, leakage, noise, and cost.

### Duct pressure drop (route check)

```
delta_p = (f * L / Dh + sum(K_fitting)) * (rho * v^2 / 2)   [Pa]
Dh = 4 * A / P_wetted                                        [m]
v = Q / A                                                    [m/s]
```

- `delta_p`: pressure loss [Pa]; `f`: friction factor [-];
  `L`: routed straight length [m]; `Dh`: hydraulic diameter [m];
  `K_fitting`: loss coefficient per bend/tee/damper/terminal [-];
  `rho`: air density [kg/m3], ~1.2; `v`: velocity [m/s];
  `Q`: volume flow [m3/s]; `A`: duct cross-section [m2].
- Screening velocities: main ducts 5–9 m/s, branches 3–6 m/s,
  low-noise occupied zones lower; pressure-drop rate commonly
  0.8–1.5 Pa/m for mains in efficient design. Verify against fan
  duty and noise criteria — velocity is an acoustic choice too.
- Equivalent length method is acceptable for screening if fitting
  equivalent lengths are tabulated; state the table/source used.

### Pipe pressure drop and pump head

```
delta_p = (f * L / D + sum(K)) * (rho * v^2 / 2)     [Pa]
H_pump = delta_p_total / (rho * g) + delta_z + H_terminal   [m]
v = 4 Q / (pi D^2)                                    [m/s]
```

- `D`: internal diameter [m]; `Q`: volume flow [m3/s];
  `delta_z`: static lift [m] (zero net in a closed loop, but check
  pressurisation / NPSH separately); `H_terminal`: coil/valve/
  terminal pressure drop converted to head [m].
- Screening velocities: heating/chilled water mains 1.0–2.5 m/s,
  domestic water 1.0–2.0 m/s (noise/erosion), drainage by fall not
  velocity. Pressure-drop rate often 100–300 Pa/m for water mains.
- Check index run (longest/highest-loss circuit) and balancing:
  nearer branches need balancing valves / PICVs; route changes move
  the index run.

### Gravity drainage falls

```
Gradient = fall / length        [-]  e.g. 1:40 = 0.025
Invert_out = Invert_in - Gradient * L   [m]
```

- Typical minimum gradients (verify local code): small-bore waste
  1:40 to 1:20; soil branches ~1:40; below-ground drains 1:40 to
  1:100 depending on diameter/flow. Self-cleansing velocity target
  roughly 0.7–1.0 m/s at design flow for foul drains.
- A 1:40 fall over 20 m drops 500 mm — often more than the whole
  ceiling void. Route drainage first, shortest path to stack/outfall.
- Check cover, bedding, access chambers at direction/gradient
  changes, venting, and backflow/flood level vs. lowest fixture.

### Cable tray, voltage drop, segregation

```
Tray_fill = sum(cable_CSA_overall) / A_tray_usable      [-]
delta_V = sqrt(3) * I * L_route * (R cos phi + X sin phi) / 1000  [V]
delta_V_pct = delta_V / V_nominal * 100                  [%]
```

- `I`: load current [A]; `L_route`: routed length one way [m];
  `R`, `X`: conductor resistance/reactance [ohm/km] at operating
  temperature; `phi`: load power-factor angle.
- Common voltage-drop limits: ~3% lighting / 5% other uses (NEC
  guidance) or per IEC/local code — state the limit applied and
  whether it is from origin or sub-distribution board.
- Tray fill and cable grouping derate current capacity; a route
  through a hot plant room or grouped with other circuits changes
  cable size. Bend radius commonly ≥ 6–12 × cable overall diameter
  depending on cable type — check at tray bends and equipment entry.
- Segregation: power vs. data / ELV separation distances per code/
  manufacturer (often 50–300 mm or metallic divider); water services
  should not run directly above switchgear / busway — reroute or
  provide drained containment and state the risk decision.

### Thermal expansion

```
delta_L = alpha * L * delta_T        [m]
```

- `alpha`: expansion coefficient [1/K] — steel ~12e-6, copper
  ~17e-6, PVC ~50–80e-6, HDPE ~150–200e-6.
- `L`: unrestrained length [m]; `delta_T`: temperature swing [K].
- Example: 30 m steel pipe, delta_T 60 K → 21.6 mm movement.
  Provide loops, bellows, sliding guides, and anchors so movement
  does not load equipment nozzles, break fire-stopping, or bow
  long straight runs into adjacent services. Plastic drainage needs
  expansion sockets / slip joints per manufacturer spacing.

### Supports and suspended load

```
Load_per_hanger = (w_service + w_fluid + w_insulation) * s_hanger
                  * k_factor                              [kN]
```

- `w`: weight per metre [kN/m]; `s_hanger`: spacing [m] per material/
  size/code (e.g. steel pipe supports commonly 2–4 m, duct hangers
  1.5–3 m, plastic pipe closer — verify tables); `k_factor` ≥ 1.0
  for water-filled test condition, fittings, and future services.
- Hydrostatic test weight (pipe full of water) often governs over
  operating weight for gas/steam/refrigerant lines — check both.
- Fixings into post-tensioned slabs, hollow-core planks, or steel
  deck each have specific permitted anchors and edge distances;
  "fix to slab soffit" is not a support design.

### Insulation and heat loss/gain (screening)

```
q_loss = U * pi * D_outer * L * (T_fluid - T_ambient)   [W]
```

- `U`: overall heat-transfer coefficient of insulated pipe
  [W/(m2·K)] from insulation conductivity/thickness; `D_outer`:
  outside diameter over insulation [m].
- Check condensation risk on cold services: insulation + vapour
  barrier must keep surface above dew point at design humidity;
  uninsulated valves/flanges are condensation and corrosion points.
  Route cold pipes below hot pipes / electrical where drips would
  otherwise fall on them — or insulate and tray them.

### Clearance quick checks

- Sprinkler heads: clearance below ceiling and from obstructions
  per NFPA 13 / local code; wide ducts (> ~300 mm) may need heads
  below them. Coordinate duct layout with head layout, not after.
- Fire dampers at compartment penetrations: access for inspection/
  testing, fusible link / actuator clearance, ductwork support
  independent of damper frame.
- Busway: plug-in unit access, joint access, hanger spacing,
  separation from water, temperature derating in hot voids.
- Refrigerant: line length, lift, oil traps, insulation, leak
  detection in occupied / enclosed spaces per ASHRAE 15 / EN 378.

## Common failure modes

- **Void overflow by forgotten services:** condensate, sprinkler,
  BMS, earthing, and insulation omitted from the section; ceiling
  drops or services clash at the riser exit.
- **Drainage that cannot fall:** route drawn flat in plan; invert
  levels prove it needs to rise through a beam. Gravity wins —
  reroute everything else.
- **Clash fix that breaks performance:** added bends/length push
  fan/pump off duty, voltage drop over limit, refrigerant line
  over manufacturer maximum.
- **No access:** valves, dampers, filters, VAV boxes, fan-coil units
  buried above fixed ceilings with no panel, or panel too small /
  in the wrong place. Maintenance then means demolition.
- **Water over electrics:** chilled-water / sprinkler / drainage
  routed above switchboards, busway, or cable tray without
  containment; one leak becomes an outage or safety incident.
- **Expansion ignored:** long hot runs bow, pull joints, crack
  fire-stopping, load equipment connections; plastic pipes snake
  off supports in summer.
- **Supports as afterthought:** hangers clash with ducts below,
  fixings hit post-tensioning tendons / rebar, trapeze overloaded
  by "one more pipe" added later.
- **Penetrations uncoordinated:** core holes through beams, fire
  walls, or waterproofing drilled on site without sleeves,
  fire-stopping, or structural approval.
- **Noise/vibration transfer:** rigid connections, duct breakout,
  pipework rigidly fixed to lightweight partitions, plant vibration
  into structure. Flexible connectors and acoustic lagging need space.
- **Installation sequence impossible:** each service fits alone,
  but the second/third cannot be installed once the first is in;
  prefabricated modules cannot enter the void/riser.
- **Tolerance stack-up:** design fits at nominal dimensions with
  5 mm spare; site tolerances consume it and every trade forces
  their service in by crushing insulation or bending tray.

## Verification checklist

- [ ] Service inventory complete, including small-bore and controls.
- [ ] Coordination hierarchy agreed and applied to every clash.
- [ ] Worst-case sections drawn to scale with insulation + clearances.
- [ ] Riser/void utilisation calculated; spare capacity stated.
- [ ] Falls tabulated invert-to-invert for every gravity system.
- [ ] Duct/pipe pressure drop over routed length + fittings checked
      against fan/pump duty with margin.
- [ ] Cable voltage drop, grouping derating, bend radius, segregation.
- [ ] Expansion movement calculated; loops/guides/anchors located.
- [ ] Support spacing, hanger loads, fixing type into actual structure.
- [ ] Penetration schedule: size, sleeve, fire/acoustic sealing system.
- [ ] Access panels and maintenance clearances drawn and dimensioned.
- [ ] Sprinkler / fire damper / smoke control coordination checked.
- [ ] Water-over-electrics and hot/cold, power/data separations checked.
- [ ] Delivery/installation sequence and module sizes verified.
- [ ] Tolerances allowed and fit re-checked at worst tolerance.
- [ ] Remaining clashes listed with owner and decision needed.

## Output format

Produce, in this order:

1. **Coordination summary:** zone/riser, void depth available vs.
   required, utilisation %, governing constraint, spare capacity.
2. **Service inventory table:** system, size, insulation, flow/duty,
   route length, fitting count.
3. **Section allocation:** dimensioned description (table or ASCII
   section) of the worst section(s), with clearances.
4. **Route checks:** falls table, duct/pipe pressure drop, voltage
   drop, expansion — formula, substituted numbers with units, limit,
   margin.
5. **Clash register:** each clash, hierarchy decision, offset,
   performance/cost impact, status.
6. **Supports & penetrations schedule** (summary level).
7. **Access & maintenance statement:** panels, clearances, isolation
   and drain-down points.
8. **Assumptions, exclusions, next verifications** (structural
   penetration approval, fire strategy, BIM model run, site survey
   of existing services).

Dimension everything in mm in sections, m in plan lengths. State
whether sizes are internal, external, or over insulation. Never
report a route as "coordinated" from plan view alone — section and
levels are the proof.
