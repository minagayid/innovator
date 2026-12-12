---
name: data-center-site-capacity
description: Use when modelling a data-center site or building — IT load, rack density, power chain, cooling capacity, floor area, redundancy tier, utility feeds, fuel/water autonomy, and phased expansion — or when checking whether a site, hall, or invention prototype can support a stated compute load.
---

# Data-Center Site Modelling & Capacity

## Purpose

Turn a headline claim ("10 MW site", "500 racks", "Tier III") into a
balanced, reproducible capacity model where power, cooling, space,
structure, water, fuel, network, and utility feeds all agree at the
same operating point, under normal and failure conditions. The most
common data-center error is sizing one chain (usually utility power)
and discovering later that cooling, floor loading, generator fuel,
or a single distribution board is the real limit.

This skill is for site/hall capacity modelling and checking. It does
not replace utility interconnection studies, arc-flash / protection
studies, CFD of a specific hall, or a licensed electrical/mechanical
design. State those boundaries in the deliverable.

Reference families to consult (do not reproduce their text): ASHRAE
TC 9.9 thermal guidelines and ASHRAE 90.4 (energy), Uptime Institute
Tier topology concepts and TIA-942 for redundancy language, NFPA 70
(NEC) / IEC 60364 for electrical installation, NFPA 110 for emergency
power, EN 50600 series for data-center facilities, and local utility,
fire, noise, and emissions codes.

## When to use

- Screening a site or building for a target IT load [MW] or rack count.
- Checking whether utility feed, generators, UPS, switchgear, busway,
  cooling plant, and water supply are mutually consistent.
- Phasing: what load can Phase 1 support, what triggers Phase 2 plant,
  and what must be built day one (shell, substation, yard space).
- Comparing air-cooled vs. liquid-cooled (direct-to-chip, immersion)
  at rack densities from ~5 kW to >100 kW per rack.
- Estimating PUE, WUE, annual energy, water, and fuel at partial load,
  not only at full design load.
- Reviewing a vendor/landlord capacity claim for hidden bottlenecks:
  single points of failure, maintenance concurrency, derating.
- Sizing support spaces: electrical rooms, battery rooms, generator
  yard, fuel farm, cooling yard, loading, staging, offices.

## Inputs needed

### Load definition

- IT load `P_IT` [MW] at design point, and ramp profile by year.
- Rack count `N_rack` [-] and average / peak rack density
  `p_rack` [kW/rack]; distribution, not just average (a hall of
  10 kW average with 40 kW AI rows is two different cooling problems).
- Load type: general cloud, HPC/AI training (sustained near nameplate,
  low diversity), inference, storage, network. Diversity factor
  assumed, with justification — AI training diversity is near 1.0.
- Growth / churn: refresh cycle, density growth per generation.

### Site and building

- Site area [ha], developable area after setbacks, flood zone, easements.
- Building footprint, floor-to-floor height [m], clear height under
  beams/services [m], column grid [m], floor loading capacity
  [kN/m2] and point-load limits, roof loading for plant.
- Hall dimensions, white-space area [m2], support-space ratio.
- Ambient design conditions: dry-bulb / wet-bulb percentiles
  (e.g. ASHRAE 0.4% / 1% ), altitude, air quality / corrosion class,
  seismic/wind category, noise limits at boundary [dBA].

### Utilities

- Grid feed(s): voltage [kV], firm capacity [MVA], N or N+1 utility
  topology, fault level [kA], lead time, curtailment / demand-response
  obligations, renewable / carbon requirements.
- Water: available flow [L/s] and pressure, sewer discharge limit,
  water quality (hardness, chlorides), drought restrictions.
- Fibre: carriers, diverse entry points, meet-me room requirements.
- Fuel delivery access, storage rules, emissions permit limits
  (generator run-hours per year, NOx / particulate limits).

### Resilience requirements

