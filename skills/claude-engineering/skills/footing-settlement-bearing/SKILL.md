---
name: footing-settlement-bearing
description: Use when sizing or checking shallow footings (pads, strips, rafts) for bearing capacity, total and differential settlement, sliding, uplift, and eccentricity under building or equipment loads on known or assumed ground conditions.
---

# Foundations: Footing Settlement & Bearing

## Purpose

Size shallow foundations so the ground neither fails in shear (bearing
capacity) nor deforms enough to damage the structure (settlement), under
every load combination including eccentric, inclined, and uplift cases.

Bearing failure is rare and dramatic; settlement failure is common and
expensive. In most real designs on compressible soil, settlement - not
ultimate bearing - controls footing size. This skill keeps both checks
explicit and separate, with the soil model and its uncertainty stated.

Binding rules come from the adopted framework (for example EN 1997
geotechnical design with its design approaches, ACI 318 for footing
structural design, ASCE/SEI 7 for load combinations, IBC/local code
presumptive values where permitted) and from the site geotechnical
report, which always outranks generic values in this skill.

## When to use

- Sizing pad, strip, combined, or raft foundations for buildings,
  walls, tanks, silos, equipment, sign/mast bases, retaining structures.
- Checking an existing footing for added load or change of use.
- Comparing shallow vs deep foundations at concept stage.
- Reviewing a geotechnical report's allowable bearing pressure:
  what settlement does it actually correspond to, for this footing size?
- Estimating differential settlement between adjacent supports.
- Any footing with moment, horizontal load, uplift, or nearby excavation,
  slope, or adjacent foundation.

## Inputs needed

### Loads (per footing, per combination)

- Axial load N (kN): characteristic/service and factored, max and min.
- Moments M_x, M_y (kN*m) and horizontal loads H_x, H_y (kN), concurrent
  with the axial values (not maxima from different cases mixed).
- Load duration: permanent, transient, cyclic/dynamic, accidental.
- Structure sensitivity: frame type, cladding, finishes, machinery
  alignment tolerances, allowable total/differential settlement.

### Ground model

- Borehole/test pit logs to depth at least 1.5-2x footing width below
  base (deeper for rafts and compressible layers).
- Stratigraphy, layer thicknesses, groundwater level and its seasonal
  range, perched water, artesian pressure.
- Soil parameters per layer with source: unit weight gamma (kN/m3),
  cohesion c' / undrained strength c_u (kPa), friction angle phi'
  (degrees), stiffness E or E' (MPa) / coefficient of volume
  compressibility m_v (m2/MN), consolidation coefficient c_v (m2/year),
  SPT N / CPT q_c values where correlations are used.
- Rock: type, weathering, discontinuities, RQD where relevant.
- Fill, organics, collapsible/expansive soil, sulfate/aggressivity,
  contamination, frost depth, seismic liquefaction susceptibility.
- Adjacent structures, utilities, excavations, trees (shrinkable clay).

### Geometry and constraints

- Proposed footing type, plan size B x L (m), founding depth D_f (m),
  thickness, reinforcement concept.
- Available footprint, boundary limits, eccentricity forced by grid.
- Excavation method, dewatering, working space, founding stratum access.

If there is no ground investigation, say so in the output, use
conservative presumptive values only where the code permits, and make
investigation a formal recommendation - never present assumed soil as fact.

## Method

1. **Build the ground model.** Sketch the section: layers, water table,
   founding level, stress bulb depth. Decide drained vs undrained
   behaviour per layer and load duration (clay: undrained short term,
   drained/consolidation long term; sand: drained, immediate settlement).

