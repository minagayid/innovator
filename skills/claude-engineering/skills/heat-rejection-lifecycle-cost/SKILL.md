---
name: heat-rejection-lifecycle-cost
description: Use when sizing cooling towers, dry coolers, fluid coolers, or condenser-water heat rejection and comparing options on life-cycle cost, energy, water, and maintenance rather than first cost alone.
---

# Heat Rejection & Life-Cycle Cost Analysis

## Purpose

Size heat-rejection plant so it meets peak and part-load duty at the
site design wet-bulb / dry-bulb condition with a defensible margin,
then compare feasible options (open tower, closed-circuit fluid
cooler, dry cooler, adiabatic cooler, hybrid) on net present cost
over a stated study period. The output must let a reviewer re-run
the numbers: every load, temperature, efficiency, tariff, escalation
rate, and replacement assumption is stated with units and source.

This skill covers engineering method only. It does not replace
manufacturer selection software, local water / discharge permits,
legionella control duties, or a licensed engineer's stamp where
required. Consult ASHRAE handbooks and standards (e.g. ASHRAE 90.1,
ASHRAE Guideline 36 concepts), CTI (Cooling Technology Institute)
rating practice, and local codes generically; do not copy their text.

## When to use

- Selecting or checking a cooling tower, fluid cooler, or dry cooler
  for a chiller, process loop, data hall, or invention prototype.
- Comparing water-cooled vs air-cooled vs adiabatic heat rejection.
- Justifying a higher first-cost, higher-efficiency option with
  energy and water savings.
- Checking whether an existing tower can serve an added load.
- Building a sensitivity case: tariff, water price, hours, climate,
  or discount rate changes the ranking.

Do not use it alone for: refrigerant-side design, chiller internal
selection, structural / wind / seismic design of the tower, water
treatment chemistry design, or noise compliance — flag those as
separate checks.

## Inputs needed

Collect before calculating; mark missing items as explicit
assumptions, never silently default them.

### Load and temperatures

- Peak heat rejection duty, kW (or ton: 1 ton = 3.517 kW), and how
  derived: evaporator load + compressor power, process load, pumps.
- Load profile: hourly or binned hours per year at load fractions
  (e.g. 100/75/50/25%), operating hours, seasonal shutdowns.
- Entering / leaving condenser-water temperatures at design, °C,
  and the controlled variable (leaving-water setpoint, approach).
- Required approach: leaving water minus entering wet-bulb (tower)
  or minus entering dry-bulb (dry cooler), K.
- Range: entering minus leaving water temperature, K.
- Design wet-bulb and dry-bulb, °C, with percentile basis
  (e.g. 0.4%, 1%, 2% ASHRAE design conditions) and location.
- Future / fouling margin required, %; redundancy (N, N+1, duty/standby).

### Equipment and site

- Candidate types, nominal capacity, fan motor kW, fan control
  (on/off, two-speed, VSD), pump head and power, basin volume.
- Part-load curves or fan / pump power vs load and ambient.
- Footprint, height, weight (operating), airflow clearance,
  recirculation risk, plume / drift constraints, noise limit dB(A)
  at a stated distance.
- Water quality: hardness, conductivity, cycles of concentration
  achievable, makeup source, blowdown discharge route and limits.
- Freeze protection need, minimum ambient, basin heaters, bypass.

### Economics

- Capital cost per option: equipment, installation, piping,
  controls, electrical, structural, commissioning — itemised.
- Energy tariff: currency/kWh, demand charge currency/kW-month,
  time-of-use periods, escalation %/yr.
- Water + sewer tariff: currency/m³, escalation %/yr, any
  evaporative-loss sewer credit.
- Maintenance cost/yr, water treatment cost/yr, expected life yr,
  major overhaul year and cost, residual value.
- Discount rate %/yr (real or nominal — state which), study period
  yr (commonly 15–25 yr for plant; state if shorter for a prototype),
  inflation / escalation treatment consistent with the discount rate.
- Carbon price or emission factor if included: kg CO2e/kWh,
  kg CO2e/m³ water, currency/t CO2e — keep separate from cash LCC
  unless the brief says to monetise it.

## Method

1. **Fix the basis of design.** State location, design wet-bulb /
   dry-bulb and percentile, peak duty, range, approach, hours,
   redundancy, and study period in one table. Every later number
   traces to this table.

2. **Compute peak heat rejection from first principles.**
   For a vapour-compression chiller, heat rejected ≈ evaporator
   duty + compressor electrical input (minus any heat recovered).
   Cross-check against condenser-water flow and range (step 4).
   If the two disagree by >5%, resolve before sizing.

3. **Choose approach and range deliberately.** Typical tower
   approach 3–6 K at design wet-bulb; smaller approach = larger
   tower, lower fan energy per kW, colder condenser water and
   better chiller efficiency, but higher first cost and footprint.
   Typical range 5–8 K for comfort cooling, wider for process if
   the chiller allows. Dry coolers need approach to dry-bulb,
   often 8–15 K at peak, so check chiller / process temperature
   limits on the hottest day, not the average day.