- Target topology in plain language: concurrently maintainable?
  fault tolerant? Single utility feed acceptable? State what failure
  the design must ride through without IT load loss: utility loss,
  one UPS module, one cooling unit, one generator, a distribution
  board, a whole hall.
- Autonomy: UPS ride-through [min] at full load, generator fuel
  autonomy [h] at full load, water storage autonomy [h], thermal
  ride-through of the hall on cooling failure [min].
- Maintenance model: can plant be maintained at full IT load, or
  only at reduced load? This decision changes installed capacity
  by 20–50%.

If rack density, redundancy, or ambient design condition is unknown,
model two or three named scenarios instead of inventing one number.

## Method

1. **Fix the design point and scenarios.** Full load, expected
   operating load (often 40–70% in early years), one-unit-out
   maintenance case, and utility-loss case. Capacity that only works
   at 100% load with all plant healthy is not firm capacity.

2. **Build the power chain top-down.** Utility → substation →
   generator paralleling → UPS input → UPS output → distribution
   (PDU / busway / rack PDU) → IT load. At each step apply efficiency,
   power factor, derating (temperature, altitude, harmonics), and
   redundancy (N, N+1, 2N, distributed redundant). The chain's firm
   capacity is the minimum over all steps in the failure case.

3. **Build the cooling chain to match.** IT heat = IT power (plus
   distribution losses released in the hall). Cooling chain: rack
   heat capture (air / liquid split) → CRAH/CRAC or CDU → chilled
   water / refrigerant → heat rejection (chiller, dry cooler, cooling
   tower, adiabatic). Size each step for the same failure case as power.

4. **Check space against both chains.** White space from rack layout
   (row pitch, hot/cold aisle or containment, clearance, staging);
   electrical and mechanical rooms from equipment footprints plus
   code clearances and maintenance pull space; yard from generators,
   fuel, cooling plant, substation, and separation distances.

5. **Check structure and logistics.** Floor uniform + point loads
   (racks, UPS, batteries, CDUs), roof plant, generator / fuel-tank
   foundations, delivery route for the largest item (transformer,
   generator, chiller) — door sizes, floor loading en route, craneage.

6. **Model part-load performance.** PUE and cooling efficiency at
   25 / 50 / 75 / 100% IT load and across ambient temperature bins.
   Fixed losses (UPS no-load, pumps, fans at minimum speed, lighting,
   controls) dominate PUE at low load; a design-point PUE alone misleads.

7. **Size autonomy and consumables.** Battery energy, generator fuel
   storage and burn rate, water storage / consumption, chemical
   treatment, spare parts. Check refill logistics against autonomy:
   48 h fuel is only real if tankers can legally and physically refill
   during the event that caused the outage.

8. **Lay out phasing.** Shell and utility infrastructure sized for
   ultimate load vs. fitted plant per phase; stranded-capacity cost
   of oversizing early; trigger points (load, date, contract) for
   each next phase; work-in-live-hall constraints.

9. **Single-point-of-failure (SPOF) review.** Walk the one-line
   diagram and cooling schematic asking "what single failure drops
   IT load or forces a shutdown?" Include controls, BMS, fuel
   transfer, make-up water, and human-error paths, not only big plant.

10. **Cost and carbon sanity check.** Order-of-magnitude capex per MW
    of IT load by scope boundary (shell / fit-out / utility), opex
    from energy + water + maintenance, carbon from grid intensity
    and generator testing. State scope boundaries; $/MW figures are
    meaningless without them.

11. **Sensitivity and bottleneck ranking.** Vary rack density,
    redundancy, ambient condition, and utility capacity one at a time.
    Rank bottlenecks by cost/time to relieve; the cheapest relief is
    often controls/sequencing, the slowest is utility interconnection.

## Key formulas & checks

Define every symbol at first use. Units SI; power in MW/kW, energy MWh.

### Power chain

```
P_facility = P_IT / eta_chain + P_cooling + P_aux     [MW]
PUE = P_facility / P_IT                                [-]
S = P / pf                                             [MVA]
I = S * 1000 / (sqrt(3) * V_kV)                        [A, 3-phase]
```