2. **Select design soil parameters.** Characteristic values = cautious
   estimates of the value affecting the limit state, not averages of
   test results. Note every correlation used (e.g. phi' from SPT/CPT)
   and its scatter. Apply partial factors per adopted design approach
   (EN 1997) or factor of safety format (allowable bearing) - one
   format only, stated explicitly.

3. **Trial size from service load.** Start with B such that service
   bearing pressure q = N_service / A is within the geotechnical
   report's allowable for that size/depth, or a presumptive range.
   Remember allowable pressure is size-dependent on settlement grounds.

4. **Check eccentricity and effective area.** For moment loading,
   compute e = M/N per axis. Keep resultant within kern (e <= B/6)
   for full contact under service loads where possible; use effective
   dimensions B' = B - 2e for ultimate bearing. Check contact pressure
   distribution and no-tension (or limited uplift) criteria.

5. **Ultimate bearing capacity.** General bearing equation with shape,
   depth, inclination, base/ground slope, and eccentricity factors as
   applicable. Check undrained (phi=0) and drained cases; the smaller
   governs. Confirm required factor of safety / design resistance.

6. **Sliding and overturning.** Horizontal resistance from base friction
   (and adhesion/passive only if justified and displacement-compatible).
   Overturning via eccentricity/kern and restoring-moment checks under
   minimum vertical load.

7. **Settlement - immediate (elastic).** For granular soil and short-term
   clay response, elastic estimate with layer stiffness; account for
   footing rigidity, shape, embedment, and finite layer thickness.

8. **Settlement - consolidation (clay).** Stress increase with depth
   (2:1 dispersion or elastic solution), preconsolidation pressure,
   compression indices or m_v per sublayer, primary consolidation
   magnitude and rate (time to 50/90%), plus secondary creep where
   organic/soft clay. Distinguish total settlement at end of
   construction vs long term.

9. **Differential settlement and angular distortion.** Compare adjacent
   footings (different loads, sizes, soil variability), centre vs edge
   of rafts/tanks, and hogging/sagging curvature. Check against limits
   for the structure type. Soil variability alone justifies assuming
   differential = 50-75% of total for isolated footings on variable
   ground unless analysis shows otherwise.

10. **Groundwater and uplift.** Buoyancy on footing/structure at highest
    credible water level; effective stress changes; dewatering effects
    on neighbours; hydrostatic uplift under rafts/basements with
    tension piles/anchors or weight as resistance.

11. **Structural design of the footing.** Bending (cantilever from
    column/wall face), one-way shear, punching shear, bearing under
    column, dowels/anchorage, minimum reinforcement, crack control,
    cover for ground exposure. Per ACI 318 / EN 1992 as adopted.

12. **Constructability and durability.** Founding stratum inspection,
    blinding, overdig/backfill quality, frost protection depth,
    sulfate class concrete, movement joints, future excavation risk.

13. **Sensitivity and monitoring.** Re-run governing check with soil
    stiffness/strength at plausible lower bound; if verdict flips,
    enlarge, improve ground, go deep, or specify monitoring with
    trigger levels and a contingency.

## Key formulas & checks

### Contact pressure (service, full contact)

```
q_avg = N / (B * L)
q_max/min = q_avg * (1 +/- 6*e_B/B +/- 6*e_L/L)
e_B = M_L / N ;  e_L = M_B / N
```

- `N` = vertical load at base incl. footing + overburden weight (kN).
- `B`, `L` = footing plan dimensions (m); `A = B*L` (m2).
- `q` = contact pressure (kPa = kN/m2).
- `e` = eccentricity (m); `M` = moment about the relevant axis (kN*m).
- Full contact requires e_B <= B/6 and e_L <= L/6 (middle-third rule).
  Outside kern: partial contact, recompute pressure on reduced area;
  avoid under permanent service load unless explicitly justified.

### Ultimate bearing capacity (general form)

```
q_ult = c' * N_c * s_c * d_c * i_c
      + q'_0 * N_q * s_q * d_q * i_q
      + 0.5 * gamma' * B' * N_gamma * s_gamma * d_gamma * i_gamma
```

- `q_ult` = ultimate bearing pressure (kPa) on effective area.
- `c'` = effective cohesion (kPa); undrained case use c_u with phi=0.
- `q'_0` = effective overburden stress at founding level (kPa).
- `gamma'` = effective unit weight below base (kN/m3); use submerged
  weight below water table.
- `B'` = effective width = B - 2*e_B (m); similarly L' = L - 2*e_L.
- `N_c, N_q, N_gamma` = bearing capacity factors, functions of phi':
  N_q = exp(pi*tan phi') * tan^2(45 + phi'/2);
  N_c = (N_q - 1) * cot phi'  (phi'=0: N_c = 5.14, N_q = 1, N_gamma = 0);
  N_gamma approx 2*(N_q - 1)*tan phi' (common form; code may specify).
