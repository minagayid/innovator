---
name: foundation-strategy
description: Use when choosing between shallow footings, rafts, piles, ground improvement, or other foundation systems for a building or heavy invention, weighing ground conditions, loads, settlement tolerance, water, neighbours, cost, carbon, and construction risk.
---

# Foundation Strategy Selection

## Purpose

Pick the foundation system that fits the ground, the loads, the
structure's settlement tolerance, and the project's constraints - before
detailed design locks in a choice that is expensive or impossible to
change.

Strategy errors dwarf calculation errors: piling through good shallow
ground wastes money and carbon; persisting with pads on soft clay buys
cracking and underpinning. This skill structures the comparison so the
decision is evidence-based, costed in ranges, and explicit about what
new information would change it.

Detailed sizing then follows the relevant method skill (for example
footing settlement & bearing for shallow options; pile capacity/
settlement methods and standards such as EN 1997, ACI 318 for pile caps,
and local piling codes for deep options). This skill decides *which*
system deserves that detailed design.

## When to use

- Concept/feasibility stage of any building, tank, tower, bridge
  approach, heavy equipment, or load-bearing invention.
- Ground investigation just received: "what can we build on this?"
- Value engineering a foundation that looks over- or under-designed.
- Comparing bids or contractor proposals using different systems.
- Change of use / added floors on existing foundations.
- Sites with constraints: high water table, contamination, neighbours,
  limited access/headroom, vibration sensitivity, archaeology.
- Deciding whether more ground investigation will pay for itself.

## Inputs needed

### Structure and loads

- Column/wall loads: service axial range (kN), moments, horizontal
  loads, uplift, dynamic/cyclic loads, load concentration pattern.
- Building footprint, grid spacing, basement presence/depth, lift pits.
- Settlement tolerance: total (mm), differential/angular distortion,
  tilt; sensitivity of cladding, finishes, machinery, crane rails.
- Design life, consequence class, future extension/adaptability needs.
- Construction programme constraints and load application sequence.

### Ground and groundwater

- Investigation: boreholes/CPT depth and coverage vs footprint,
  laboratory testing, in-situ tests (SPT, CPT, vane, plate load).
- Stratigraphy with depths/thicknesses, strength/stiffness per layer,
  variability across the site, depth to competent stratum/rock.
- Groundwater levels, seasonal range, permeability, artesian pressure,
  aggressivity (sulfate, pH), contamination and disposal class.
- Hazards: soft/organic layers, fill, collapsible/expansive soil,
  liquefaction, slope stability, mining/voids, karst, frost.
- Existing foundations, utilities, tunnels, obstructions on site.

### Context and constraints

- Neighbours: distance, foundation type/depth, condition, vibration
  and settlement sensitivity, party-wall/legal constraints.
- Access: rig size, headroom, working platform, spoil removal,
  concrete supply, noise/vibration limits and working hours.
- Cost drivers: excavation/disposal rates, concrete/steel prices,
  piling mobilisation, dewatering, programme cost of delay.
- Carbon budget/targets and material availability (low-carbon concrete,
  recycled aggregates, timber/steel options).
- Planning/regulatory: permitted depth, dewatering discharge,
  contaminated land remediation, flood level and resilience.

Missing ground data is itself a strategy input: options that are robust
to unknown ground (or that buy information cheaply) score higher.

## Method

1. **Summarise the ground in one section.** Draw layers to a depth that
   includes every candidate founding stratum. Annotate strength,
   stiffness, water, hazards. Mark investigation locations and gaps.
   If the section cannot be drawn, the first strategy decision is
   "investigate", with scope and budget stated.

2. **Quantify demand.** Total building weight, average foundation
   pressure if spread over footprint (kPa), maximum column load,
   uplift/horizontal demands, settlement tolerance class. These four
   numbers eliminate half the options immediately.

3. **Long-list candidate systems.** Consider, as applicable:
   - Strip/pad footings (plain or reinforced).
   - Raft (flat, stiffened, piled raft), compensated/buoyant basement.
   - Ground improvement + shallow: vibro stone columns, dynamic
     compaction, preloading/surcharging with drains, soil mixing,
     jet grouting, lime/cement stabilisation.
   - Piles: driven precast/steel, bored cast-in-situ, CFA/auger,
     micropiles/mini-piles, screw piles; end-bearing vs friction.
   - Deep shafts/caissons, barrettes, diaphragm-wall foundations.
   - Special: tension anchors, mass concrete, floating/compensated,
     underpinning/reuse of existing foundations.

4. **Screen with kill criteria.** Eliminate options that fail hard
   constraints: bearing stratum unreachable, settlement tolerance
   impossible, vibration banned near sensitive neighbour, headroom
   excludes rig, contaminated spoil cost prohibitive, programme
   cannot absorb curing/preload time. Record each elimination reason.

5. **Rough-size each survivor.** Order-of-magnitude sizing only:
   footing areas from allowable pressure, raft thickness from span/
   punching, pile number from working load per pile, improvement
   depth/extent. Enough to cost and compare, not to build.

