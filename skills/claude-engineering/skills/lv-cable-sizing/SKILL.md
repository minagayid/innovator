---
name: lv-cable-sizing
description: Use when sizing low-voltage cables and checking voltage drop, current-carrying capacity, derating, short-circuit withstand, and protective-device coordination for buildings, plant, or inventions.
---

# LV Cable Sizing & Voltage Drop

## Purpose

Select a low-voltage cable (typically ≤1000 V AC) that simultaneously
satisfies: continuous current-carrying capacity after derating,
voltage-drop limits, short-circuit thermal withstand, earth-fault
loop impedance / disconnection time, protective-device coordination,
and mechanical / installation constraints — then document the check
so another engineer can reproduce it.

This skill gives method and screening ranges. Final selections must
use the applicable code and manufacturer data for the actual cable
and installation: consult IEC 60364 (especially parts on conductor
sizing, protection, and verification), NEC / NFPA 70 where adopted,
BS 7671 where adopted, and local amendments generically. Do not
reproduce code tables from memory as if they were current; state
the edition / table used for ampacity and derating factors.

## When to use

- Sizing feeders and final circuits for motors, HVAC, lighting,
  socket outlets, EV chargers, pumps, and prototype equipment.
- Checking voltage drop on long runs and deciding whether to upsize
  for drop rather than ampacity.
- Verifying an existing cable for a changed load or route.
- Coordinating cable size with breaker / fuse rating and fault level.
- Estimating losses and lifecycle cost of upsizing a heavily loaded
  feeder.

Not sufficient alone for: medium-voltage design, arc-flash studies,
harmonic / neutral loading detailed analysis, buried-cable thermal
modelling in special soils, or lightning protection — flag those.

## Inputs needed

- Load: design current Ib, A; how derived (kW, power factor,
  efficiency, diversity / demand factor with justification).
  Motor full-load current, starting method and starting current
  multiple, duty cycle.
- Supply: voltage (e.g. 230 V single-phase, 400 V three-phase),
  phases, frequency Hz, earthing system (TN-S, TN-C-S/PME, TT, IT),
  prospective short-circuit current at origin, kA, and source
  impedance if known.
- Route: length one-way, m (measure route, not straight-line);
  installation method (clipped direct, conduit, trunking, tray,
  buried, in insulation); ambient temperature °C; grouping with
  other circuits; soil thermal resistivity if buried.
- Cable: conductor material (copper / aluminium), insulation type
  and temperature rating (e.g. PVC 70 °C, XLPE 90 °C), armoured or
  not, single- or multi-core, cores used (neutral sizing, CPC/PE size).
- Protective device: type (MCB, MCCB, fuse), rating In, A,
  characteristic / curve, breaking capacity kA, RCD if any.
- Limits: allowable voltage drop % (state source: code, client,
  equipment tolerance); maximum disconnection time s; touch-voltage
  constraints for the earthing system.
- Environment: moisture, chemicals, UV, mechanical damage risk,
  fire performance (flame retardant, low smoke, circuit integrity
  for life-safety circuits), rodent risk.

## Method

1. **Establish design current Ib.** From load power, voltage,
   power factor, and efficiency (formulas below). Apply diversity
   only with a stated basis; for motor circuits use full-load
   current and check starting separately. Record Ib to 2–3
   significant figures; do not round down.

2. **Choose protective device rating In.** Normally In ≥ Ib.
   For overload protection coordination the classic condition is
   Ib ≤ In ≤ Iz, where Iz is the derated cable ampacity, and the
   device operating current I2 ≤ 1.45 × Iz (for devices where that
   rule applies). Check the applicable code wording for the device
   type; fuses and some MCCBs differ.

3. **Determine tabulated ampacity It and derating factors.**
   From the code / manufacturer table for the exact installation
   method, insulation, and conductor material. Apply correction
   factors: ambient temperature Ca, grouping Cg, thermal insulation
   Ci, soil / burial depth where relevant, and any other factor
   the code requires. Required tabulated rating:
   It_required = In / (Ca × Cg × Ci × …) when protecting against
   overload at In. Select the smallest standard size with
   It ≥ It_required, then compute Iz = It × product of factors.

4. **Check voltage drop at design current.** Use resistance (and
   reactance for larger sizes) per unit length at operating
   temperature, from manufacturer / code data (mV/A/m method or
   R/X method below). Compare total drop from origin to load —
   including upstream feeders, not just this circuit — against the
   limit. Typical screening limits: 3% for lighting and 5% for
   other uses from origin (IEC guidance), or NEC informational
   3% branch / 5% total; always state the governing requirement.
   If drop fails, upsize and repeat steps 3–4; voltage drop, not
   ampacity, governs most long runs.

