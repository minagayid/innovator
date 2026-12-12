---
name: fire-test-validation
description: Use when validating fire tests and fire modelling — checking test conditions, instrumentation, heat release, smoke-layer and CFD/FDS convergence, and whether results support the design claim.
---

# Fire Test Validation & Fire Modelling Convergence

## Purpose

Judge whether a fire test or fire model actually proves what is
claimed for a building, product, or invention: the fire scenario
is representative, instrumentation is adequate and calibrated,
measurements are reduced correctly, models are verified and
validated for the intended use, and numerical convergence is
demonstrated rather than asserted. This skill is about evidence
quality; it does not set fire strategy, escape design, or
structural fire resistance, which remain with competent fire
engineers under the governing code.

Reference families to consult generically: NFPA codes and
standards (e.g. NFPA 92 smoke control, NFPA 13 sprinklers,
NFPA 72 detection), ISO fire test and fire-safety-engineering
standards (ISO 9705 room corner, ISO 5660 cone calorimeter,
ISO 16730 / 16732 verification & validation concepts), ASTM E1354,
EN 13501 / EN 1363 test families, SFPE guidance, and the FDS /
Smokeview technical guides (NIST). Cite editions; do not reproduce
copyrighted criteria tables from memory.

## When to use

- Reviewing a fire test report for a product, facade, battery,
  cable, or room assembly before relying on it in design.
- Planning a witness test: scenario, instrumentation, criteria.
- Checking a CFD fire model (e.g. FDS) for grid convergence,
  boundary conditions, and validation against experiments.
- Assessing smoke-layer / zone-model calculations (ASET vs RSET
  inputs) for sensitivity and conservatism.
- Investigating why test and model disagree.

Not sufficient alone for: approving a fire strategy, certifying a
product, setting sprinkler design densities, or structural
fire engineering — flag those as specialist sign-offs.

## Inputs needed

### Claim and scenario

- The exact claim: e.g. "smoke layer stays above 2.5 m for 10 min",
  "peak HRR below X kW", "assembly achieves Y minutes integrity".
- Design fire: fuel type and arrangement, ignition source, growth
  rate (t-squared α or measured HRR curve), peak HRR kW, total
  energy MJ, soot / CO yields, sprinklered or not.
- Geometry: room / compartment dimensions m, openings, ceiling
  height, obstructions, ventilation (natural / mechanical rates),
  boundary materials and thermal properties.
- Acceptance criteria and their source: code, client brief,
  insurer, test standard — agreed before testing / modelling.

### Test data

- Test standard and edition, lab accreditation, specimen
  construction vs as-built (materials, fixings, joints, ageing,
  moisture content), conditioning before test.
- Instrumentation: thermocouples (type, location, radiation
  correction), heat-flux gauges, oxygen-consumption calorimetry
  (duct flow, O2/CO2/CO analysers, calibration), smoke obscuration,
  gas analysis, load / mass-loss, video, data-logging rate Hz.
- Calibration certificates, uncertainty estimates, ambient
  conditions, repeat tests, deviations from the standard.

### Model data

- Code and version (e.g. FDS version), geometry and mesh (cell
  size m in each region, total cells), boundary conditions,
  material properties (density, conductivity, specific heat,
  emissivity, pyrolysis / burning parameters), combustion model,
  soot / CO yields, sprinkler / detector models, HVAC flows.
- Simulation time, time step / CFL, output quantities and
  locations matching the claim (layer height, temperature,
  visibility, FED) and their definitions.
- Validation basis: which experiments the model setup was compared
  against, and whether the present scenario is inside that range.

## Method

1. **Restate the claim as a measurable criterion.** Quantity,
   location, threshold, duration, scenario. If the report's
   conclusion does not map to that criterion, it does not prove
   the claim however impressive the plots look.

2. **Audit the design fire.** Is peak HRR and growth rate justified
   by fuel load / test data for the actual contents or product?
   Screening t-squared growth: slow α≈0.0029, medium 0.0117,
   fast 0.0469, ultrafast 0.1876 kW/s² (HRR = α t²) — use only
   where the scenario matches; a measured HRR curve from a
   representative test beats a generic α. Check sprinkler
   assumption: activation time, control vs suppression, and
   whether the design fire is capped accordingly with justification.

3. **Audit the specimen / geometry fidelity.** Test specimen vs
   installed product: substrate, joints, fixings, cavities,
   orientation, scale. Small-scale results (cone calorimeter,
   single burning item) rank materials; they do not directly give
   full-scale assembly performance. Note every difference and its
   likely direction of effect (conservative or not).

4. **Check instrumentation adequacy.** Thermocouple locations
   relative to layer / plume, bead size and radiation error at
   high temperature, heat-flux gauge cooling and view factor,
   calorimetry duct mixing and analyser lag / drift, smoke
   measurement path length. Sampling rate must resolve the
   phenomenon: layer descent over minutes tolerates 1 Hz;
   ignition / flashover transients need faster, stated rates.

