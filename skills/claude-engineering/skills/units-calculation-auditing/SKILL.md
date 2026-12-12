---
name: units-calculation-auditing
description: Use when auditing any engineering calculation, spreadsheet, or design note for unit consistency, dimensional homogeneity, conversion errors, significant figures, and order-of-magnitude sanity before relying on its result.
---

# Units, Dimensional Analysis & Calculation Auditing

## Purpose

Catch the errors that formulas alone don't: mixed unit systems, missing conversion
factors, gauge vs. absolute pressure, mass vs. force, per-unit vs. total, and
results that are dimensionally consistent but physically absurd. A calculation
is not checked until every input has a unit and source, every equation is
dimensionally homogeneous, conversions are explicit, and the answer survives an
independent order-of-magnitude estimate.

This is the cheapest, highest-value review in engineering. Do it on every
calculation, including your own, before it feeds a design, cost, or safety claim.

## When to use

- Reviewing calcs from another engineer, vendor, spreadsheet, script, or AI agent.
- Converting between SI and US customary (imperial) in mixed-team projects.
- Empirical formulas (Hazen-Williams, Manning, correlations) with hidden units.
- Any result that "feels off" or drives a safety/cost decision.
- Setting up calculation templates, spreadsheets, or code with unit handling.

## Inputs needed

1. The calculation as-is: inputs, formulas (not just values), outputs, revision.
2. Source of every input: drawing, datasheet, measurement, assumption — with units
   as originally stated.
3. Applicable code/standard and its unit system; project unit convention.
4. Expected magnitude from experience, benchmark, or prior project.
5. Spreadsheet/code file with formulas visible (values-only PDF is not auditable).

## Method

1. **Inventory quantities.** List every symbol, value, unit, source. Flag unitless
   numbers that should have units, and units stated only in a header that may
   not match cell values.
2. **Choose one coherent system per calculation.** SI (m, kg, s, Pa, N, W) or
   US customary (ft, lbm/lbf, s, psi) — convert at the boundary, compute inside
   in one system, convert results back if needed. Never mix mid-equation.
3. **Dimensional homogeneity check.** Replace each symbol with base dimensions
   [M L T Θ I N J]; both sides and every added term must match. Arguments of
   exp/log/sin must be dimensionless. This catches missing g, ρ, area, etc.
4. **Audit every conversion explicitly.** Write conversion factors with units
   cancelling: `value × (new unit/old unit)`. Check against the table below;
   verify direction (multiply vs. divide) by magnitude sense.
5. **Hunt classic traps** (see failure modes): lbf vs. lbm (g_c), gauge vs.
   absolute, °C vs. K in radiation/ideal gas, rpm vs. rad/s, diameter vs. radius,
   per-unit-length/area vs. total, RMS vs. peak, wet vs. dry, standard vs.
   actual volumetric flow.
6. **Empirical-formula unit audit.** Many correlations are valid only in specific
   units with dimensional constants. State required input units, constant's units,
   valid range. If the source doesn't state units, do not use the formula.
7. **Independent magnitude estimate.** Recompute the answer by a different route:
   scaling law, benchmark (kW/ton, W/m², kg/m², $/unit), limiting case, or
   Fermi estimate. Agreement within ~20–50% (context-dependent) or investigate.
8. **Limiting-case and sign checks.** Zero input → sensible output; double input
   → expected scaling (linear/quadratic); signs/directions physical; efficiencies
   ≤100%, probabilities ≤1, temperatures above absolute zero.
9. **Precision audit.** Significant figures reflect input accuracy; intermediate
   rounding only at the end; spreadsheet display rounding ≠ stored value.
   Report results to justified precision with uncertainty where material.
10. **Spreadsheet/code audit.** Trace precedents, check hard-coded constants
    inside formulas, unit conversions hidden in constants, copy-fill range errors,
    circular refs, and version/date. Test with a hand-worked case.
11. **Document the audit.** Corrected values, error magnitude and direction,
    downstream impact (does the design decision change?), and residual assumptions.

## Key formulas & checks

Base dimensions: mass [M], length [L], time [T], temperature [Θ], current [I].
Derived: force [M L T⁻²] (N = kg·m/s²), pressure/stress [M L⁻¹ T⁻²] (Pa = N/m²),
energy [M L² T⁻²] (J), power [M L² T⁻³] (W), density [M L⁻³], viscosity dynamic
[M L⁻¹ T⁻¹] (Pa·s), kinematic [L² T⁻¹] (m²/s).

Key conversions (exact or standard; verify direction):
- Length: 1 in = 25.4 mm (exact); 1 ft = 0.3048 m (exact); 1 mi = 1609.344 m.
- Area: 1 ft² = 0.092903 m²; 1 acre = 4046.86 m² = 43,560 ft².
- Volume: 1 ft³ = 0.0283168 m³ = 7.48052 US gal; 1 US gal = 3.78541 L;
  1 m³ = 1000 L = 35.3147 ft³; 1 CY = 0.764555 m³.
