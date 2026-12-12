---
name: solar-pv-witness-testing
description: Use when planning, witnessing, or reviewing solar PV commissioning and performance tests — IV curves, insulation, continuity, irradiance-corrected capacity, PR, and supplemental review of test reports.
---

# Solar PV Witness Testing & Supplemental Review

## Purpose

Verify that a photovoltaic system as built matches its design and
contract performance: modules, strings, inverters, protection, and
metering installed correctly, safe to energise, and producing the
energy predicted for the measured irradiance and temperature.
"Witness testing" means an independent party observes defined tests
with calibrated instruments and records pass/fail against criteria
agreed before the test. "Supplemental review" means checking a
third party's test report for completeness, correct corrections,
and unjustified conclusions.

Method references to consult generically: IEC 62446 (PV system
documentation, commissioning, inspection), IEC 61724 (performance
monitoring), IEC 60891 (IV translation procedures), IEC 61215 /
61730 (module qualification / safety), local grid-connection codes
and wiring rules (IEC 60364-7-712, NEC Article 690 where adopted).
Do not reproduce their text or tables; cite the clause / edition
used for each criterion.

## When to use

- Commissioning a rooftop, ground-mount, or prototype PV array
  before handover / energisation.
- Witnessing capacity / performance acceptance tests tied to payment.
- Reviewing a contractor's test pack for missing tests, wrong
  corrections, or cherry-picked conditions.
- Investigating underperformance: measured vs expected yield.
- Checking a design change (module substitution, restringing,
  inverter swap) before re-energising.

Not sufficient alone for: structural / wind-load design of mounting,
grid protection relay settings approval, module factory QA, or
financial yield guarantees — those need their own specialists and
contracts. State the boundary in the report.

## Inputs needed

### Design and contract

- Single-line diagram, string schedule (modules per string, strings
  per MPPT / combiner), module datasheet (Pmax, Voc, Isc, Vmp, Imp,
  temperature coefficients, NOCT/NMOT), inverter datasheet
  (MPPT range, max DC voltage / current, efficiency curve).
- Design yield model: expected specific yield kWh/kWp/yr,
  performance ratio assumption, loss assumptions (soiling, shading,
  temperature, inverter, cable, availability).
- Acceptance criteria in the contract: capacity test tolerance,
  PR threshold, test duration, irradiance / temperature correction
  method, who supplies instruments, retest rights.
- Grid connection approval, export limit, protection settings,
  metering arrangement (generation, import/export, irradiance).

### Site and instruments

- Array orientation: tilt, azimuth per sub-array; shading survey;
  access and safe isolation points; DC arc / shock risk assessment.
- Instruments with calibration certificates and dates: IV curve
  tracer, irradiance sensor (reference cell / pyranometer) in
  plane of array, module temperature sensor, insulation tester,
  continuity / earth tester, clamp meter, thermal camera.
  Record instrument IDs and calibration due dates in the report.
- Weather during tests: plane-of-array irradiance W/m², ambient
  and module temperature °C, wind, soiling state, time stamps
  synchronised across loggers.

### Records to review (supplemental review)

- As-built drawings, module serial / flash-test list if available,
  string test sheets, insulation and continuity results, inverter
  commissioning records, protection test certificates, monitoring
  data export (interval kWh, irradiance, temperature).

## Method

1. **Agree the test plan before attending site.** Tests, sample
   sizes (100% of strings for polarity / Voc / insulation where
   practicable; IV curves on all strings or a stated sample),
   acceptance criteria, instruments, weather windows, safety
   method, and what happens on failure. A test with no pre-agreed
   criterion is an observation, not an acceptance test.

2. **Document and visual inspection first.** Check as-built vs
   design: module count / type, string lengths, combiner and
   inverter allocation, cable sizes and routes, earthing / bonding,
   labelling, isolators, surge protection, mounting fixings and
   corrosion protection, cable management (UV, abrasion, water
   traps), connector mating (same make/series, fully latched),
   fire setbacks and access. Photograph defects with locations.

3. **Dead tests before energisation.** Continuity of protective
   conductors, polarity of every string, insulation resistance of
   DC circuits to earth (test voltage per system voltage and code;
   record MΩ, temperature, humidity — damp mornings depress
   readings), earth electrode / bonding checks, torque checks on
   a sample of terminations. Investigate any string with Voc or
   insulation far from its peers before proceeding.

4. **Open-circuit voltage and short-circuit current per string.**
   Measure Voc and Isc (or operating current) with simultaneous
   plane-of-array irradiance and module temperature; correct to
   reference conditions with the formulas below and compare with
   datasheet expectation for the string length. Strings in the
   same orientation should agree within a few percent; outliers
   indicate shading, soiling, damaged modules, wrong string
   length, or measurement error — find which.