6. **Estimate settlement performance per option.** Total and differential
   ranges (not single values), time to complete, and sensitivity to
   soil parameter uncertainty. Compare with tolerance from step 2.
   Options whose *upper-bound* settlement exceeds tolerance need
   mitigation or elimination.

7. **Assess construction risk per option.** Excavation stability and
   dewatering, founding inspection, pile integrity/defects, obstructions,
   weather sensitivity, neighbour movement/vibration, quality control
   testability (load tests, integrity tests, plate tests), and what
   failure during construction would look like and cost.

8. **Cost in ranges with drivers.** Capital cost range per option
   (currency, base date), plus programme effect, risk allowance,
   maintenance/inspection, and end-of-life. State unit rates and
   quantities behind each range so others can challenge them.
   Include investigation/monitoring costs each option requires.

9. **Carbon and materials.** Embodied carbon estimate per option
   (kgCO2e, state factors/boundary), concrete/steel quantities,
   spoil volumes and disposal, reusability. Foundations are often
   20-40% of a building's substructure carbon; the choice matters.

10. **Score transparently.** Weighted criteria agreed before scoring:
    e.g. settlement performance, cost, programme, construction risk,
    neighbour impact, carbon, adaptability. Show raw scores and weights;
    test whether ranking flips under plausible weight changes. A
    scoring table that hides a fatal flaw is worse than no table -
    kill criteria from step 4 stay killed regardless of score.