- Mass/force: 1 lbm = 0.453592 kg; 1 lbf = 4.44822 N; 1 kip = 1000 lbf = 4.448 kN;
  1 tonne = 1000 kg; 1 US ton = 2000 lbm. Weight: `W = m·g`, g = 9.80665 m/s²
  standard. In US engineering units, `F = m·a/g_c`, g_c = 32.174 lbm·ft/(lbf·s²).
- Pressure: 1 psi = 6894.76 Pa = 6.89476 kPa; 1 bar = 100 kPa; 1 atm = 101.325 kPa
  = 14.696 psi; 1 inHg ≈ 3.386 kPa; 1 ft head water ≈ 0.4335 psi ≈ 2.989 kPa
  (at standard density — temperature-dependent, state density).
- Energy/power: 1 kWh = 3.6 MJ; 1 Btu = 1055.06 J; 1 hp = 745.7 W (mech);
  1 ton refrigeration = 12,000 Btu/h = 3.517 kW; 1 therm = 100,000 Btu.
- Flow: 1 gpm = 0.06309 L/s = 3.785 L/min; 1 cfm = 0.47195 L/s = 1.699 m³/h;
  1 MGD = 43.81 L/s.
- Temperature: `T[K] = T[°C] + 273.15`; `T[°F] = 1.8·T[°C] + 32`;
  ΔT: 1 K = 1 °C interval = 1.8 °F interval. Radiation/ideal-gas: absolute only.
- Angle/speed: 1 rev = 2π rad; ω[rad/s] = rpm × 2π/60; 1 mph = 0.44704 m/s;
  1 knot = 0.51444 m/s.
- Electrical: 1 hp ≈ 0.746 kW; kVA vs. kW via PF; 3-phase `S = √3·V_LL·I`.

Dimensional-analysis tools:
- Buckingham Pi: n variables, k fundamental dimensions → n−k dimensionless
  groups. Use to derive scaling: e.g., drag ∝ ρU²A·f(Re); pump power ∝ ρgQH/η.
- Scaling checks: if length scales by λ (geometric similarity), area ∝ λ²,
  volume/mass ∝ λ³, stress under self-weight ∝ λ — why large structures/devices
  cannot be simple scale-ups.
- Homogeneity examples: `P = ρgQH/η` → [M L⁻³][L T⁻²][L³ T⁻¹][L] = [M L² T⁻³] ✓.
  `Δp = f·(L/D)·ρU²/2` → [—][—][M L⁻³][L² T⁻²] = [M L⁻¹ T⁻²] ✓.

Sanity benchmarks (order-of-magnitude, context-dependent):
- Building HVAC ~50–150 W/m² peak thermal; lighting ~5–15 W/m²; plug loads vary.
- Concrete density ~2400 kg/m³; steel 7850 kg/m³; water 1000 kg/m³; air 1.2 kg/m³.
- Human metabolic ~100 W resting; walking speed ~1.4 m/s; atmospheric pressure ~100 kPa.
- Solar irradiance peak ~1000 W/m²; PV ~150–220 W/m² nameplate.
- Structural steel in buildings ~40–100 kg/m² floor area; concrete frame volume
  ~0.3–0.5 m³/m². Deviations demand explanation, not automatic rejection.

Uncertainty/precision:
- Propagate: for product/quotient, relative uncertainties add in quadrature
  (independent): `(σ_y/y)² ≈ Σ (σ_i/x_i)²` weighted by exponents.
- Report: value ± uncertainty, units, basis. Never 6 decimals from 2-figure inputs.

## Common failure modes

- psi vs. psf (×144), kPa vs. Pa (×1000), mm vs. m in section properties (×10⁹ in I).
- lbf/lbm confusion; mass used as weight without g (or g applied twice).
- Gauge pressure in ideal-gas / cavitation / absolute-pressure formulas.
- °C in Stefan-Boltzmann `q = εσT⁴` or gas law instead of K.
- Diameter/radius (×2, ×4 in area), circumference/area, gross/net area.
- Flow at standard conditions treated as actual (gas, compressed air).
- Empirical constant from US-unit version used with SI inputs (Manning 1.486
  factor: Q[ft³/s] form vs. 1.0 SI form; Hazen-Williams constants differ).
- Per-unit values (W/m, kg/m², $/SF) multiplied by wrong reference quantity.
- Spreadsheet constant hides conversion; updating input unit silently breaks result.
- Rounding intermediates; display-rounded values re-entered as inputs.
- AI/vendor output accepted with plausible formatting and wrong magnitude.

## Verification checklist