- `s, d, i` = shape, depth, load-inclination factors (dimensionless)
  from adopted code/textbook method - state which set was used.
- Design check, allowable format: q_service <= q_ult / FS, FS commonly
  2.5-3.0 on ultimate for bearing (project/code specific).
  Factored format: design resistance >= design load effect with
  partial factors on soil/loads per EN 1997 approach - never apply
  both FS and partial factors to the same check.

Indicative N factors: phi'=20 deg: N_c~14.8, N_q~6.4, N_gamma~5.4;
phi'=30 deg: N_c~30.1, N_q~18.4, N_gamma~22.4;
phi'=40 deg: N_c~75.3, N_q~64.2, N_gamma~109 (method-dependent).

### Sliding

```
H_resistance = N_min * tan(delta) + c_a * A'  (+ passive if justified)
FS_slide = H_resistance / H_applied   (commonly >= 1.5 allowable format)
```

- `delta` = base interface friction angle (degrees), often taken as
  phi' for cast-in-situ concrete on soil, less for smooth membranes.
- `c_a` = base adhesion (kPa), use cautiously (undrained clay only,
  and not combined with full passive resistance without compatibility).
- `N_min` = minimum concurrent vertical load (kN), incl. uplift cases.
- `H_applied` = horizontal load (kN) concurrent with N_min.

### Immediate (elastic) settlement

```
s_i = q * B * (1 - nu^2) * I_s / E_s
```

- `s_i` = immediate settlement (m; report in mm).
- `q` = net applied pressure (kPa); `B` = footing width (m).
- `nu` = Poisson ratio (sand ~0.3, clay undrained ~0.5).
- `I_s` = influence factor for shape/rigidity/depth (dimensionless,
  roughly 0.8-1.2 for common cases; rigid circular ~0.79 at centre
  form depending on definition - state source table used).
- `E_s` = soil stiffness modulus (kPa; 1 MPa = 1000 kPa), strain-level
  appropriate; the dominant uncertainty - always sensitivity-test E_s.

### Consolidation settlement (per sublayer)

```
s_c = m_v * delta_sigma'_v * H_layer
or  s_c = H/(1+e_0) * [ C_r*log(sigma'_p/sigma'_v0)
                         + C_c*log((sigma'_v0+delta_sigma')/sigma'_p) ]
t = T_v * H_dr^2 / c_v
```

- `s_c` = primary consolidation settlement (m -> mm).
- `m_v` = coefficient of volume compressibility (m2/MN or 1/kPa -
  watch units); `delta_sigma'_v` = vertical effective stress increase
  at sublayer midpoint (kPa); `H_layer` = sublayer thickness (m).
- `e_0` = initial void ratio; `C_c`, `C_r` = compression/recompression
  indices (dimensionless); `sigma'_v0` = initial vertical effective
  stress (kPa); `sigma'_p` = preconsolidation pressure (kPa).
- `t` = time to a given degree of consolidation; `T_v` = time factor
  (0.197 for 50%, 0.848 for 90% average consolidation, standard values);
  `H_dr` = longest drainage path (m); `c_v` = coefficient of
  consolidation (m2/year).
- Stress increase estimate, 2:1 method:
  delta_sigma(z) = q*B*L / ((B+z)*(L+z)), z = depth below base (m).
  Use elastic (Boussinesq/Fadum) solutions for rafts and close footings.

### Settlement criteria (typical serviceability guide values)

- Total settlement: 25 mm often acceptable for isolated footings on
  sand; 40-65 mm on clay for flexible structures; rafts may tolerate
  65-100 mm if uniform. Machinery/precision: project-specific, tighter.