5. **Reduce the data independently.** Recompute headline results
   from raw or tabulated data where available: HRR by oxygen
   consumption (formula below), mass-loss rate, layer height from
   temperature profile by a stated method, time to threshold.
   Check units, time zero definition (ignition vs burner start),
   smoothing / filtering applied, and whether peaks were clipped
   by instrument range.

6. **Quantify test uncertainty and repeatability.** Single tests
   of nominally identical specimens commonly vary by 10–20% in
   peak HRR; state the lab's uncertainty and whether acceptance
   margins exceed it. A pass by 2% in one test is weak evidence.

7. **Verify the model numerics (verification).** Grid convergence:
   run at least three systematically refined meshes (refinement
   ratio ≥1.3–1.5 in cell size) or two meshes plus a reasoned
   bound; report the quantity of interest on each mesh and the
   change. Check characteristic fire diameter D* vs cell size
   (formula below): D*/dx of roughly 5–10 in the fire region is a
   common screening target for plume resolution in FDS-type LES;
   coarser needs explicit justification. Confirm domain size,
   boundary placement, and simulation duration do not truncate
   the phenomenon; check mass / energy balance outputs where
   available.

8. **Validate the model physics (validation).** Compare model
   predictions with experiments not used to tune the inputs:
   HRR, layer height / temperature, heat flux, species. Report
   bias and scatter, not one overlaid curve. If material pyrolysis
   parameters were fitted to the same test being "predicted",
   that is calibration, not validation — label it as such.

9. **Sensitivity analysis.** Vary the inputs that matter: peak
   HRR ±20%, growth rate one class up/down, soot yield ×2 / ÷2,
   vent area, HVAC on/off, door open/closed, material properties
   within data range. Report which inputs flip the conclusion and
   whether the design has margin against them.

10. **Check ASET/RSET use, if applicable.** ASET from layer /
    tenability criteria (temperature, visibility, FED) with stated
    thresholds; RSET from detection + alarm + pre-movement +
    travel, each with sources. Margin ASET − RSET must exceed
    combined uncertainty; a few seconds of margin is not a pass.
    Do not let a precise-looking CFD output hide crude RSET inputs.

11. **Cross-check with hand calculations.** Plume / layer filling,
    vent flow, radiative flux estimates (formulas below) as
    order-of-magnitude guards against model setup errors
    (wrong units, misplaced fire, sealed domain). Disagreement
    beyond ~30% needs explanation.

12. **Conclude with evidence grading.** Proven / supported /
    indicative / not proven, per claim, with the limiting factor
    (single test, coarse grid, unvalidated yields, specimen
    mismatch) and the specific additional test or run that would
    raise the grade.

## Key formulas & checks

- t-squared design fire:
  `Q(t) = α × t²` capped at Q_peak.
  Q heat release rate, kW; t time from established ignition, s;
  α growth coefficient, kW/s² (screening values in step 2).
  Time to 1 MW: t = √(1000/α) — fast fire ≈146 s, medium ≈292 s.

- Oxygen-consumption calorimetry:
  `Q ≈ 13.1 MJ per kg O2 consumed` (E ≈13.1×10³ kJ/kg, weakly
  fuel dependent). Q (kW) = E × mass flow of O2 consumed (kg/s),
  with duct flow, O2 depletion, CO/CO2 corrections per the test
  standard. Check the lab applied CO correction and baseline drift
  correction; uncorrected HRR can be biased several percent.

- Characteristic fire diameter (FDS plume resolution):
  `D* = [ Q / (ρ∞ × cp × T∞ × √g) ]^(2/5)`
  Q in kW; ρ∞ ambient density ≈1.2 kg/m³; cp ≈1.0 kJ/(kg·K);
  T∞ ambient temperature, K; g = 9.81 m/s²; D* in m.
  Example: Q = 1000 kW → D* ≈1.0 m; dx = 0.1 m gives D*/dx ≈10,
  dx = 0.25 m gives ≈4 (coarse for plume detail).

- Grid convergence index (screening form):
  With solutions f1 (fine), f2, f3 (coarse), refinement ratio r,
  observed order p from the three solutions, extrapolated value
  f_ext, report relative change |f1 − f2| / |f1| and, where the
  full GCI method is used, GCI_fine with safety factor 1.25 for
  three-grid studies. State r, p, and whether convergence is
  monotonic; oscillatory convergence needs more refinement, not
  averaging.

- Radiative heat flux (point-source screening):
  `q" = χr × Q / (4π R²)`
  q" kW/m²; χr radiative fraction (often 0.2–0.4, fuel dependent);
  Q kW; R distance from flame centre, m. Valid only well away
  from the flame; near-field needs solid-flame / CFD treatment.

