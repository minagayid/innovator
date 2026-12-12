---
name: mv-distribution-conveyance
description: Use when planning or checking medium-voltage distribution and conveyance — feeders, transformers, switchgear, protection, fault levels, voltage regulation, and capacity for a site or invention at scale.
---

# MV Distribution & Conveyance Studies

## Purpose

Plan how power is conveyed from a utility intake or private
generation to loads at medium voltage (typically 1 kV to 36 kV
class, e.g. 11 kV, 20 kV, 33 kV systems) and stepped down for use,
so that capacity, voltage regulation, fault duty, protection
selectivity, losses, and future expansion are all demonstrated —
not assumed. "Conveyance" here means the whole path: intake,
cables / overhead lines, switchgear, transformers, earthing,
metering, and the interfaces to LV distribution.

This is a study method, not a substitute for the utility's
connection requirements, protection settings by a competent
protection engineer, or type-tested equipment data. Consult
IEC 62271 (switchgear), IEC 60076 (transformers), IEC 60287
(cable rating), IEC 60909 (short-circuit), IEEE / ANSI equivalents
where adopted, and the local grid code generically.

## When to use

- New site intake: choosing voltage level, number of feeders,
  transformer sizes and redundancy for a building, campus, factory,
  data hall, or scaled-up invention.
- Capacity check: can the existing MV network serve added load?
- Comparing radial vs ring / looped vs dual-feed topologies.
- Fault-level and switchgear-duty checks after a utility upgrade
  or added generation / motors.
- Voltage regulation and losses study over long MV feeders.
- Preparing a utility connection application: demand, fault level,
  protection, earthing, harmonics, power factor.

Not sufficient alone for: detailed protection relay setting
calculations, transient / insulation coordination studies,
arc-flash incident-energy labelling, civil design of substations,
or overhead-line mechanical design — commission those separately.

## Inputs needed

### Load and growth

- Maximum demand kVA / MW, load profile and load factor, power
  factor (lagging/leading range), harmonic-producing loads.
- Load list by substation / building, coincident vs connected load,
  diversity basis, motor starting (largest motor, starting method).
- Growth forecast yr by yr, ultimate demand, staged energisation.
- Criticality: which loads need N-1, dual supply, UPS / generator
  backing, acceptable outage duration.

### Utility / source

- Available supply voltage(s), number of feeders offered, firm
  capacity, prospective fault level at intake (MVA and kA, X/R),
  earthing arrangement of the source network, neutral treatment
  (solid, resistance, Petersen coil, isolated).
- Utility requirements: protection interface, metering point,
  power-factor / harmonic limits, export limits if generation,
  connection charges and reinforcement triggers.
- Existing network: single-line diagram, cable types / sizes /
  lengths, transformer ratings and impedances, switchgear ratings,
  relay types and settings, earthing electrodes and measurements.

### Site and equipment

- Distances intake → substations → loads, routes, burial / duct /
  tray / overhead, soil thermal resistivity, ambient temperature.
- Candidate transformers: rating kVA, impedance %Uk, vector group,
  losses (no-load W, load loss W), cooling (ONAN/ONAF, dry-type),
  tap range and step, sound level.
- Switchgear: rated voltage, normal current, short-time withstand
  kA / s, peak withstand, internal-arc classification, breaker vs
  switch-fuse, SF6-free / air-insulated options and footprint.
- Cable: conductor, insulation (XLPE/EPR), screen, armour,
  installation conditions for rating per IEC 60287 principles.
- Earthing: soil resistivity, electrode arrangement, touch/step
  voltage limits, separation of HV and LV earths where required.
- Environment: altitude, pollution, flood, seismic, fire
  separation, oil containment, access for replacement.

## Method

1. **Build the load model.** Tabulate connected, diversified, and
   coincident demand per node; state power factor and growth.
   Convert to current at each voltage level. Keep a "day 1",
   "design year", and "ultimate" case; size conveyance for the
   design year with a credible path to ultimate.

2. **Choose topology deliberately.** Options: single radial
   (cheapest, no redundancy), ring / loop with open point
   (restoration by switching), dual radial / dual utility feeders
   (higher availability, higher fault level and cost), meshed
   (rare in private MV). State the outage consequence of each
   single failure (feeder, transformer, busbar) in kVA shed and
   restoration time; let criticality decide, not habit.

3. **Select voltage level and transformer ratings.** Higher MV
   voltage cuts current and losses but raises switchgear and
   clearance costs. Size transformers for diversified demand with
   margin for growth and, where N-1 is required, so the remaining
   unit(s) carry essential load within emergency rating and
   temperature limits. Check loading % at day 1 (chronic under-
   loading wastes no-load losses; overloading ages insulation).

4. **Rate the cables / lines.** Continuous rating with derating
   for grouping, soil / ambient, duct, depth; voltage drop /
   regulation at peak and at motor starting; short-circuit thermal
   withstand for phase and screen; charging current for long
   cables (affects light-load voltage rise and earth-fault
   currents). MV voltage drop is usually small % — if it is not,
   the feeder is probably too small or too long for the voltage.