- [ ] Every input listed with value, unit, source, date/revision
- [ ] Single coherent unit system inside calculation; conversions at boundary
- [ ] Every equation dimensionally homogeneous; transcendental args dimensionless
- [ ] All conversions explicit with cancelling units; direction sanity-checked
- [ ] Classic traps checked: lbf/lbm, gauge/absolute, °C/K, rpm/rad/s, D/r
- [ ] Empirical formulas: required units, constant units, valid range stated
- [ ] Independent order-of-magnitude estimate agrees or discrepancy explained
- [ ] Limiting cases, scaling, signs, efficiency/probability bounds checked
- [ ] Significant figures/uncertainty justified; no false precision
- [ ] Spreadsheet/code formulas traced; hand test case reproduced
- [ ] Corrected result + downstream decision impact documented

## Output format

Produce a calculation audit note containing:

1. Calculation identification: title, author, revision, date, auditor, date.
2. Verdict: acceptable / acceptable with corrections / not acceptable, and
   whether the design decision changes.
3. Input inventory table: symbol, value, unit, source, verified Y/N.
4. Findings table: location, error type (unit/conversion/dimension/magnitude),
   as-found vs. corrected value, % impact, severity.
5. Dimensional checks for governing equations (shown explicitly).
6. Independent magnitude estimate and comparison.
7. Corrected calculation (clean, unit-consistent, reproducible) or redline.
8. Residual assumptions and recommended template/process fixes.

For new calculations you author: present inputs with units, equations in symbols
first, substitution with units, result with units and precision, and a sanity
check line. That format makes the next audit trivial.

## References to consult

NIST SP 811 (SI units & conversions); BIPM SI Brochure; ASME/ASTM unit standards;
project unit convention and applicable code's unit system. Use exact defined
conversions where they exist; cite any approximate factor used.

## Appendix A — Five-minute audit drill (any calculation)

1. Read only the inputs: does each have unit + source? Flag gaps.
2. Read only the output: plausible magnitude vs. benchmark? Units right?
3. Pick the governing equation: dimensional check on paper.
4. Pick one conversion: verify factor and direction independently.
5. Change one input mentally (×2): does output scale as physics requires?
6. Check bounds: efficiency ≤1, PF ≤1, temperatures >0 K, stresses vs.
   material strength, velocities vs. Mach/erosion limits.
Any failure stops reliance until resolved and documented.

## Appendix B — Spreadsheet hygiene rules

- Inputs in dedicated cells with units in adjacent column; no constants
  buried in formulas except true mathematical constants (π, √3) and
  documented conversion factors in named cells.
- One unit system per sheet, stated in the header; conversions only in
  clearly labeled input/output blocks.
- Check cells: dimensional/magnitude sanity flags with conditional
  formatting (e.g., efficiency >1 highlights red).
- Version, author, checker, date on the sheet; change log below the calc.
- Print/PDF shows formulas audit trail or companion formula listing.

## Appendix C — Code with units

Prefer unit-aware libraries (e.g., Pint in Python, Unitsful in Julia) or
explicit suffix naming (`pressure_kpa`, `flow_m3_s`) where libraries are
impractical. Unit tests must include a hand-worked case with known answer
in stated units, plus a conversion round-trip test (SI→US→SI identity).
Never accept a bare float from an external API without documented units.

## Appendix D — When units are genuinely ambiguous

Stop and ask the source; do not guess on safety/cost-driving quantities.
Document the clarification in the calc. Common ambiguities: "tons" (mass
vs. refrigeration vs. force), "gallons" (US vs. imperial, ×1.2 difference),
"pressure" (gauge/absolute), "flow" (standard/actual), "hp" (mech/metric/
electrical). A one-line clarification beats a 20% design error.

## Appendix E — Dimensional check worked examples

1. Pump power `P = ρgQH/η`: [M L⁻³][L T⁻²][L³ T⁻¹][L] = [M L² T⁻³] = W ✓.
   Omitting g gives [M L T⁻¹] — not power; the audit catches it instantly.
2. Reynolds `Re = ρUL/μ`: [M L⁻³][L T⁻¹][L]/[M L⁻¹ T⁻¹] = [—] ✓.
3. Beam deflection `δ = FL³/(3EI)`: [M L T⁻²][L³]/([M L⁻¹ T⁻²][L⁴]) = [L] ✓.
   Using I in mm⁴ with E in Pa and F in N without conversion breaks the
   numeric value by 10¹² while dimensions still "check" — hence conversion
   audit and magnitude estimate are separate, mandatory steps.
4. Heat flux `q = hΔT`: [W m⁻² K⁻¹][K] = [W m⁻²] ✓; total Q needs area.

## Appendix F — Audit sign-off block

Calculation / revision / author / checker / date; inputs verified (Y/N);
dimensional checks passed; conversions verified; magnitude estimate
agreement (%); findings closed; residual assumptions; decision impact.
Checker signs only what was actually checked — scope the sign-off.
