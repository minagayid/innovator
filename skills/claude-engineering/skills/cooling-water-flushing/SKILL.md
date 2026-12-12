---
name: cooling-water-flushing
description: Use when designing, checking, or planning flushing, cleaning, passivation, and commissioning of cooling-water and closed-loop hydronic systems — chilled water, condenser water, heating water, process cooling — including flush velocity, flow, duration, filtration, water quality, and acceptance criteria.
---

# Cooling Water Systems & Flushing Plans

## Purpose

Plan and verify the flushing and cleaning of water systems so that
construction debris, mill scale, welding slag, jointing compound,
and corrosion products are removed before they foul coils, control
valves, plate heat exchangers, chillers, and pumps — and so the
system is left filled with treated water of known quality, vented,
and ready for balancing and commissioning. Inadequate flushing is a
leading cause of early-life blockages, underperformance, and warranty
disputes; over-aggressive flushing can damage components and waste
water.

This skill covers flushing/cleaning planning and checks for building
and process cooling/heating water. It does not replace chemical
treatment vendor design, Legionella risk assessment, or local
discharge-permit conditions. State those boundaries in the deliverable.

Reference families to consult (do not reproduce their text): ASHRAE
guidelines/handbooks for water systems and commissioning (e.g.
ASHRAE Guideline 1 / 0 commissioning process), BSRIA BG 29
(pre-commission cleaning of pipework) and BG 50 (water treatment)
for UK practice, CIBSE AM14 / Guide B, VDI 2035 for heating-water
quality, cooling-tower / Legionella guidance (ASHRAE Guideline 12,
local health codes), and equipment manufacturers' water-quality and
flushing requirements for chillers, boilers, and heat exchangers.

## When to use

- New chilled-water, condenser-water, heating-water, or process-
  cooling pipework before first fill / commissioning.
- Existing system after modification, repair, contamination event,
  or chronic fouling/blockage complaints.
- Checking a contractor's flushing method statement: flow, velocity,
  sequence, filtration, duration, discharge, acceptance tests.
- Sizing temporary flushing pumps, hoses, filters/separators, and
  discharge arrangements for a given system volume and layout.
- Deciding between mains flushing, pumped flushing, chemical
  cleaning, passivation, and biocide treatment — and in what order.
- Setting water-quality acceptance criteria and sampling plan at
  handover and during early operation.
- Cooling-tower basin / condenser-water cleaning and disinfection
  planning (with Legionella controls as a separate requirement).

## Inputs needed

### System definition

- System type: closed loop (CHW / HHW / process) vs. open
  recirculating (condenser water / cooling tower) vs. once-through.
- Pipework layout: lengths, diameters, materials (steel, copper,
  plastic, stainless), highest/lowest points, dead legs, branches.
- System water volume `V_sys` [L or m3], calculated, not guessed.
- Equipment in circuit: chillers, boilers, coils, plate heat
  exchangers (channel size / fouling sensitivity), control valves
  (PICV / modulating — small orifices), pumps, air/dirt separators,
  pressurisation unit, expansion vessel, dosing pot / treatment plant.
- Components to bypass/isolate during flushing: plate exchangers,
  coils, control valves, meters, sensors — per manufacturer limits.
- Design flow rates per branch/main [L/s], design velocities,
  pump duties (installed pumps usable for flushing or not).

### Water and discharge

- Fill water source quality: hardness, alkalinity, chlorides,
  conductivity, pH; mains flow/pressure available for flushing.
- Discharge route: drain/sewer capacity [L/s], permit limits
  (temperature, pH, solids, chemicals/biocide), need for settlement/
  filtration before discharge, water-use restrictions.
- Ambient conditions: frost risk during flushing/filling, heat
  tracing, programme window (flushing before insulation/ceiling close).

### Cleanliness and quality targets

- Acceptance criteria: visual clarity, suspended solids / turbidity,
  iron/copper levels, bacteria counts, inhibitor concentration —
  numeric limits with test method, not "clean".
- Treatment regime: inhibitor type/concentration, biocide (open
  systems), pH / conductivity / hardness targets, glycol type and
  concentration if applicable (freeze protection vs. heat transfer).
- Materials compatibility: aluminium components (pH-sensitive),
  mixed metals / galvanic pairs, elastomers vs. chemicals/glycol.
- Manufacturer warranty conditions on water quality and flushing
  evidence (samples, certificates, records).

If system volume, pipe sizes, or bypass arrangements are unknown,
survey/calculate them first; a flushing plan without volume and
velocity is a narrative, not a plan.

## Method

1. **Calculate system volume and map the circuit.** Volume from pipe
   lengths × internal area + equipment volumes. Mark flush loops:
   mains, each branch/riser, terminal circuits; high-point vents,
   low-point drains, flush/drain valves, bypasses around sensitive
   equipment, temporary connections for flushing pump/filters.