5. **Run load-flow / regulation checks.** At peak, average, and
   light load: node voltages (target typically within ±5% of
   nominal, tighter if equipment requires), transformer tap
   position needed, feeder loadings %, losses kW and kWh/yr.
   Include power-factor correction location (LV vs MV) and its
   effect on current, losses, and voltage rise at light load.

6. **Compute fault levels at every bus.** Three-phase and
   earth-fault currents, maximum (all sources, motors contributing)
   for equipment duty and minimum (single source, far end) for
   protection sensitivity. Use IEC 60909 method or equivalent
   impedance network; state voltage factor c, motor contribution,
   and transformer impedance tolerances. Compare with switchgear
   breaking / making / short-time ratings and cable withstand.

7. **Design protection philosophy, then settings.** Zones:
   intake, feeder (overcurrent + earth fault, directional where
   ring / parallel), transformer (differential for larger units,
   Buchholz / temperature, overcurrent backup), busbar, LV incomer.
   Grade time-current curves with margins (typically 0.3–0.4 s
   between IDMT stages, less with definite-time / communication-
   aided schemes — per utility / relay practice). Check CT ratios,
   saturation at max fault, burden, and earth-fault sensitivity
   with the actual neutral treatment (resistance-earthed systems
   limit earth-fault current by design; relays must still see it).

8. **Check earthing.** Earth electrode resistance, earth potential
   rise = earth-fault current × resistance, touch and step
   voltages vs limits for the clearing time, HV/LV earth separation
   or bonding decision, screen bonding and circulating currents,
   and lightning / surge arrester placement at overhead-line
   transitions.

9. **Check power quality and interfaces.** Harmonic voltage
   distortion at the point of common coupling vs limits, flicker
   from motor starting / arc loads, voltage unbalance, generator
   paralleling / export protection, anti-islanding where required,
   metering accuracy class and CT/VT provision.

10. **Estimate losses and lifecycle cost.** Transformer no-load
    (24/7) + load losses (∝ loading²), cable I²R losses, switchgear
    standing losses if relevant. Compare options (transformer
    efficiency class, cable upsize, voltage level) on present value
    of losses + capital + maintenance, with stated tariff, load
    factor, discount rate, and study period.

11. **Check physical deliverability.** Substation footprint,
    clearances, ventilation / heat rejection from transformers and
    switchgear, oil containment and fire separation, cable trench /
    duct capacity and spare ways, access route for transformer
    replacement (weight, door sizes), lifting, flood level.

12. **Write the study with an SLD.** Single-line diagram showing
    ratings, impedances, CT ratios, relay functions, normal open
    points, earthing. Tables for load flow, fault levels, equipment
    duty vs rating, protection grading margins. List utility
    approvals and open data explicitly.

## Key formulas & checks

- Three-phase current:
  `I = S / (√3 × U_L)` ; `S = P / pf`
  I A; S apparent power, VA (kVA ×1000); U_L line voltage, V;
  P active power, W; pf dimensionless.
  Example: 2000 kVA at 11 kV → I ≈ 105 A. Same load at 400 V
  → ≈2887 A: the reason conveyance is done at MV.

- Per-unit impedance base:
  `Z_base = U_L² / S_base` (Ω, with U in V, S in VA, three-phase).
  Convert every element to a common MVA base before combining:
  `Z_pu,new = Z_pu,old × (S_base,new / S_base,old)` at same voltage.
  Transformer impedance: %Uk on its own rating is its pu impedance
  ×100.

- Fault level:
  `S_fault = √3 × U_L × I_fault` (VA);
  `I_fault = U_L / (√3 × |Z_total|)` with Z_total per phase, Ω,
  or in pu: `I_fault = I_base / Z_pu,total` (with IEC 60909
  voltage factor c applied where that method is used; c ≈1.1 for
  maximum fault at MV — verify in the standard).
  Source impedance from utility fault MVA:
  `Z_source = U_L² / S_fault,utility`.

- Transformer fault contribution (through impedance):
  `I_fault,LV ≈ I_rated,LV / (Uk_pu + Z_source_pu on transformer base)`
  Screening only; full study includes resistance, X/R, motors.

- Voltage regulation (approx., per feeder):
  `ΔU% ≈ 100 × I × (R cosφ + X sinφ) × √3 × L / U_L`
  R, X Ω/km; L km; I A; U_L V. For transformers, regulation
  depends on %Ur, %Ux and pf; use manufacturer data / vector calc.

- Cable / line losses:
  `P_loss = 3 × I² × R × L` W (R Ω/km, L km, I A per phase).
  Annual loss energy uses loss load factor, roughly
  `LLF ≈ 0.3×LF + 0.7×LF²` as a screening relation (LF = load
  factor); state if used instead of a load profile.