4. **Size water flow.** From duty and range (formula below).
   Check velocity in mains (commonly 1–3 m/s), pump head
   (tower lift + piping + condenser + strainer + control valve),
   and pump power at duty point and at part load.

5. **Select at the actual design condition, not catalogue nominal.**
   Catalogue ratings are at stated wet-bulb, range, and approach;
   correct for site altitude (air density), actual wet-bulb, fouling,
   and fan speed. Require the selection printout to show capacity
   at design wet-bulb with the specified margin, fan kW, and
   leaving-water temperature. Reject selections that only meet duty
   by assuming a lower wet-bulb than design.

6. **Check part-load and annual energy, not just peak.**
   Bin the year by ambient wet-bulb / dry-bulb and load (weather
   bins or an hourly model). For each bin: tower fan power
   (VSD fan power follows roughly the cube of speed / airflow),
   pump power, and the effect of condenser-water temperature on
   chiller kW. Sum to kWh/yr. A tower that is efficient at peak
   but runs fans at full speed all year will lose on LCC.

7. **Compute water consumption.** Evaporation, drift, and blowdown
   (formulas below). State cycles of concentration and justify from
   makeup water quality and treatment. Typical drift for modern
   eliminators is very low (order 0.001–0.005% of circulation);
   use the manufacturer's figure, not a generic high value.
   Check makeup pipe size, basin refill, and blowdown route.

8. **Check operability constraints.** Minimum flow per cell,
   cell staging at low load, freeze protection, basin cleaning
   access, legionella control plan ownership, water treatment
   dosing, plume abatement if required, noise at nearest receptor,
   structural operating weight, and maintenance clearances.
   An option that fails a hard constraint is out, however cheap.

9. **Build the life-cycle cost for each feasible option.**
   LCC = capital + present value of (energy + water/sewer +
   maintenance + treatment + replacements − residual). Use the
   present-value formulas below. Keep cash flows year by year in a
   table so escalation and one-off replacements are visible;
   do not hide them in a single multiplier without showing it.

10. **Compare on incremental economics.** Rank by LCC; also report
    simple payback and discounted payback of the higher-capital
    option vs the baseline, and internal rate of return if asked.
    Payback alone must not decide: it ignores savings after payback
    and replacements.

11. **Run sensitivities.** Vary, one at a time and in a combined
    adverse case: energy tariff ±30%, water tariff ±30%, operating
    hours ±25%, discount rate ±2 percentage points, design wet-bulb
    +1 K, load +10%. Report which variable flips the ranking and at
    what value (break-even tariff / hours).

12. **Recommend with conditions.** State the recommended option,
    its design duty and margin, annual kWh and m³, LCC, and the
    conditions that would change the recommendation. List open
    items: permits, water quality test, structural check, noise
    survey, manufacturer certified selection.

## Key formulas & checks

Define every symbol at first use; carry units through each line.

- Heat rejection (chiller):
  `Q_rej = Q_evap + P_comp − Q_recovered`
  Q_rej, Q_evap, Q_recovered in kW; P_comp = compressor electrical
  input, kW. Check: Q_rej / Q_evap is typically 1.15–1.35 for
  water-cooled chillers depending on COP; investigate outside that.

- Water flow from duty and range:
  `m_dot = Q / (cp × ΔT)` ; `V_dot = m_dot / ρ`
  m_dot kg/s; Q kW (= kJ/s); cp ≈ 4.186 kJ/(kg·K) for water near
  30 °C (adjust for glycol); ΔT = range, K; ρ ≈ 997 kg/m³;
  V_dot m³/s (×3600 for m³/h, ×1000 for L/s).
  Sanity: 1000 kW at 5 K range → ≈47.8 kg/s ≈ 47.9 L/s.

- Approach and range:
  `Approach = T_leaving_water − T_entering_wetbulb` (tower), K.
  `Range = T_entering_water − T_leaving_water`, K.
  Approach must be >0 at design; approach <2.5 K is usually
  uneconomic for comfort towers — justify if specified.

- Fan affinity (same fan, same system):
  `P2 / P1 ≈ (N2 / N1)³ ≈ (V2 / V1)³`
  P fan power kW; N speed; V airflow. Use for VSD part-load
  estimates, then confirm with manufacturer curves; motor and
  drive losses reduce the ideal saving at low speed.

- Pump power:
  `P_pump = ρ × g × V_dot × H / (η_pump × η_motor × η_drive)`
  ρ kg/m³; g = 9.81 m/s²; V_dot m³/s; H total head, m;
  η efficiencies as fractions. Result in W; divide by 1000 for kW.

- Evaporation loss (approx.):
  `m_evap ≈ Q_rej / h_fg` with h_fg ≈ 2430 kJ/kg near 30 °C,
  or the rule of thumb: evaporation ≈ 0.00085 × circulation flow
  per K of range (fraction), i.e. about 0.43% of circulation at
  5 K range. State which method was used; they should agree
  within ~10%.

- Blowdown from cycles of concentration:
  `m_blowdown = m_evap / (CoC − 1) − m_drift`
  CoC = cycles of concentration (dimensionless, typically 3–6
  with treatment; higher needs water-quality justification).
  Makeup = evaporation + drift + blowdown. All in kg/s or m³/yr —
  convert consistently (1 kg water ≈ 0.001 m³).