- `P_IT`: IT load at rack PDUs [MW]. `P_facility`: total utility
  demand [MW]. `eta_chain`: combined UPS + distribution efficiency
  [-], typically 0.90–0.96 at good loading, lower at light load.
- `P_cooling`: all cooling electrical load [MW]; `P_aux`: lighting,
  office, security, BMS, losses outside hall [MW].
- `PUE`: power usage effectiveness [-]. Screening bands: legacy
  air-cooled 1.5–1.8; modern efficient air 1.25–1.4; liquid-cooled /
  free-cooling-optimised 1.1–1.25. Always state load % and ambient
  basis; design PUE at full load flatters real annual PUE.
- `pf`: power factor [-], design for 0.95–1.0 at UPS input with
  modern rectifiers; check generator sizing with pf and harmonics.
- Utility capacity must cover `S` at the failure/maintenance case,
  plus battery recharge after an outage (often +10–25% for a period),
  plus future phase if the feed is sized for ultimate.

Redundancy arithmetic — installed vs. firm capacity:

```
N+1:  firm = installed * N / (N+1)
2N:   firm = installed / 2
Distributed redundant (e.g. 3x 50%): firm = installed * 2/3
```

State `N` explicitly (e.g. "4 × 1.25 MW UPS modules, N+1, firm
3.75 MW"). "N+1" without module size is not a capacity statement.
Derate nameplates for ambient temperature, altitude (roughly
1–3% per 300 m above rating altitude for engines/air-cooled plant —
use manufacturer curves), and ageing/fouling where relevant.

### Rack and hall density

```
p_rack_avg = P_IT * 1000 / N_rack          [kW/rack]
density_area = P_IT * 1000 / A_white       [kW/m2]
A_per_rack = A_white / N_rack              [m2/rack]
```

- Screening bands: enterprise air-cooled 5–12 kW/rack; high-density
  air with containment 12–25 kW/rack; direct liquid cooling commonly
  25–80+ kW/rack; immersion varies by tank. Airflow, not floor area,
  usually limits air-cooled density.
- `A_per_rack` screening: about 2.5–4.0 m2/rack including aisles in
  a conventional layout; below ~2.2 m2/rack check aisle widths,
  containment, and maintenance clearance carefully.
- White-space fraction of gross building area commonly 35–55%
  depending on redundancy and support scope; a claim above ~60%
  deserves scrutiny of electrical/mechanical room sizes.

### Airflow for air-cooled halls

```
m_dot_air = Q / (cp_air * delta_T)          [kg/s]
V_dot = m_dot_air / rho_air                 [m3/s]
```

- `Q`: heat to remove [kW] ≈ IT load in hall + in-hall losses.
- `cp_air ≈ 1.006 kJ/(kg·K)`; `rho_air ≈ 1.2 kg/m3` at sea level.
- `delta_T`: air temperature rise across IT equipment [K], commonly
  10–15 K design. Example check: 1 MW at delta_T 12 K needs about
  69 m3/s — verify CRAH count, floor/ceiling plenum, and grille
  velocities can actually deliver it without excessive pressure drop.
- Supply air temperature: ASHRAE recommended envelope for most
  classes is roughly 18–27 °C inlet; higher supply temperatures cut
  cooling energy but raise server fan energy and reduce thermal
  ride-through time. Optimise total, not cooling alone.

### Liquid cooling split

```
Q_liquid = f_liquid * Q_total               [kW]
m_dot_water = Q_liquid / (cp_water * delta_T_water)   [kg/s]
```

- `f_liquid`: fraction of rack heat captured by liquid [-], often
  0.65–0.85 for direct-to-chip (rest to air); near 1.0 for immersion.
  The residual air load still needs a full air system — do not delete
  CRAHs because "it is liquid cooled".
- `cp_water = 4.186 kJ/(kg·K)`; `delta_T_water` across CDU/rack
  commonly 8–15 K. Check coolant supply temperature vs. free-cooling
  hours: warm-water cooling (supply 30–40 °C) enables dry-cooler
  heat rejection for much of the year in temperate climates.
- Check water quality, materials compatibility, leak detection,
  drip containment, and CDU redundancy (N+1 per row/hall) explicitly.

### Cooling plant capacity and efficiency

```
COP_system = Q_cooling / P_cooling_elec     [-]
Q_reject = Q_cooling + P_compressor         [kW]
```

- Size heat rejection for `Q_reject`, not just `Q_cooling`.
- Chiller COP at design lift often 4–7; whole-system COP including
  pumps/fans/towers lower. Free-cooling hours depend on wet-bulb /
  dry-bulb bins — compute annual energy by temperature bin, not by
  multiplying design COP by 8760 h.
- Thermal ride-through: hall air + equipment thermal mass gives
  minutes, not hours, at high density. Estimate time to reach inlet
  temperature limit on total cooling loss; if it is shorter than
  generator + cooling restart time, the design needs thermal storage,
  UPS-backed cooling, or load-shed logic.

### UPS and battery

```
E_battery_usable = P_load / eta_inverter * t_autonomy    [kWh]
E_battery_nameplate = E_usable / (DoD * eta_battery * k_age * k_temp)
```

- `t_autonomy`: ride-through [h], commonly 5–15 min for generator-
  backed sites, longer where grid ride-through is the strategy.
- `DoD`: allowable depth of discharge [-]; `k_age`: end-of-life
  capacity factor (often 0.8); `k_temp`: temperature derating.
- Check battery room ventilation / hydrogen, floor loading (battery
  strings are among the heaviest loads per m2), replacement access,
  and fire separation / suppression per local code and insurer.

### Generator and fuel

```
P_gen_required >= P_facility_failure_case / pf_gen   [kVA basis]
Fuel_use [L/h] ≈ bsfc * P_elec                        [L/h]
V_fuel = Fuel_use * t_autonomy / f_usable             [L]
```

- `bsfc`: brake-specific fuel consumption, diesel gensets roughly
  0.25–0.30 L/kWh at good loading; use manufacturer data at the
  actual load point — lightly loaded diesels burn more per kWh and
  risk wet-stacking below ~30% load sustained.
- `f_usable`: usable tank fraction [-], often 0.90–0.95 after
  unusable bottom, expansion, and reserve. Autonomy commonly
  24–72 h depending on criticality and refill assurance.
- Check step-load acceptance (UPS + cooling restart inrush), exhaust
  / emissions permits, noise at boundary, fuel polishing, day-tank
  vs. bulk-tank transfer redundancy, and black-start sequence.

### Water

```
WUE = Annual_water_use [L] / Annual_IT_energy [kWh]    [L/kWh]
Evap_loss [L/h] ≈ Q_reject [kW] * 1.5-1.8              (tower, screening)
```

- Evaporative towers: evaporation roughly 1.5–1.8 L/h per kW of heat
  rejected, plus blowdown depending on cycles of concentration
  (typically 3–6) plus drift. Dry/adiabatic systems cut water sharply
  at some energy/capex cost — present the trade, do not assume.
- Check peak-day water demand vs. utility flow limit, not just annual
  average; check storage autonomy if water loss forces cooling loss.

### Structure screening

- Rack point loads: a 1,200 kg rack on 4 feet is 3 kN per foot before
  dynamic / levelling factors; raised-floor tile/pedestal ratings and
  slab punching shear both need checking at high density.
- Battery / UPS / CDU rooms often govern floor design at
  10–20 kN/m2 equivalent; state uniform and point criteria separately.
- Generator + fuel + cooling yard: foundations, vibration isolation,
  separation from air intakes (exhaust re-entrainment), flood level.

## Common failure modes

- **Headline MW with no failure case:** capacity quoted with all
  plant running; one module out for maintenance drops the hall.
- **Cooling undersized at peak ambient:** plant sized at average
  weather; hottest week forces IT throttling or load shed.
- **Density mismatch:** average kW/rack fits, but AI rows exceed
  airflow / busway tap / floor loading locally.
- **Utility lead time ignored:** building ready years before firm
  grid capacity; interconnection queue is the critical path.
- **Generator sized for IT only:** cooling restart, battery recharge,
  and auxiliaries forgotten; step load trips the set.
- **Fuel autonomy on paper:** tank volume quoted gross, unusable
  fraction and refill access ignored, fuel quality unmanaged.
- **Water peak vs. average:** annual WUE looks fine; peak-day tower
  demand exceeds the water main or discharge consent.
- **SPOF in controls / auxiliaries:** single BMS, fuel-transfer pump,
  make-up water line, or control power supply defeats N+1 big plant.
- **Part-load PUE surprise:** hall runs at 30% load for years; fixed
  losses make real PUE far worse than design PUE; energy cost model
  built on design PUE underestimates opex.
- **Space squeeze:** electrical/mechanical rooms value-engineered
  below code clearance + maintenance pull space; plant cannot be
  replaced without shutdown.
- **Heat-rejection short-circuit:** cooling tower / dry cooler
  discharge recirculates to intakes; capacity collapses on still,
  hot days. Yard layout and CFD/wind check matter.
- **Expansion blocked:** Phase 1 uses the only substation bay, yard,
  or riser route Phase 2 needed.

## Verification checklist

- [ ] Design point, operating point, maintenance case, utility-loss
      case each modelled; firm capacity is the minimum.
- [ ] Power chain table: every step, nameplate, derating, redundancy,
      firm capacity — bottleneck identified.
- [ ] Cooling chain table matched to same failure cases; heat
      rejection sized for `Q + compressor power`.
- [ ] Rack density distribution checked locally, not only average.
- [ ] Airflow arithmetic done for air load; liquid/air split stated.
- [ ] White space, support rooms, yard areas reconciled with layout.
- [ ] Floor uniform + point loads, roof plant, delivery route checked.
- [ ] PUE at 25/50/75/100% load; annual energy by temperature bin.
- [ ] UPS autonomy, battery sizing factors, room ventilation/loading.
- [ ] Generator kVA, step load, fuel burn, usable storage, refill plan.
- [ ] Water peak flow, annual use, WUE, discharge consent, storage.
- [ ] SPOF walk completed including controls and auxiliaries.
- [ ] Phasing triggers and day-one infrastructure stated.
- [ ] Utility capacity, lead time, fault level, curtailment terms noted.
- [ ] Noise, emissions, flood, seismic/wind constraints flagged.
- [ ] Capex/opex/carbon scope boundaries stated with every $/MW figure.

## Output format

Produce, in this order:

1. **Capacity summary:** firm IT MW, rack count at stated density,
   topology in plain language, autonomy figures, design/annual PUE
   and WUE, governing bottleneck.
2. **Scenario table:** full / operating / maintenance / utility-loss
   cases with load, plant running, and margin per chain.
3. **Power chain table** and **cooling chain table** (nameplate,
   derating, redundancy, firm capacity per step).
4. **Space budget:** white, electrical, mechanical, battery, yard,
   office/support areas vs. available; layout assumptions.
5. **Part-load and annual performance:** PUE curve, energy, water,
   fuel for testing, carbon — with ambient-bin basis.
6. **Autonomy and consumables:** battery, fuel, water calculations.
7. **SPOF register:** each single point, consequence, mitigation or
   accepted risk.
8. **Phasing plan** with triggers and day-one provisions.
9. **Risks, exclusions, next verifications** (utility study, CFD,
   protection study, geotechnical, planning/noise/emissions).

Show formulas with substituted numbers and units. Distinguish
nameplate, installed, and firm capacity every time. Never quote a
Tier/topology label without the plain-language failure behaviour
that justifies it.