5. **Check motor starting drop separately** where relevant:
   voltage at motor terminals during starting (starting current
   5–8× FLC for direct-on-line, less for soft-start / VSD) must
   keep torque adequate (torque ∝ V²) and not dip the supply for
   other loads beyond limits. State the criterion used.

6. **Check short-circuit thermal withstand.** Adiabatic equation
   below: required conductor area S ≥ I × √t / k for the fault
   current and clearing time of the protective device. Use the
   let-through energy I²t from the device manufacturer where
   available for current-limiting devices. Check phase and
   protective conductors; the CPC often governs.

7. **Check earth-fault loop impedance Zs and disconnection.**
   Zs = Ze + (R1 + R2) for the circuit; fault current If = U0 / Zs.
   Confirm the device disconnects within the required time
   (e.g. 0.4 s for many final circuits ≤32 A on TN, 5 s for
   distribution circuits — verify in the governing code) using the
   device time-current curve, or the tabulated maximum Zs.
   For TT systems, check RCD operation and Ra × IΔn limits.

8. **Check breaking capacity and selectivity.** Device breaking
   capacity ≥ prospective fault current at its point of installation.
   Where continuity matters, check discrimination / selectivity
   between upstream and downstream devices at the relevant fault
   currents using manufacturer tables.

9. **Check neutral and harmonics.** For three-phase loads with
   significant triplen harmonics (IT loads, LED drivers, VSDs),
   neutral current can approach or exceed phase current; size the
   neutral accordingly and apply any code grouping factor for
   harmonic-loaded neutrals. Do not assume a reduced neutral.

10. **Check installation practicality.** Bending radius, gland /
    termination size, lug compatibility (Cu/Al bimetallic where
    needed), pulling tension and sidewall pressure for conduit
    pulls, derating where the route passes through insulation or
    hot spaces, fire stopping at penetrations, identification and
    segregation from other services.

11. **Consider lifecycle upsizing.** For feeders loaded >~50%
    for many hours, compute I²R losses kWh/yr for the minimum size
    vs one/two sizes up and compare present value of losses with
    extra capital. Report it; let the client decide with numbers.

12. **Document the selection.** Cable type, size, route length,
    Ib, In, It, factors, Iz, voltage drop V and %, Zs, fault
    current, disconnection check, short-circuit check, device
    details. Every factor sourced.

## Key formulas & checks

- Design current, single-phase:
  `Ib = P / (U × pf × η)`
  Three-phase: `Ib = P / (√3 × U_L × pf × η)`
  P = electrical input power, W (if shaft power, divide by η);
  U = phase voltage, V; U_L = line voltage, V; pf = power factor
  (dimensionless); η = efficiency (fraction); Ib in A.
  Example: 30 kW input, 400 V, pf 0.85 → Ib ≈ 51 A.

- Derated ampacity:
  `Iz = It × Ca × Cg × Ci × …`
  Iz, It in A; C factors dimensionless (≤1 typically).
  Coordination check: `Ib ≤ In ≤ Iz` and `I2 ≤ 1.45 Iz`
  where applicable.

- Voltage drop, mV/A/m method:
  `ΔU = (mV/A/m) × Ib × L / 1000`
  ΔU in V; mV/A/m from tables for the cable size / arrangement
  (single- or three-phase value as applicable); Ib A; L route
  length, m. Percentage: `ΔU% = 100 × ΔU / U_nominal`.

- Voltage drop, R/X method (three-phase, balanced):
  `ΔU ≈ √3 × Ib × L × (R cosφ + X sinφ) / 1000`
  R, X in Ω/km at operating temperature; L in m; cosφ = pf.
  Single-phase: `ΔU ≈ 2 × Ib × L × (R cosφ + X sinφ) / 1000`.
  Conductor resistance rises with temperature:
  `R_T = R_20 × [1 + α (T − 20)]`, α ≈ 0.00393 /K for copper,
  0.00403 /K for aluminium. Use R at 70/90 °C per insulation,
  not 20 °C, for drop at full load.

- Screening resistance (copper, 20 °C, Ω/km approx.):
  1.5 mm² ≈ 12.1; 2.5 ≈ 7.41; 4 ≈ 4.61; 6 ≈ 3.08; 10 ≈ 1.83;
  16 ≈ 1.15; 25 ≈ 0.727; 35 ≈ 0.524; 50 ≈ 0.387; 70 ≈ 0.268;
  95 ≈ 0.193; 120 ≈ 0.153. Verify against the actual cable
  standard / manufacturer before issuing.