2. **Decide cleaning strategy.** Pre-commission cleaning typically:
   (a) dry inspection / debris removal during installation,
   (b) initial flush to remove loose debris, (c) chemical clean if
   specified (degrease / descale / remove mill scale), (d) neutralise
   and flush to acceptance clarity, (e) passivate / dose inhibitor,
   (f) final fill with treated water, vent, pressurise. Open
   condenser-water systems add tower cleaning and disinfection
   steps under Legionella control procedures.

3. **Size flush flow by velocity in each pipe size.** Flushing must
   achieve turbulent scouring velocity in the pipe being flushed —
   commonly at least design velocity, typically 1.0–1.5 m/s minimum
   in mains being cleaned, higher where specified (some guidance
   uses ≥ 1.5 m/s or 1.5× design velocity, capped by erosion/noise/
   pressure limits). Flush branch-by-branch / loop-by-loop: one
   large main flow does not clean small branches if flow takes the
   path of least resistance.

4. **Select flushing equipment.** Temporary pump duty (flow at head
   including filter/hose losses), filter/separator type and micron
   rating staged coarse → fine, hoses/connections, flow measurement,
   discharge handling. Check installed pumps are not used to flush
   debris through themselves/equipment unless manufacturer permits.

5. **Sequence the work.** Flush mains first, then risers/branches,
   then terminals (or per agreed sequence that always moves debris
   toward a drain/filter, never into a clean section or equipment).
   Isolate/bypass sensitive equipment until its circuit is proven
   clean; open terminals one zone at a time to maintain velocity.
   Record valve positions per step — sequence drawings/checklists,
   not memory.

6. **Define duration and turnover criteria.** Flush each loop for a
   minimum number of volume changes and until acceptance criteria
   are met (clarity / solids / sample results), whichever is later.
   Time alone is not acceptance; a clear sample at the return/drain
   with stated turbidity/solids limit is.

7. **Chemical cleaning / treatment (if specified).** Chemical type,
   concentration, temperature, circulation time, materials
   compatibility, neutralisation, discharge compliance, PPE/COSHH
   or local equivalent, and sampling to prove removal/neutralisation.
   Never mix chemicals or discharge biocide/chemical flush to drain
   without permit confirmation.

8. **Final fill, dosing, venting, pressurisation.** Fill with water
   of specified quality (softened / demineralised where required),
   dose inhibitor/glycol to measured concentration, vent high points
   systematically, set cold fill pressure and expansion vessel
   pre-charge, check pressurisation unit, strainers cleaned/inspected
   after flushing, filters replaced.

9. **Sampling and acceptance.** Sample points (flow/return, farthest
   branch, tower basin), parameters, limits, lab vs. site tests,
   witness requirements, certificates/records for warranty and
   handover. Plan early-operation resampling (e.g. 1 week / 1 month)
   because systems often re-foul as deposits mobilise under heat/load.

10. **Handover to balancing/commissioning.** Confirm strainers clean,
    air vented, pressures stable, treatment concentration correct,
    flushing records complete; only then flow balancing and control
    commissioning — balancing a dirty/air-bound system wastes both.

## Key formulas & checks

Define every symbol at first use. Units SI; flow in L/s or m3/s —
state which, every time.

### System volume

```
V_pipe = sum( pi * D_i^2 / 4 * L_i )        [m3]
V_sys  = V_pipe + sum(V_equipment_j)         [m3]
```

- `D_i`: internal diameter of pipe size i [m]; `L_i`: length [m].
- Equipment volumes: chiller/boiler/coil/exchanger/tank volumes
  from manufacturer data [m3]. Underestimating `V_sys` under-doses
  chemicals and under-states flush time and discharge volume.
- Screening: closed CHW/HHW systems often 10–25 L per kW of load
  depending on pipe runs/storage; verify by calculation, use ratio
  only as a sanity check.

### Flush velocity and flow

```
v = 4 Q / (pi D^2)          [m/s]
Q_flush = v_flush * pi * D^2 / 4     [m3/s]  (x1000 for L/s)
Re = v * D / nu             [-]
```

- `Q`: volume flow [m3/s]; `D`: internal diameter [m];
  `v_flush`: target flushing velocity [m/s], commonly 1.0–1.5 m/s
  minimum in the section being flushed, or ≥ design velocity where
  higher; follow project specification / BSRIA-type guidance.
- `Re`: Reynolds number [-]; `nu`: kinematic viscosity [m2/s],
  ~1.0e-6 for water at 20 °C. Turbulent flow (`Re > ~10,000`) is
  needed for scouring; laminar flushing does not clean walls.