- Smoke layer filling (screening): plume mass flow into the layer
  (Zukoski-type correlation):
  `m_dot_p ≈ 0.071 × Qc^(1/3) × z^(5/3) + 0.0018 × Qc`
  m_dot_p kg/s; Qc convective HRR ≈0.7 Q, kW; z height above
  fire, m. Layer descent from integrating m_dot over layer volume
  with vent outflows; use for sanity checks, not final design.

- Visibility from smoke:
  `S = C / K` ; `K = σ_s × ρ_smoke` approx., or from optical
  density per metre. S visibility, m; K extinction coefficient,
  1/m; C ≈3 for light-reflecting signs, ≈8 for light-emitting
  signs (screening values; state source). Soot yield assumption
  drives K directly — sensitivity-test it.

- Fractional effective dose (concept):
  `FED = Σ (C_i × Δt / (Ct)_i)` over toxicants i, with
  concentrations and incapacitation doses from the adopted
  method (e.g. ISO 13571 concepts). State species included;
  CO-only FED understates risk where HCN / irritants matter.

- Detector / sprinkler activation (RTI concept):
  Link temperature response depends on RTI ( (m·s)^0.5 ), gas
  temperature and velocity at the device, and conduction factor.
  Check RTI, rating temperature, and ceiling-jet assumptions
  match the installed device; a model with a fast-response RTI
  for a standard-response head overstates protection.

### Screening ranges

- Tenability screening thresholds commonly used (state governing
  source): upper-layer temperature ~200 °C for short exposure
  assessments, visibility 10 m in large spaces / 5 m in small
  rooms, heat flux 2.5 kW/m² for extended exposure. These are
  assessment conventions, not universal safe limits.
- CFD cell size in fire region often 0.05–0.25 m for room fires;
  total cells and run time must be reported, not just cell size.
- Model vs experiment: layer temperature / height within ~15–20%
  is typical good agreement for well-posed cases; larger gaps
  need explanation before design use.

## Common failure modes

- Test specimen unlike the installed assembly (substrate, joints,
  cavity, orientation); result does not transfer.
- Design fire too small / slow, or sprinkler cap assumed without
  activation analysis; ASET inflated.
- Single test, pass margin inside measurement uncertainty,
  presented as proof.
- Thermocouples reading radiation-affected gas temperature,
  layer height derived by an unstated method.
- HRR from calorimetry without CO / drift correction, or duct
  flow outside calibrated range.
- CFD grid too coarse (D*/dx < ~4 in plume) with no convergence
  study; layer and temperatures are mesh artefacts.
- Model "validated" against the test used to fit its inputs.
- Soot / CO yields defaulted; visibility and FED conclusions
  driven by unexamined defaults.
- Domain boundaries too close, vents modelled sealed/open contrary
  to design, HVAC flows omitted or doubled.
- Output quantity defined differently from criterion (e.g. layer
  height by one isotherm in the model, another in the claim).
- RSET inputs optimistic (instant detection, no pre-movement)
  while ASET is computed to three significant figures.
- Smoothing / time-averaging hiding peak temperatures or fluxes
  that the criterion limits.

## Verification checklist

- [ ] Claim restated as quantity / location / threshold / duration.
- [ ] Design fire (growth, peak, yields, sprinkler basis) justified.
- [ ] Specimen / geometry fidelity vs as-built assessed.
- [ ] Instrumentation type, location, calibration, sampling rate,
      uncertainty documented.
- [ ] Headline results recomputed or spot-checked from data;
      units, time zero, filtering verified.
- [ ] Repeatability / uncertainty compared with pass margin.
- [ ] Model: code/version, mesh sizes, D*/dx, domain, duration,
      boundary and material inputs documented.
- [ ] Grid convergence demonstrated on the quantity of interest
      (≥3 meshes or justified alternative).
- [ ] Validation against independent experiments with bias/scatter;
      calibration vs validation distinguished.
- [ ] Sensitivities run; inputs that flip the conclusion identified.
- [ ] Hand-calculation cross-checks within explainable range.
- [ ] ASET/RSET margin (if used) exceeds combined uncertainty.
- [ ] Evidence grade per claim with limiting factor and next step.

## Output format

1. **Claim & verdict** — each claim, evidence grade, one-line basis.
2. **Scenario audit** — design fire, geometry, criteria and sources.
3. **Test evidence review** — specimen, instrumentation,
   uncertainty, recomputed results, deviations.
4. **Model verification** — mesh / D*/dx / convergence table for
   the quantity of interest, domain and boundary checks.
5. **Model validation** — comparison with experiments, bias and
   scatter, calibration-vs-validation statement.
6. **Sensitivity & margin** — tornado-style ranking of inputs,
   margin against thresholds, ASET/RSET if applicable.
7. **Limitations & required further work** — specific tests/runs
   to raise the evidence grade, with acceptance criteria.
8. **Appendices** — input files / settings summary, raw data
   references, calibration certificates, plot definitions.

Never report a model result without its mesh, key inputs, and
convergence / validation status in the same document.