5. **IV curve tracing.** Trace strings (or modules where faults
   are suspected) at stable irradiance, preferably >600 W/m²
   plane-of-array and stable within ±2% during the sweep.
   Translate the curve to STC (1000 W/m², 25 °C cell) using a
   stated IEC 60891 procedure and module coefficients. Compare
   Pmax, Vmp, Imp, Voc, Isc, fill factor with expectation;
   inspect curve shape for steps (bypass diode / shading /
   mismatch), slope changes (series / shunt resistance problems).

6. **Cold-voltage check.** Maximum Voc occurs at minimum cell
   temperature. Compute string Voc at the site design minimum
   temperature and confirm below inverter max DC voltage and
   component ratings with margin. This is a design check repeated
   at witness stage because string length errors appear here.

7. **Inverter and protection functional tests.** Start-up,
   MPPT tracking, export limit, anti-islanding / loss-of-mains
   behaviour as required by the grid code (witness the approved
   test method; do not improvise grid faults), RCD / insulation
   monitoring, alarm and monitoring data flow, meter readings vs
   inverter energy over a timed interval.

8. **Capacity / performance test.** Over the agreed window
   (hours to weeks depending on contract), record AC energy,
   plane-of-array irradiation, module / ambient temperature.
   Correct measured output to reference conditions or compare
   with the model prediction for the actual weather (formulas
   below). State uncertainty: irradiance sensor class, temperature
   measurement, soiling, spectral and angle-of-incidence effects.
   A result within combined uncertainty of the threshold is not a
   clean pass or fail — say so.

9. **Thermal imaging under load.** Scan modules, combiners,
   terminations at high irradiance; hot cells / strings / joints
   indicate defects. Record load / irradiance at scan time;
   a scan at 200 W/m² proves little.

10. **Supplemental review of others' reports.** Check: criteria
    stated before results; instruments calibrated; irradiance
    measured in plane of array (not horizontal, not satellite
    unless agreed); temperature is cell/module, not ambient alone;
    corrections applied in the right direction; sample sizes as
    agreed; failed strings included, not deleted; raw data
    available; conclusions follow from numbers. Recompute a sample
    of corrections independently.

11. **Punch list and retest.** Classify defects: safety (fix
    before energisation), performance (fix before acceptance),
    cosmetic / documentation. Agree retest scope: full retest after
    restringing; targeted retest after a connector replacement.
    Keep failed results in the record with the retest appended.

12. **Report with raw data.** Results tables per string, weather
    log, instrument list, photos, calculations, pass/fail per
    criterion, uncertainty statement, open items. Archive raw IV
    curves and interval data, not only summaries.

## Key formulas & checks

- Reference conditions (STC): irradiance G_STC = 1000 W/m²,
  cell temperature T_STC = 25 °C, AM1.5 spectrum. Nameplate Pmax
  is at STC; field output is almost always lower.

- Temperature correction of voltage:
  `Voc(T) = Voc_STC × [1 + β_Voc × (T_cell − 25)]`
  β_Voc = voltage temperature coefficient, fraction/K (typical
  crystalline silicon about −0.0025 to −0.0035 /K; use datasheet).
  T_cell in °C. Cold check: use site minimum T_cell.
  Example: 20 modules × 41 V, β = −0.003/K, T = −10 °C →
  factor 1 + (−0.003)(−35) = 1.105 → Voc ≈ 906 V.

- Irradiance / temperature correction of current and power
  (screening; formal IV translation per IEC 60891):
  `Isc(G,T) ≈ Isc_STC × (G / 1000) × [1 + α_Isc × (T_cell − 25)]`
  `P(G,T) ≈ P_STC × (G / 1000) × [1 + γ_P × (T_cell − 25)]`
  G = plane-of-array irradiance, W/m²; α_Isc ≈ +0.0004 to
  +0.0006 /K; γ_P ≈ −0.003 to −0.0045 /K for crystalline
  (datasheet values govern). Correct measured power to STC by
  dividing by the bracketed factors.

- Cell temperature estimate:
  `T_cell ≈ T_ambient + (NMOT − 20) × G / 800`
  NMOT in °C (module datasheet, at 800 W/m², 20 °C ambient).
  Prefer measured back-of-module temperature with a stated
  correction to cell temperature (often +2–3 K at 1000 W/m²).

- Fill factor:
  `FF = (Vmp × Imp) / (Voc × Isc)` dimensionless; healthy
  crystalline modules commonly ~0.75–0.82 at STC. Low FF with
  normal Voc/Isc points to series resistance / mismatch.