- Earth-fault loop:
  `Zs = Ze + (R1 + R2) × L / 1000` (R in Ω/km, L in m, temperature
  correction applied); `If = U0 / Zs`, U0 = nominal voltage to
  earth, V; If in A. Compare If with the current Ia that operates
  the device in the required time: need Zs ≤ U0 / Ia.

- Short-circuit adiabatic withstand:
  `S ≥ I × √t / k`
  S = conductor cross-section, mm²; I = fault current, A (rms);
  t = clearing time, s; k depends on conductor material and
  insulation initial/final temperatures (typical: Cu/PVC k=115,
  Cu/XLPE k=143, Al/PVC k=76, Al/XLPE k=94 — verify for the
  actual cable and code). Equivalently, cable withstand
  I²t ≤ (kS)² must exceed device let-through I²t.

- Losses:
  `P_loss = n × Ib² × R × L / 1000` W, with n = number of loaded
  conductors (2 single-phase, 3 three-phase), R Ω/km, L m.
  Annual energy = P_loss × equivalent full-load hours / 1000, kWh.
  Use load factor squared for varying load, not average current.

### Screening ranges

- Voltage drop: design to ≤3% lighting / ≤5% total unless the
  governing code or equipment spec is stricter; sensitive
  electronics and motors may need less.
- Ambient reference for tables is commonly 30 °C (air) / 20 °C
  (buried) — confirm; derate above that.
- Grouping factors fall fast: several bunched circuits can need
  0.5–0.7 factors; spacing / tray arrangements matter.
- Aluminium needs roughly 1.6× the cross-section of copper for
  similar resistance; terminations and creep need attention.

## Common failure modes

- Sizing on ampacity only; voltage drop fails on a long run,
  motors stall or lights dim at peak load.
- Using straight-line distance instead of route length, forgetting
  vertical runs, slack, and upstream feeder drop.
- Ignoring grouping / ambient / insulation derating, so Iz < In
  and overload protection is illusory.
- Resistance at 20 °C used for voltage drop and Zs; hot conductor
  values are ~20–28% higher.
- CPC undersized: earth-fault loop too high, disconnection too
  slow, or CPC fails adiabatic check.
- Breaker curve wrong for motor starting (nuisance trips) or for
  fault protection (too slow at low fault current on long runs).
- Breaking capacity below prospective fault current near a large
  transformer.
- Reduced neutral on harmonic-rich loads; neutral overheats.
- Copper cable lugged directly to aluminium terminals (galvanic
  corrosion, loosening) without bimetallic connectors.
- Fire-performance cable specified by colour only; circuit-integrity
  circuits (fire alarm, emergency lighting) need rated cable and
  fixings as a system.
- Diversity claimed without basis to justify a smaller feeder.
- Buried cable depth, duct derating, and soil resistivity ignored.

## Verification checklist

- [ ] Ib derived from stated P, U, pf, η, diversity basis.
- [ ] In chosen with Ib ≤ In ≤ Iz; I2 condition checked.
- [ ] It from named code/manufacturer table and installation method.
- [ ] All derating factors listed with values and sources.
- [ ] Voltage drop V and % at Ib, hot resistance, total from origin,
      vs stated limit; starting drop checked for motors.
- [ ] Zs, If, required disconnection time, device curve checked.
- [ ] Adiabatic check for phase and CPC; device I²t vs (kS)².
- [ ] Breaking capacity ≥ prospective fault current at device.
- [ ] Neutral sized for harmonics; CPC size stated.
- [ ] Cable type suits environment, fire, mechanical, UV, chemical.
- [ ] Terminations, bending radius, pulling, glands practical.
- [ ] Lifecycle upsizing considered for heavily loaded feeders.
- [ ] Selection documented so it can be re-checked line by line.

## Output format

1. **Circuit schedule entry** — circuit ref, load, Ib, device
   (type/rating/curve), cable type and size (phase/neutral/CPC),
   route length, installation method.
2. **Calculation block** — It, each derating factor, Iz, voltage
   drop (V, %), Zs / If / disconnection, adiabatic check, breaking
   capacity; each with units and table/source references.
3. **Compliance statement** — governing code and edition, limits
   applied, pass/fail per check with margins.
4. **Assumptions & open items** — fault level source, ambient,
   grouping, soil, diversity; what must be confirmed on site.
5. **Options note** (where relevant) — minimum compliant size vs
   upsized-for-losses size, capital delta, kWh/yr saved, payback.

Present one calculation per circuit; do not merge circuits with
different routes or derating into a single generic check.
