---
name: cfd-les-mesh-verification
description: Use when setting up, reviewing, or verifying CFD/LES simulations — mesh resolution, wall treatment, time step, domain, boundary conditions, convergence, and validation — for buildings, devices, wind, HVAC, or invention prototypes.
---

# CFD/LES Mesh Resolution & Simulation Verification

## Purpose

Make CFD results trustworthy enough for an engineering decision. Most CFD error
is not solver error — it is under-resolved mesh, wrong wall treatment, oversized
time step, truncated domain, wrong boundary conditions, or unconverged statistics
presented as fact. This skill gives a repeatable verification workflow: define
the quantity of interest, estimate required resolution from physics, prove mesh/
time independence, and validate against data or theory with stated uncertainty.

Applies to RANS, URANS, LES, DES/hybrid, and conjugate heat transfer for
external wind, indoor ventilation, electronics cooling, ducts, and prototypes.

## When to use

- Planning a simulation: domain, mesh, model, and cost estimate before running.
- Reviewing someone else's CFD report/plots for credibility.
- LES/DES where resolution quality (not just cell count) decides validity.
- Disagreement between CFD, hand calc, wind tunnel, or field measurement.
- Design optimization where small differences between variants matter.

## Inputs needed

1. Quantity(ies) of interest (QoI): e.g., pressure coefficient, drag, ACH,
   temperature, concentration, with required accuracy for the decision.
2. Geometry (cleaned, watertight), scale, orientation, surrounding context.
3. Fluid properties: density ρ, viscosity μ/ν, temperature dependence, buoyancy.
4. Boundary conditions with sources: inlet profile/turbulence, wind rose or
   operating point, wall thermal conditions, outlet, symmetry/periodicity.
5. Flow regime estimate: Reynolds number, Mach (compressibility), Richardson/
   Grashof (buoyancy), expected separation, unsteadiness (Strouhal).
6. Solver/model: RANS closure (k-ε, k-ω SST), LES subgrid model, wall functions
   vs. wall-resolved, discretization schemes (order, boundedness).
7. Compute budget and schedule — resolution choices must fit, honestly.
8. Validation data if any: experiment, benchmark case, analytical/hand calc.

## Method

1. **Define QoI and decision threshold first.** "Pretty contours" is not a QoI.
   State: QoI, location/averaging, acceptable uncertainty (e.g., ±5% drag,
   ±0.5 K), and what design decision changes if QoI moves by that amount.
2. **Estimate regime and length scales.** Compute Re, boundary-layer thickness,
   Kolmogorov scale (LES/DNS context), integral length scale, vortex-shedding
   frequency. These set mesh and time-step targets before meshing (formulas below).
3. **Size the domain.** External aero/wind: inlet ≥5H upstream, outlet ≥15H
   downstream, lateral/top ≥5H, blockage ratio ≤3–5% (H = building/body height)
   as starting guidance per wind-engineering practice; verify by domain sensitivity
   if blockage or boundaries could affect QoI. Internal flows: include inlet/
   outlet development lengths or impose developed profiles.
4. **Choose model to match physics.** Steady RANS for mean attached flows;
   URANS for coherent shedding (with caution); LES/DES for separated, gust,
   dispersion, aeroacoustic, or peak-load questions. SST k-ω generally preferred
   for adverse pressure gradients/separation among two-equation RANS; standard
   k-ε with wall functions only where its assumptions hold. State why.
5. **Design the mesh from targets, not defaults.**
   - Wall: choose wall-resolved (y+ ≈ 1, ≥15–20 prism layers, growth ≤1.2) or
     wall-function (y+ ≈ 30–100, first cell in log layer; avoid 5 < y+ < 30
     buffer-layer placement). Compute first-cell height from estimated skin
     friction before meshing; verify y+ field after solving.
   - Shear layers / wakes / jets: refine where gradients live; LES needs cells
     small enough to resolve energy-containing eddies (see Δ vs. integral scale).
   - Growth rates ≤1.2–1.3 in critical regions; avoid abrupt size jumps.
   - Quality: skewness, orthogonality, aspect ratio within solver guidance;
     report worst cells and locations, not just averages.