- Performance ratio:
  `PR = Y_f / Y_r` ; `Y_f = E_AC / P0` ; `Y_r = H_POA / G_STC`
  E_AC = AC energy in period, kWh; P0 = installed DC capacity,
  kWp; Y_f final yield, h (kWh/kWp); H_POA = plane-of-array
  irradiation in period, kWh/m²; Y_r reference yield, h.
  PR dimensionless, often 0.75–0.88 for well-built systems
  depending on climate and temperature; compare with the design
  model for the same period, not a universal threshold.

- Temperature-corrected PR: correct Y_r or expected energy for
  cell temperature using γ_P and irradiance-weighted temperature;
  state the method. Uncorrected PR in a hot month will look poor
  even for a healthy plant.

- Specific yield: `Y = E_AC,yr / P0` kWh/(kWp·yr). Compare with
  model prediction using measured irradiation for the period;
  a short test annualised naively is meaningless.

- String current balance: parallel strings on one MPPT at same
  orientation should carry currents within ~5% after irradiance
  correction; larger spreads need explanation.

- Insulation resistance: record MΩ at stated test voltage
  (commonly 500 V or 1000 V DC for LV PV strings per code /
  manufacturer limits — never exceed module / inverter ratings).
  Minimum acceptable values per governing code; investigate any
  string an order of magnitude below its peers regardless.

### Screening ranges

- IV / capacity tests: G_POA >600 W/m², stable, low soiling or
  soiling measured; below ~400 W/m² corrections dominate.
- Corrected string Pmax within ~±5% of expectation is typical
  measurement + module tolerance territory; contract tolerance
  governs acceptance.
- Inverter efficiency: compare measured DC→AC with datasheet
  curve at the operating load; peak efficiency alone is not the
  operating point.
- Availability and clipping: separate inverter clipping / export
  limiting from array underperformance in the analysis.

## Common failure modes

- Irradiance measured horizontal or from a distant station while
  the array is tilted; corrections then manufacture a pass/fail.
- Ambient temperature used as cell temperature; power correction
  wrong by 5–10% on a hot roof.
- Testing at low / unstable irradiance, or with partial shading
  and soiling unrecorded.
- Voc checked only on a warm day; cold-morning Voc exceeds
  inverter maximum after a restringing error.
- Mixed connector brands / unlatched connectors: high-resistance
  joints, DC arcs, thermal hotspots months later.
- Insulation test voltage above module / SPD rating, damaging
  equipment, or test skipped because strings are paralleled.
- Failed strings excluded from averages; sample quietly reduced.
- PR computed with nameplate DC but export-limited / clipped
  energy, blaming the array for a grid limit.
- Monitoring CT / meter ratio wrong; energy data scaled by a
  constant factor nobody checks against the revenue meter.
- Bypass-diode / hotspot defects missed because IV curves were
  only summarised as Pmax, shape never inspected.
- Earth / bonding discontinuities on mounting frames; lightning
  and fault paths assumed, not measured.
- Report conclusions stronger than uncertainty allows
  ("102% of guaranteed capacity" from a 2-hour test).

## Verification checklist

- [ ] Test plan and acceptance criteria agreed before testing.
- [ ] As-built vs design inspected; defects photographed/located.
- [ ] Polarity, continuity, insulation, earthing dead tests done
      and recorded per string / circuit.
- [ ] Voc / Isc per string corrected for G and T; outliers explained.
- [ ] IV curves traced at adequate stable irradiance, translated
      to STC by stated procedure, shapes inspected.
- [ ] Cold-temperature maximum Voc vs equipment ratings checked.
- [ ] Inverter, protection, export limit, metering functionally
      tested by approved methods.
- [ ] Capacity / PR test with POA irradiation, temperature
      correction, and uncertainty statement.
- [ ] Thermal scan under load; hotspots dispositioned.
- [ ] Instruments listed with calibration dates; raw data archived.
- [ ] Supplemental review recomputes sample corrections and checks
      for excluded failures.
- [ ] Punch list classified; retest scope agreed; failures retained
      in the record.

## Output format

1. **Summary** — system kWp, test dates, criteria, overall
   pass / fail / conditional, safety defects if any.
2. **Test plan & instruments** — tests, sample sizes, criteria,
   instrument IDs and calibration, weather windows.
3. **Inspection findings** — visual / as-built deviations with
   photos and locations.
4. **Electrical test results** — per-string table: Voc, Isc,
   insulation, corrected values, expectation, deviation, verdict;
   IV curve summary and notable shapes.
5. **Performance results** — energy, irradiation, PR (and
   temperature-corrected PR), capacity vs criterion, uncertainty.
6. **Protection & metering** — functional test outcomes.
7. **Punch list & retest plan** — classified defects, owners,
   retest scope.
8. **Appendices** — raw data files, IV curves, calibration
   certificates, weather log.

For a supplemental review, add a section listing each discrepancy
found in the original report, its effect on the conclusion, and
whether the conclusion still stands after correction.