- Worked check pattern: DN100 pipe (ID ~0.102 m) at 1.5 m/s needs
  Q ≈ 12.3 L/s. DN200 at 1.5 m/s needs ≈ 49 L/s. Verify mains
  water / flushing pump / discharge drain can sustain the largest
  single-loop flush flow — this often forces loop-by-loop flushing.
- Cap velocity for erosion/noise/pressure: copper and soft materials,
  plastic pipe pressure rating at temperature, and water hammer on
  valve closure all limit how hard a system may be flushed.

### Flush duration / turnovers

```
t_loop = N_turnovers * V_loop / Q_flush      [s]
```

- `N_turnovers`: volume changes per loop [-], commonly specified
  as a minimum (e.g. 3–5 turnovers) plus acceptance clarity —
  state the specified value; do not invent a universal number.
- `V_loop`: volume of loop being flushed [m3]. Total programme time
  is sum over loops plus set-up, chemical circulation, sampling
  turnaround, and refill — flushing a large system is days, not hours.

### Flushing pump head

```
H_flush = H_friction_pipe + H_fittings + H_filter + H_hoses
          + delta_z                              [m]
delta_p = (f L/D + sum(K)) * rho v^2 / 2        [Pa]
```

- Filter pressure drop rises as it loads with debris; size pump
  with dirty-filter allowance and monitor differential pressure —
  a blinded filter silently reduces flush velocity below target.
- `rho`: water density [kg/m3], ~1000; `g = 9.81 m/s2` for
  Pa ↔ m conversion: `H [m] = delta_p [Pa] / (rho g)`.
- Temporary hoses and small-bore flush connections often govern
  head loss; check connection size vs. required `Q_flush` first.

### Chemical / inhibitor dosing

```
M_chemical = C_target * V_sys / f_strength       [kg or L]
```

- `C_target`: target concentration in system water [mg/L or % v/v];
  `f_strength`: product strength fraction [-] from supplier data.
- Dose by measured volume, then verify by sample test (inhibitor
  residual, glycol % by refractometer, pH, conductivity). Glycol:
  state freeze-protection temperature vs. concentration (e.g.
  ~25% propylene glycol ≈ −10 °C protection, product-dependent)
  and its penalties: higher viscosity/pump head, lower heat
  transfer, material compatibility, disposal rules.
- pH screening bands: closed steel/copper systems commonly
  pH 8.5–10.5 with inhibitor; aluminium components often require
  pH ≤ ~8.5 — manufacturer limits govern. Condenser water pH,
  alkalinity, hardness, chlorides, and cycles of concentration
  are controlled to tower/chiller manufacturer limits.

### Water quality acceptance (screening — project spec governs)

- Suspended solids / turbidity: specify numeric limit and method
  (e.g. turbidity NTU, total suspended solids mg/L, or clarity/
  visibility criterion per BSRIA-type guidance).
- Iron/copper: rising iron indicates corrosion; acceptance and
  trend limits per treatment supplier / guidance (often iron
  < 1–3 mg/L in a clean closed system — confirm for project).
- Bacteria: closed systems monitored for aerobic bacteria / SRB /
  pseudomonas where specified; open tower systems under Legionella
  control regime with action levels per local health guidance.
- Conductivity / hardness / chlorides vs. fill-water baseline:
  a large rise indicates contamination, concentration, or wrong fill.
- Always sample after final fill and again in early operation;
  one clean sample during flushing does not prove a clean system.

### Expansion and pressurisation (final fill check)

```
V_expansion = V_sys * (rho_cold/rho_hot - 1)  ≈ V_sys * beta * delta_T
p_cold_fill >= rho * g * H_static + p_margin
```

- `beta`: volumetric expansion coefficient of water [1/K],
  ~0.0003–0.0005 depending on temperature range; heating water
  10 → 80 °C expands roughly 2.5–3%.
- `H_static`: height from pressurisation point to highest point [m];
  `p_margin`: positive pressure at top, commonly 20–50 kPa.
- Vessel size, pre-charge, safety valve setting, and cold/hot
  pressures checked as a set; flushing/filling is when errors here
  first show as air ingress, overflow, or relief discharge.

### Condenser water / cooling tower checks

```
Evap_loss [L/h] ≈ 1.5-1.8 * Q_reject [kW]        (screening)
Blowdown = Evap_loss / (CoC - 1)                  [L/h]
Makeup = Evap_loss + Blowdown + Drift             [L/h]
```

- `CoC`: cycles of concentration [-], commonly 3–6 limited by
  water chemistry / materials. `Q_reject`: heat rejected [kW].
- Tower basin cleaning, fill/nozzle inspection, drift eliminators,
  side-stream filtration (commonly 5–10% of condenser flow where
  fitted), and disinfection procedure are part of the plan, with
  Legionella risk assessment and competent-person requirements
  stated separately — never improvise biocide dosing.