- Angular distortion beta = differential settlement / distance:
  ~1/500 safe for most buildings; 1/300 first cracking in walls/
  finishes; 1/150 structural damage risk territory. (Classic
  Bjerrum/Skempton-MacDonald style guidance; confirm project limits.)
- Tilt of tall/rigid structures: often limited to ~1/500-1/1000.

### Presumptive bearing ranges (concept only, verify by investigation)

- Dense gravel/dense sand: 300-600 kPa allowable (settlement-checked).
- Medium dense sand: 150-300 kPa. Loose sand: 50-100 kPa.
- Stiff clay (c_u 75-150 kPa): 150-300 kPa. Firm clay (40-75): 75-150.
- Soft clay (c_u < 40 kPa): < 75 kPa, settlement usually governs.
- Sound rock: 1000+ kPa, governed by discontinuities/weathering.

These ranges are for feasibility conversation, never for construction.

## Common failure modes

- **Allowable pressure misused:** report value for one footing size/depth
  applied to larger/deeper footings where settlement scales with size.
- **Settlement not checked:** bearing FS = 3 satisfied, building still
  cracks from 80 mm differential consolidation.
- **Water table ignored:** founding in dry season, buoyancy/effective
  stress failure in wet season; uplift under raft with no resistance.
- **Eccentricity beyond kern:** partial contact, rocking, pressure
  concentration at toe, progressive tilt.
- **Undrained/drained mix-up:** long-term drained strength used for
  rapid loading on clay, or undrained checked but consolidation ignored.
- **Soft layer below stress bulb missed:** boreholes too shallow;
  punching into weak layer beneath a strong crust.
- **Adjacent effects:** new footing surcharging existing, excavation
  removing lateral support/passive resistance, dewatering settlement.
- **Expansive/collapsible soil:** heave on wetting or collapse settlement
  not in the standard bearing/settlement checks.
- **Frost heave:** shallow founding above frost depth in silty soil.
- **Structural footing failure:** punching shear, inadequate dowels,
  or reinforcement placed at wrong face for uplift/moment reversal.
- **Parameter optimism:** mean test values used as characteristic,
  stiffness from small-strain tests applied at working strain.

## Verification checklist

- [ ] Ground model drawn; investigation depth adequate for footing size
- [ ] Parameters characteristic (cautious), sources/correlations stated
- [ ] Design format single and explicit (FS or partial factors)
- [ ] Eccentricity/kern and effective area checked per combination
- [ ] Bearing checked drained and undrained; governing case identified
- [ ] Sliding/overturning checked with minimum concurrent vertical load
- [ ] Immediate settlement estimated with sensitivity on stiffness
- [ ] Consolidation magnitude and rate estimated for clay layers
- [ ] Differential settlement / angular distortion vs structure limits
- [ ] Highest credible groundwater: buoyancy, uplift, effective stress
- [ ] Footing structural design: bending, shear, punching, dowels, cover
- [ ] Frost, sulfate, expansive/collapsible, liquefaction screened
- [ ] Adjacent foundations/excavations/utilities considered
- [ ] Founding inspection, monitoring, and contingency specified

## Output format

Produce, per footing type (and per critical individual footing):

1. **Basis:** loads table per combination, ground model sketch/section,
   parameters with sources, design format and code references.
2. **Geometry:** B x L, founding depth, thickness, founding stratum.
3. **Bearing check:** e, B'/L', q_ult breakdown by term, design/allowable
   pressure, utilisation or FS, governing drained/undrained case.
4. **Contact pressures:** q_avg, q_max, q_min under service combinations.
5. **Sliding/overturning/uplift:** resistance, demand, FS/utilisation.
6. **Settlement estimate:** immediate + consolidation + secondary,
   total at end of construction and long term, time rate, differential
   and angular distortion vs stated limits.
7. **Structural check summary:** bending/shear/punching utilisation,
   reinforcement concept, cover/durability class.
8. **Risks & requirements:** investigation gaps, sensitivity verdicts,
   inspection/monitoring, and a clear fit/not-fit recommendation with
   the controlling limit state named.