6. **Set time step from CFL and physics (transient/LES).** CFL = UΔt/Δx ≤ ~1
   in LES critical regions (solver/scheme dependent); also resolve shedding/
   forcing period with ≥50–100 steps per cycle for URANS/LES QoI accuracy.
   Discard initial transient; average over enough cycles/flow-through times
   that QoI statistics converge (check running mean).
7. **Boundary conditions with provenance.** Inlet mean profile + turbulence
   intensity/length scale (or synthetic turbulence for LES — a laminar inlet
   into LES is a classic fatal flaw); roughness; thermal BCs; outlet treatment.
   Sensitivity-test any BC guessed rather than measured.
8. **Run mesh-independence study.** Minimum 3 systematically refined meshes
   (refinement ratio r ≥1.3 per direction where feasible), same model/BCs.
   Compute Grid Convergence Index (GCI) on QoI. Two meshes cannot establish
   convergence order. Report QoI vs. cell count, not just "fine mesh used."
9. **Check iterative/statistical convergence.** Residuals down ≥3–4 orders
   (scaled, solver-dependent) AND QoI monitors flat; mass/energy imbalance
   <0.1–1%. For LES: resolved TKE fraction ≥80% in regions of interest
   (Pope criterion), spectra showing inertial range without pile-up at cutoff,
   two-point correlations decaying within domain.
10. **Validate.** Compare to experiment/benchmark/hand calc at matched conditions.
    Separate verification (solving equations right: mesh/time/iteration) from
    validation (right equations: model/BCs vs. reality). Report validation
    uncertainty; do not tune model constants to force agreement without disclosure.
11. **Sensitivity & uncertainty summary.** Rank influences: mesh, model, inlet
    turbulence, roughness, domain. Give QoI as value ± uncertainty with basis.
12. **Archive reproducibility package.** Geometry version, mesh stats, solver
    version/settings, BCs, convergence histories, post-processing definitions.
    A result that cannot be rerun cannot be trusted.

## Key formulas & checks

Symbols: U = velocity [m/s], L = length [m], ρ [kg/m³], μ [Pa·s], ν=μ/ρ [m²/s],
y = wall distance [m], u_τ = friction velocity [m/s], τ_w = wall shear [Pa],
Δ = cell size [m], Δt [s], ε = dissipation [m²/s³], k = TKE [m²/s²].

- Reynolds: `Re_L = U·L/ν` [—]. Air ν≈1.5×10⁻⁵, water ν≈1.0×10⁻⁶ m²/s at ~20 °C.
- Wall units: `y+ = y·u_τ/ν`, `u_τ = √(τ_w/ρ)`. Estimate τ_w via skin-friction
  coefficient: `τ_w = ½·ρ·U²·C_f`, flat-plate C_f ≈ 0.074·Re_L^(−1/5) (turbulent,
  order-of-magnitude). First-cell height for target y+: `y = y+·ν/u_τ`.
  Example: air U=10 m/s, C_f≈0.003 → u_τ≈0.55 m/s → y(y+=1)≈0.027 mm;
  y(y+=50)≈1.4 mm. This is why wall-resolved external LES is expensive — say so.
- Boundary layer (flat plate): laminar δ≈5L/√Re_L; turbulent δ≈0.37L/Re_L^(1/5).
  Ensure ≥10–20 cells across δ for wall-resolved, prism stack covering δ.
- Kolmogorov scale: `η = (ν³/ε)^(1/4)` [m]; DNS needs Δ~η (usually infeasible);
  LES filter Δ should lie in inertial range: η ≪ Δ ≪ integral scale ℓ.
  Estimate ε ~ U³/L for order of magnitude; ℓ ~ 0.1–1× characteristic dimension.