11. **Recommend with conditions.** Preferred option, fallback option,
    and the specific triggers that switch between them (e.g. "pads if
    trial pits confirm stiff clay at 1.5 m across footprint; otherwise
    CFA piles to gravel at 9 m"). State further investigation that
    de-risks the choice and its cost vs the saving it could unlock.

12. **Define verification for the chosen system.** Design checks list,
    construction testing (pile load/integrity tests, plate bearing,
    concrete cubes, settlement monitoring points and trigger levels),
    and hold points (founding inspection before concreting).

## Key formulas & checks

### Demand indicators

```
q_footprint = W_total / A_footprint
A_footing_total = sum(N_service) / q_allowable
coverage ratio = A_footing_total / A_footprint
```

- `W_total` = total service weight of structure + foundations (kN).
- `A_footprint` = building plan area (m2); `q_footprint` in kPa.
- `N_service` = service column/wall loads (kN); `q_allowable` = allowable
  bearing pressure for trial size/depth (kPa).
- Coverage ratio guide: < ~0.3 pads/strips usually efficient;
  0.3-0.5 compare pads vs raft; > ~0.5 raft (or piles) usually wins
  because pads merge and excavation/formwork multiply. Guide only -
  differential settlement or uplift can force a raft at low coverage.

### Compensated foundation check

```
q_net = (W_total - gamma_soil * D_excavation * A_footprint) / A_footprint
```

- `gamma_soil` = unit weight of excavated soil (kN/m3), typically 17-20.
- `D_excavation` = basement/excavation depth (m).
- `q_net` = net applied pressure (kPa); near zero = fully compensated,
  settlement minimised but heave/uplift and construction stages govern.

### Pile working load and count (concept)

```
Q_ult = Q_shaft + Q_base
Q_shaft = sum over layers (alpha * c_u * pi * D * L_layer)   [clay, total stress]
       or sum (beta * sigma'_v * pi * D * L_layer)          [effective stress]
Q_base = N_c * c_u * A_base   [clay]   or   N_q * sigma'_v,base * A_base [sand]
n_piles = total factored/service load / Q_working per pile
```

- `Q_ult`, `Q_working` = ultimate/working pile capacity (kN);
  `Q_working = Q_ult / FS` with FS commonly 2.0-3.0 in allowable
  formats, or partial-factor design per EN 1997 with model/test factors.
- `D` = pile diameter (m); `L_layer` = shaft length in layer (m).
- `alpha`, `beta` = shaft adhesion/friction factors (dimensionless,
  soil/pile-type dependent, from adopted method - state source).
- `c_u` = undrained shear strength (kPa); `sigma'_v` = vertical
  effective stress (kPa); `A_base` = pile base area (m2).
- `N_c` for deep circular base in clay approx 9; `N_q` from phi' method.
- Group effects: pile group settlement can exceed single-pile settlement
  severalfold in clay; check equivalent raft at depth for groups.
- Typical working loads for concept only: 300-600 mm bored/CFA piles
  often 400-1500 kN depending on ground; micropiles 100-500 kN;
  driven precast similar ranges. Verify by calculation and load test.

### Settlement comparison metrics

```
beta = delta_s / L_between_supports
tilt = (s_max - s_min) / B_structure
```

- `beta` = angular distortion (dimensionless, report as 1/xxx).
- `delta_s` = differential settlement (mm) over distance `L` (mm).
- `tilt` = rigid-body rotation of whole structure (dimensionless).
- Compare with tolerance: ~1/500 general buildings, ~1/1000 sensitive
  cladding/machinery, project-specific values always prevail.

### Ground improvement reach (concept ranges)

- Vibro stone columns: soft clay/silt/loose sand to ~15-20 m, area
  replacement ratio commonly 10-30%, settlement reduction factor ~2-4.
- Preloading + vertical drains: soft clay, months timescale set by
  consolidation; needs space, fill, monitoring, programme float.
- Dynamic compaction: granular fill/loose sand, effective depth roughly
  5-10 m depending on drop energy; vibration excludes sensitive sites.
- Deep soil mixing / jet grouting: targeted strengthening, higher cost
  per m3, useful under existing structures and tight sites.
- All improvement options need verification testing (CPT/SPT before-after,
  plate tests, trial area) written into the strategy, not added later.

### Cost/carbon comparison structure

```
Cost_option = mobilisation + quantities * unit rates
            + dewatering/disposal + testing/monitoring
            + programme effect + risk allowance
Carbon_option = sum(quantity_i * emission factor_i)  [kgCO2e]
```

- State currency, price base date, inclusions/exclusions per option.
- Emission factors: use project/national database values, state source
  and boundary (e.g. A1-A5). Indicative magnitudes only: concrete
  ~250-400 kgCO2e/m3 depending on mix/cement content; reinforcing steel
  ~1.5-2.0 kgCO2e/kg; structural steel similar order. Verify locally.

### Investigation value test

```
Value = (cost of conservative option) - (cost of option investigation
        could unlock)  vs  investigation cost + delay cost
```

- If value >> investigation cost, investigate before deciding.
- Typical trigger: piling chosen only because shallow ground is
  *unknown*, not because it is known to be bad.

## Common failure modes

- **Defaulting to piles:** no shallow check done; mobilisation and
  carbon spent to bypass adequate ground.
- **Defaulting to pads:** allowable pressure quoted without settlement;
  soft layer at depth discovered by the building, slowly.
- **Raft as cure-all:** raft spreads load but total consolidation
  settlement and tilt remain; punching and uplift unaddressed.
- **Ignoring water:** dewatering cost/consent, buoyancy, and neighbour
  drawdown settlement absent from comparison; cheapest option floods.
- **Neighbour blindness:** driven piles beside vibration-sensitive or
  fragile structures; excavation undermining adjacent shallow footings.
- **Programme fantasy:** preload/consolidation or pile curing/load-test
  durations not in programme; strategy collapses under time pressure.
- **Single-value estimates:** cost/settlement quoted as points, not
  ranges; decision flips within the uncertainty nobody stated.
- **Contamination surprise:** spoil disposal class changes excavation-
  heavy option economics after commitment.
- **Access/headroom mismatch:** chosen rig cannot reach the site or fit
  under existing structure; micropile/low-headroom alternative unpriced.
- **No verification plan:** ground improvement or piles accepted without
  load/integrity testing budget; defects found by the structure.
- **Future-proofing missed:** foundations cannot take the planned
  extension, heavier plant, or change of use; saving now, rebuild later.
- **Carbon counted late:** option selected, then carbon target forces
  redesign of the most carbon-heavy element.

## Verification checklist

- [ ] Ground section drawn from investigation; gaps explicitly marked
- [ ] Demand quantified: total weight, footprint pressure, max column,
      uplift/horizontal, settlement tolerance class
- [ ] Long-list includes shallow, raft, improvement, and deep options
      (or recorded reasons each family is impossible)
- [ ] Kill criteria applied and documented before scoring
- [ ] Each survivor rough-sized with stated assumptions
- [ ] Settlement ranges (total/differential/time) vs tolerance per option
- [ ] Groundwater, buoyancy, dewatering, disposal addressed per option
- [ ] Neighbour, access, vibration, programme constraints checked
- [ ] Costs as ranges with quantities/rates/base date; risk included
- [ ] Carbon estimated with stated factors and boundary
- [ ] Scoring weights agreed pre-scoring; sensitivity of ranking tested
- [ ] Recommendation includes fallback and switch triggers
- [ ] Further investigation scoped where value test justifies it
- [ ] Verification/testing/monitoring plan defined for chosen system

## Output format

Produce, in this order:

1. **Ground summary:** section sketch reference, layers/parameters table,
   water, hazards, investigation adequacy verdict.
2. **Demand summary:** loads, footprint pressure, settlement tolerance,
   constraints list (neighbours, access, programme, carbon).
3. **Options long-list & screening:** table of options considered,
   killed options with reasons.
4. **Survivor comparison table:** per option - rough sizing, settlement
   range, key risks, cost range, programme effect, carbon estimate.
5. **Scoring matrix:** criteria, weights, raw scores, weighted totals,
   sensitivity note (what weight/assumption change flips ranking).
6. **Recommendation:** preferred system, fallback, switch triggers,
   conditions and further investigation with budget.
7. **Next steps:** detailed design checks required, testing/monitoring
   plan, hold points, and decisions needed from client/design team
   with dates or stage gates.

Never present a single "correct" foundation without the rejected
alternatives and the evidence that rejected them.