### Discharge check

```
V_discharge_total = sum(V_flush_loops) + V_chemical_flush
                    + V_rinse                        [m3]
Q_discharge_peak = max(Q_flush_loop)                 [L/s]
```

- Compare peak and total with drain/sewer capacity and permit:
  temperature limit, pH range, solids, chemical/biocide content.
  Settlement / filtration / neutralisation sized if required.
  Water volume is a cost and sustainability item — report it.

## Common failure modes

- **Velocity never achieved:** flushing pump / mains supply too
  small, loops too large, branches left open so flow short-circuits;
  debris moves a few metres and resettles. Measure flow per loop.
- **Debris flushed into equipment:** plate exchangers, coils, PICVs,
  meters not bypassed; flushing cleans pipework by fouling the most
  sensitive component. Bypass list is a design deliverable.
- **Strainers/filters blind and are ignored:** differential pressure
  rises, velocity collapses, flushing continues on paper only.
  Monitor, clean/replace, record.
- **Dead legs and low points missed:** capped branches, seldom-used
  circuits, low-point pockets retain debris/water that later
  contaminates the clean system or freezes.
- **Chemical clean without neutralisation/discharge control:**
  pH excursion damages metals/elastomers; illegal discharge;
  chemical residue destroys inhibitor performance.
- **Wrong fill water / no treatment:** hard/chloride-rich fill,
  inhibitor under-dosed because `V_sys` was guessed; corrosion
  and scale begin immediately, warranty void.
- **Air left in system:** high points not vented, pressurisation
  wrong; air locks, noise, corrosion, pump cavitation, balancing
  failure blamed on flushing.
- **Glycol errors:** concentration by guess, wrong glycol type,
  degraded glycol (acidic) reused, heat-transfer/pump penalties
  ignored in duty checks.
- **Open-system biology ignored:** tower/condenser flushing without
  Legionella controls, disinfection, and sampling regime.
- **Records missing:** no flow/velocity logs, sample results, or
  certificates; cleanliness cannot be proven at handover and every
  later blockage becomes a dispute.
- **Programme squeeze:** flushing after ceilings close / insulation
  complete with no access to vents, drains, strainers; leaks and
  debris discovered when rectification is most expensive.
- **Freeze damage:** system left filled/unheated in cold weather
  during construction; coils and exposed pipework burst.

## Verification checklist

- [ ] System volume calculated from pipe/equipment schedule.
- [ ] Flush loops, bypasses, vents, drains marked on drawings.
- [ ] Target velocity per pipe size; required `Q_flush` per loop.
- [ ] Flushing pump/filter/hose duty checked incl. dirty-filter head.
- [ ] Mains fill and discharge peak/total vs. capacity and permit.
- [ ] Sequence checklist with valve positions per step.
- [ ] Sensitive equipment bypass/isolation list signed off.
- [ ] Chemical clean (if any): product, concentration, time,
      neutralisation, discharge, PPE, compatibility.
- [ ] Acceptance criteria numeric: clarity/solids, iron/copper,
      bacteria, inhibitor/glycol concentration, pH/conductivity.
- [ ] Sampling plan: points, parameters, lab, witness, resampling.
- [ ] Final fill water quality, dosing calculation, verification test.
- [ ] Venting, pressurisation, expansion vessel pre-charge checked.
- [ ] Strainers inspected/cleaned after flush; filters replaced.
- [ ] Tower/condenser disinfection + Legionella controls (open systems).
- [ ] Frost protection during construction/commissioning window.
- [ ] Records pack: logs, samples, certificates for handover/warranty.

## Output format

Produce, in this order:

1. **Flushing plan summary:** system, volume, strategy, loops,
   equipment, programme duration, discharge volume, acceptance basis.
2. **System volume calculation** by pipe size + equipment.
3. **Loop schedule:** loop, pipe sizes, target velocity, required
   flow, pump/filter arrangement, turnovers, estimated duration.
4. **Sequence method statement:** step-by-step with valve/bypass
   positions, isolation list, safety and environmental controls.
5. **Chemical / treatment plan:** products, dosing calculations,
   neutralisation, discharge compliance, verification tests.
6. **Water-quality acceptance table:** parameter, limit, method,
   sample point, timing (flush / fill / early operation).
7. **Final fill & pressurisation checks:** fill pressure, vessel
   pre-charge, venting, strainer/filter close-out.
8. **Risks, exclusions, next verifications** (treatment vendor,
   Legionella assessment, discharge permit, manufacturer approvals).

Show formulas with substituted numbers and units. State flow in
L/s and velocity in m/s for every loop. Never accept "flush until
clean" without a numeric criterion, a sample point, and a record.