- Transformer losses:
  `P_total = P0 + Pk × (S / S_rated)²`
  P0 no-load loss, W (constant when energised); Pk load loss at
  rated load, W; S actual load, same units as S_rated.
  Efficiency peaks where P0 = Pk × (S/S_rated)².

- Cable short-circuit withstand (adiabatic):
  `S_cond ≥ I_fault × √t / k` as in LV practice, with k for the
  conductor / insulation / screen material and temperatures;
  check screen separately with its own k and fault share.

- Earth potential rise:
  `EPR = I_earthfault × R_earth` V; compare touch voltage
  (a fraction of EPR depending on grading) with permissible
  values for the fault clearing time.

- Capacitor correction:
  `Qc = P × (tanφ1 − tanφ2)` kvar, to move pf from cosφ1 to
  cosφ2. Check resonance with system inductance / harmonics;
  detuned reactors where VSD load is significant.

### Screening ranges

- Private MV commonly 11 kV or 20 kV (region dependent); 33 kV
  for large / distant loads. LV 400 V class feeders rarely
  economical beyond a few hundred metres at high kVA.
- Transformer impedance typically 4–6% for distribution sizes,
  higher for large units; it sets LV fault level — choose with
  LV switchgear duty in mind.
- Switchgear short-time ratings commonly 16 / 20 / 25 / 31.5 kA
  for 1–3 s at 12 kV class; rating must exceed max fault with
  margin, not merely equal it.
- Design feeder loading ≤70–80% of derated rating at design-year
  peak where growth / restoration transfer is expected.
- Voltage at LV terminals within ±5% (often ±10% statutory
  envelope; equipment may need tighter) across load range and taps.

## Common failure modes

- Sizing on connected load with no diversity, or on day-1 load
  with no growth path; either stranded capital or early overload.
- N-1 claimed but the remaining transformer / feeder cannot carry
  essential load, or switching to restore takes hours manually.
- Fault level checked at intake only; LV fault level through a
  low-impedance transformer exceeds LV switchgear rating.
- Protection graded on maximum fault only; relays blind to minimum
  fault at feeder end or high-resistance earth fault.
- CT saturation / wrong ratio: relay sees a distorted, reduced
  current exactly when it must trip fast.
- Neutral treatment ignored: earth-fault current far lower (or
  higher) than assumed, settings and earthing both wrong.
- Cable rating from a table for a different installation (direct
  buried vs duct bank, grouped circuits, dry soil) — thermal
  runaway in service.
- Power-factor capacitors causing light-load voltage rise or
  harmonic resonance and capacitor failures.
- Long cable charging current and Ferranti rise unstudied;
  earth-fault capacitive current exceeding neutral resistor design.
- No spare duct / way / busbar capacity; expansion needs a shutdown
  and civil works that were avoidable.
- Oil-filled transformer without containment / fire separation;
  dry-type unit in a room with no ventilation for its losses.
- Utility interface requirements (protection, metering, export,
  harmonics) discovered after equipment is ordered.

## Verification checklist

- [ ] Load model: connected / diversified / coincident, pf, growth,
      day-1 / design / ultimate cases stated.
- [ ] Topology chosen with single-failure consequences quantified.
- [ ] Transformer ratings, %Uk, losses, taps, N-1 loading checked.
- [ ] Cable ratings derated for actual installation; regulation
      and starting dip checked; screen withstand checked.
- [ ] Load flow at peak / average / light load; node voltages and
      tap positions within limits.
- [ ] Max and min fault levels at every bus; equipment duty vs
      rating table with margins.
- [ ] Protection zones, grading margins, CT checks, earth-fault
      sensitivity with actual neutral treatment.
- [ ] Earthing: resistance, EPR, touch/step, HV/LV earth decision.
- [ ] Harmonics, flicker, pf correction, generator interface checked.
- [ ] Losses kWh/yr and lifecycle comparison of main options.
- [ ] Physical layout: footprint, ventilation, containment, access,
      spare capacity.
- [ ] SLD issued; utility requirements and open items listed.

## Output format

1. **Executive summary** — demand, topology, voltage level,
   transformer schedule, firm capacity, headline cost / losses.
2. **Basis & load model** — tables per node and case, pf, growth,
   criticality, utility supply data and fault level.
3. **Single-line diagram** — ratings, impedances, CTs, relay
   functions, normal open points, earthing.
4. **Load-flow & regulation results** — node voltages, loadings,
   taps, losses for each case.
5. **Fault-level & duty table** — bus, max/min fault kA, equipment
   rating, margin, pass/fail.
6. **Protection philosophy** — zones, functions, grading margins,
   interface with utility; settings flagged for detailed design.
7. **Earthing & power quality** — electrode, EPR, touch/step,
   harmonics, pf correction.
8. **Options & lifecycle cost** — capital, losses PV, maintenance,
   recommendation with sensitivity to load growth / tariff.
9. **Open items & approvals** — utility data, surveys, soil
   resistivity, equipment confirmations, next design stage.