- LES resolution quality: resolved fraction `k_res/(k_res+k_sgs) ≥ 0.8` target;
  cell size in shear/wake Δ ≤ ℓ/5 to ℓ/10 as starting target; check spectra
  E(κ) ∝ κ^(−5/3) inertial slope without energy pile-up at grid cutoff.
- CFL: `CFL = U·Δt/Δx` [—]; LES target ≤0.5–1 in critical zones (explicit/
  accuracy-driven even if implicit solver is stable at higher CFL).
- Shedding: Strouhal `St = f·D/U ≈ 0.2` for circular cylinder (subcritical);
  steps per cycle `N = 1/(f·Δt)` ≥ 50–100. Sampling: total time ≥10–20 cycles
  or ≥5–10 flow-through times (L_domain/U) after transient for mean QoI;
  peaks/extremes need far longer — state return/averaging basis.
- GCI (Roache/ASME): refinement ratio r = h_coarse/h_fine; observed order
  `p = ln(|(f3−f2)/(f2−f1)|)/ln(r)`; extrapolated value
  `f_ext = f1 + (f1−f2)/(r^p − 1)`; `GCI_fine = 1.25·|(f1−f2)/f1|/(r^p − 1)`
  (safety factor 1.25 for 3-grid study). Report GCI as discretization uncertainty.
- Blockage: `BR = A_body/A_domain_cross-section` ≤0.03–0.05 target (external).
- Pressure coefficient: `Cp = (p−p∞)/(½ρU∞²)` [—]; force coeff. similarly with
  reference area stated. Always state reference velocity/area — silent changes
  fake agreement.
- Buoyancy: Richardson `Ri = g·β·ΔT·L/U²`; Ri≪1 forced, Ri~1 mixed, Ri≫1 natural
  convection. Grashof/Rayleigh for enclosed natural convection. Include gravity
  and temperature-dependent properties when Ri not negligible.
- Inlet turbulence: intensity I = u'/U [%]; k_in = 1.5·(U·I)²; length scale from
  terrain/duct data. LES inlet must contain resolved fluctuations, not just k/ε.

## Common failure modes

- Mesh "independence" claimed from 2 meshes or from residuals only.
- y+ in buffer layer (5–30) with wall functions; y+ never plotted/checked.
- LES with RANS-like coarse mesh, laminar inlet, or CFL≫1 — expensive URANS.
- Domain too small: blockage accelerates flow, outlet reflects into wake.
- Steady RANS forced on inherently unsteady separated flow; "converged" by
  excessive under-relaxation/dissipation (first-order upwind everywhere).
- QoI cherry-picked location/time; averaging window too short for statistics.
- BCs guessed (inlet TI, roughness, heat flux) with no sensitivity test.
- Validation against experiment at different Re/conditions; constants tuned.
- Contours with truncated color scales exaggerating/hiding gradients.
- Cell count reported as quality metric; no GCI, no y+, no imbalance report.

## Verification checklist

- [ ] QoI, decision threshold, and required accuracy defined up front
- [ ] Re/regime, length scales, shedding frequency estimated before meshing
- [ ] Domain size/blockage justified; sensitivity checked if marginal
- [ ] Turbulence model choice justified for the physics (separation, peaks)
- [ ] First-cell height computed from target y+; y+ field verified post-solve
- [ ] Prism layers, growth rate, mesh quality metrics reported (worst cells)
- [ ] Δt from CFL + steps/cycle; transient discarded; averaging converged
- [ ] Inlet turbulence (incl. LES resolved content) sourced, not assumed silently
- [ ] 3-mesh GCI study on QoI; discretization uncertainty quantified
- [ ] Residuals + QoI monitors + mass/energy imbalance all satisfactory
- [ ] LES: resolved TKE ≥80%, spectra/correlations checked (if LES/DES)
- [ ] Validation vs. data/theory at matched conditions; uncertainty stated
- [ ] Reproducibility package archived (geometry, mesh, settings, versions)

## Output format

Produce a CFD verification report containing:

1. Objective: QoI, decision, required accuracy.
2. Physics/regime summary: Re, scales, model selection rationale.
3. Domain + boundary conditions table with sources for every value.
4. Mesh design: targets (y+, Δ in key regions), actual stats, quality metrics,
   y+ distribution figure/percentiles.
5. Numerics: schemes, Δt/CFL, convergence criteria, averaging window.
6. Mesh-independence table: meshes, QoI values, observed order p, GCI.
7. Results: QoI value ± uncertainty, key fields with honest color scales,
   reference quantities defined.
8. Validation comparison and discussion of discrepancies.
9. Sensitivity ranking and limitations; what would improve confidence most.
10. Reproducibility appendix: versions, settings, file identifiers.

Never report a QoI to more significant figures than its uncertainty supports.

## References to consult

ASME V&V 20 / Journal of Fluids Engineering editorial policy (GCI); NASA CFD
Vision / turbulence modeling resources; Pope, Turbulent Flows (LES resolution);
AIJ / COST / ERCOFTAC best-practice guidelines for wind & building CFD;
solver theory guides for wall treatment and scheme limits. Consult current
editions; benchmark data from ERCOFTAC/NASA validation archives where relevant.

## Appendix A — Pre-run mesh sizing worksheet

1. QoI and target uncertainty: ______ (units, location, averaging).
2. U, L, fluid ν → Re = ______; regime: laminar / transitional / turbulent.
3. Estimated C_f → τ_w → u_τ → first-cell y for y+=1: ____ mm; y+=50: ____ mm.
4. δ estimate: ____ mm; prism layers to cover δ at growth 1.2: ____.
5. Integral scale ℓ ≈ ____ m; LES Δ target in wake/shear: ℓ/5–ℓ/10 = ____ m.
6. Shedding f ≈ St·U/D = ____ Hz; Δt for 100 steps/cycle: ____ s;
   CFL at Δ_min: ____ (must be ≤~1 for LES).
7. Domain: upstream/downstream/lateral extents in H; blockage ____%.
8. Estimated cell count and core-hours; fits budget? If not, change QoI,
   model, or budget — do not silently coarsen below physics targets.

## Appendix B — Reviewing a CFD report in 15 minutes

- QoI defined? Reference velocity/area stated? Averaging window stated?
- y+ reported (distribution, not just target)? Wall treatment consistent?
- Mesh study: 3 meshes + GCI, or assertion? Time-step study if transient?
- Inlet turbulence sourced? LES inlet has resolved content?
- Residuals + QoI monitors + imbalance shown?
- Validation at matched conditions? Discrepancies discussed honestly?
- Color scales fixed across compared cases? Uncertainty on headline number?
Missing three or more: treat results as illustrative, not decision-grade.

## Appendix C — Reporting numbers honestly

Report QoI = value ± uncertainty (basis: GCI + sensitivity + validation).
Round value to the uncertainty's precision: 1.24 ± 0.06, not 1.2437.
State solver, model, scheme order, and version; first-order results labeled
as such. Archive case files so the run is reproducible by a third party.

## Appendix D — Model selection quick guide

- Mean pressure/drag, attached or mildly separated, steady: RANS SST k-ω.
- Peak/gust loads, dispersion, aeroacoustics, strong separation: LES/DES.
- Periodic shedding forces: URANS screening, LES for design values.
- Indoor ventilation mean age-of-air/temperature: RANS often adequate;
  contaminant peaks/exposure: transient/LES consideration.
- Natural convection: check Ri/Ra first; low-Re wall resolution matters.
- Multiphase/free-surface/cavitation: specialized models + validation;
  do not improvise with single-phase settings.
Escalate model fidelity only with matching mesh/time/BC investment;
a higher-fidelity label on a coarse mesh is marketing, not physics.

## Appendix E — Post-processing integrity

Define averaging (time/space/ensemble) in the report; save probe histories,
not only final fields; use identical color limits for comparisons; state
reference quantities on every coefficient plot; archive scripts/notebooks
that generated figures from raw data.