- Annual energy:
  `E_yr = Σ_bins (P_fan + P_pump + ΔP_chiller)_bin × hours_bin`
  E in kWh/yr; P in kW; hours in h/yr. ΔP_chiller is the change
  in chiller power from condenser-water temperature vs baseline;
  obtain from chiller part-load data, not a generic %/K, though
  1–2% chiller power per K of condenser-water temperature is a
  rough screening range only.

- Present value of a recurring annual cost:
  `PV = A × [1 − (1 + r)^(−n)] / r` for constant A.
  With escalation e per year:
  `PV = A1 × [1 − ((1+e)/(1+r))^n] / (r − e)` for r ≠ e,
  where A1 is year-1 cost, r discount rate /yr, n years.
  If r = e, PV = A1 × n / (1 + r). State real vs nominal.

- Life-cycle cost:
  `LCC = C_capital + PV_energy + PV_water + PV_maintenance
         + PV_replacements − PV_residual`
  All terms in the same currency and price base year.

- Simple payback:
  `Payback_yr = ΔCapital / ΔAnnual_saving_year1`
  Report alongside discounted payback from cumulative discounted
  cash flow; never as the sole criterion.

### Screening ranges (justify deviations)

- Tower approach at design: 3–6 K typical; fan power roughly
  0.01–0.03 kW per kW of heat rejection for efficient selections.
- Condenser-water flow: about 0.045–0.055 L/(s·kW) at ~5 K range.
- Water use: order 1.5–2.5 L per kWh of heat rejected including
  blowdown at moderate CoC; compute, do not assume.
- Study period 15–25 yr; discount rate per client / public-sector
  guidance — never invent silently.

## Common failure modes

- Sizing at catalogue nominal wet-bulb instead of site design
  wet-bulb; tower short on the hottest humid days.
- Forgetting compressor power in heat rejection, undersizing by
  15–35%.
- Comparing options at different leaving-water temperatures, so
  chiller energy differences are hidden.
- Peak-only energy estimate: no bins, no VSD part-load, fans at
  full power for all hours.
- Water cost omitted or blowdown ignored; dry cooler then looks
  artificially poor, or tower artificially good.
- Cycles of concentration assumed at 8–10 without water-quality
  evidence; scaling and blowdown limits follow.
- Discounting nominal escalated costs at a real discount rate
  (or vice versa), distorting LCC by tens of percent.
- Replacements omitted: fan motors, fill, pumps, controls, and
  basin refurbishment inside the study period.
- Recirculation / short-circuiting of discharge air raising the
  effective entering wet-bulb above ambient; clearances ignored.
- Noise, plume, drift, legionella, freeze, and discharge-permit
  constraints discovered after selection.
- Margin stacked repeatedly (load margin × fouling × future ×
  selection rounding) producing a grossly oversized, short-cycling
  plant with poor part-load control.
- Glycol loops sized with water cp and density.

## Verification checklist

- [ ] Basis of design table states location, design wet-/dry-bulb,
      percentile, duty, range, approach, hours, redundancy.
- [ ] Q_rej derived two ways (load + compressor; flow × range)
      and reconciled within 5%.
- [ ] Selection capacity quoted at site design condition and
      altitude, with margin stated once, explicitly.
- [ ] Flow, velocity, pump head, and pump kW calculated with units.
- [ ] Annual energy from bins / hourly profile, including fan VSD
      part-load and chiller condenser-temperature effect.
- [ ] Evaporation, drift, blowdown, makeup computed; CoC justified
      by water quality; discharge route confirmed.
- [ ] Capital itemised; energy, water, maintenance, treatment,
      replacements, residual each shown year by year or by PV factor.
- [ ] Discount rate, escalation, price base, study period stated;
      real/nominal treatment consistent.
- [ ] Ranking by LCC, with payback reported but not decisive.
- [ ] Sensitivities run; break-even variable identified.
- [ ] Noise, plume, legionella, freeze, structure, clearances,
      permits flagged as checked or open.
- [ ] Recommendation states conditions that would change it.

## Output format

Produce, in this order:

1. **Basis of design** — one table (site, design conditions, duty,
   range, approach, hours, redundancy, study period, discount rate).
2. **Sizing calculation** — duty derivation, flow, approach/range,
   pump head/power, selection at design condition with margin.
3. **Annual performance per option** — table: fan kWh, pump kWh,
   chiller delta kWh, total kWh/yr, makeup m³/yr, peak kW.
4. **Life-cycle cost table** — per option: capital, PV of each
   recurring item, replacements, residual, total LCC; currency and
   price base stated.
5. **Comparison** — LCC ranking, incremental payback (simple and
   discounted), sensitivity results and break-even points.
6. **Constraints & open items** — noise, water quality, permits,
   structure, legionella, freeze; owner and next step for each.
7. **Recommendation** — chosen option, key figures, and conditions
   that would change the choice.

Keep raw bin tables and year-by-year cash flows in an appendix or
spreadsheet so the reviewer can audit every total.
