---
name: utility-capacity-responses
description: Use when preparing or evaluating a utility pre-application / capacity response, will-serve letter, or service-capacity assessment for electric, water, sewer, gas, or district energy serving a new or expanded development or invention facility.
---

# Pre-Application Capacity Responses (Utility)

## Purpose

Determine, document, and communicate whether utility systems can serve a proposed
load/flow at a specific point of connection, what upgrades are required, who pays,
how long it takes, and what conditions apply — before design money is spent on an
infeasible site or undersized service. A good capacity response is quantitative,
conditional, time-limited, and explicit about what it is not (not a guarantee,
not a construction approval).

Written from either side: utility engineer responding, or applicant/developer
preparing a request and critically evaluating the response received.

## When to use

- Site selection / feasibility for a building, plant, data load, EV charging,
  electrification retrofit, or prototype facility.
- Pre-application meeting with electric/water/sewer/gas utility.
- Will-serve / capacity letter for financing, permitting, or land purchase.
- Load increase, change of use, added generation/export, or phased development.
- Checking a received capacity letter for hidden conditions and expiry.

## Inputs needed

1. Site: address/parcel, site plan, proposed point(s) of connection, easements.
2. Demand profile: for electric — connected load, demand load (kW/kVA), PF,
   load factor, phase/voltage requested, motor/HVAC/EV/process breakdown,
   ramp/phasing schedule, export/generation if any. For water/sewer — average
   day, max day, peak hour flows, fire flow, fixture units, industrial discharge
   quality. Gas — peak hourly/daily demand, pressure, interruptible vs. firm.
3. Existing service: size, meter/account, historical usage (12–24 months),
   existing demand peaks.
4. Schedule: required in-service date, construction phasing, temporary service.
5. Utility system data (utility side): feeder/substation loading, pipe capacity
   and pressure zone, downstream sewer capacity, committed loads from other
   approved developments, planned capital projects.
6. Applicable standards/tariffs: service rules, extension policy, cost-sharing,
   interconnection rules, design standards, permit requirements.

If demand is a single number with no profile/phasing, send it back — capacity
answers without a load shape are guesses.

## Method

1. **Define the ask precisely.** Point of connection, magnitude, timing, phasing,
   reliability needs (dual feed, firm vs. interruptible), and growth allowance.
   Separate firm committed demand from speculative future phases.
2. **Establish existing system capacity at that point.** Electric: feeder and
   substation normal + emergency (N-1) ratings, current coincident peak, voltage
   regulation, fault duty. Water: main size/material/age, pressure zone HGL,
   storage, fire-flow test. Sewer: downstream pipe/pump capacity, infiltration,
   treatment allocation. Gas: main pressure/capacity at peak-day conditions.
3. **Subtract committed loads.** Approved-but-unbuilt developments, reserved
   capacity, and planned transfers. Capacity promised twice is the classic failure.
   Maintain a commitment ledger with expiry dates.
4. **Apply coincidence/diversity correctly.** Proposed demand at system peak ≠
   nameplate sum. Use demand factors by end use, coincidence factor for the
   feeder/zone, and state them. For water/sewer use peaking factors by land use.
5. **Model, don't eyeball, when near limits.** Load flow (electric), hydraulic
   model (water/sewer), or pressure/flow calc (gas) when utilization >~70–80%
   or voltage/pressure margins are thin. Record model, scenario, and year.
6. **Identify the limiting element.** The answer is governed by the weakest link:
   a substation transformer, one pipe segment, a lift station, a regulator.
   Name it, quantify headroom before/after, and state upgrade that relieves it.
7. **Scope upgrades and responsibilities.** On-site vs. off-site, utility vs.
   applicant scope, easements/ROW, permits, long-lead equipment (transformers,
   switchgear, pumps), outage/switching constraints.
8. **Estimate cost and cost allocation.** Extension policy: applicant contribution,
   allowances, refund provisions, system development charges/capacity fees,
   tap/connection fees. Give range + basis + validity; never a bare number.
9. **Schedule with dependencies.** Design, permitting, procurement lead times,
   construction, inspection, energization/PTO. Identify critical path item
   (often transformer/switchgear or off-site main). Compare to required date;
   state gap plainly if infeasible.
10. **Conditions and expiry.** Capacity reserved only upon executed agreement/
    payment; response valid for a stated period (commonly 6–12 months); re-study
    triggers (demand increase >10%, schedule slip, point-of-connection change).
11. **Alternatives if capacity is short.** Phased load, on-site generation/storage
    (with interconnection review), demand management, alternate connection point,
    reduced fire-flow via sprinklers/storage (water), interruptible service.
12. **Issue the response letter/memo** in the format below; log it in commitment
    tracking so the same capacity is not re-promised.

### Evaluating a response you received (applicant side)

- Is headroom quantified, or just "capacity is available"? Demand numbers.
- Which element limits, and does the upgrade scope actually relieve it?
- Are costs capped, estimated, or open-ended? What triggers re-pricing?
- Does the schedule include procurement + permits + PTO, or construction only?
- Expiry date, reservation conditions, and what happens if you phase?
- Are fees (capacity/system development/tap) all listed, with rate schedule date?

## Key formulas & checks

Symbols: P = real power [kW], S = apparent power [kVA], PF [—], LF = load factor
[—], Q = flow [L/s, gpm, or m³/day — state], H = head/pressure, D = pipe diameter.

Electric:
- `S = P / PF`; `I_3ph = S×1000/(√3×V_LL)` [A].
- Demand load: `P_demand = Σ (P_connected,i × DF_i)`, DF = demand factor [—]
  per end use (lighting ~0.9–1.0, receptacle 0.5–0.8, HVAC per calc, EV per
  managed/unmanaged charging assumption — state it; unmanaged EV can dominate).
- Feeder utilization: `U% = (P_existing_coincident + P_committed + P_new_coincident)
  / Rating_normal × 100`. Also check N-1 emergency rating where applicable.
  Planning headroom targets often keep normal loading ≤80–90% to allow growth/
  contingencies — follow the specific utility's planning criteria.
- Voltage drop / regulation check at peak; fault current at new service vs.
  equipment ratings; transformer sizing with load factor and ambient derating.
- Energy: `E = P_avg × hours` [kWh]; `LF = P_avg/P_peak`. Low LF + high peak =
  capacity cost driver; consider demand management.

Water:
- Average day demand from land use (e.g., L/person/day, per unit, per m² —
  use local utility factors). Max day ≈ 1.5–2.5× avg day; peak hour ≈ 2–4× avg
  (system-specific). Fire flow per fire code / ISO-type method, duration stated.
- Required capacity = max(peak hour, max day + fire flow) per local standard.
- Hazen-Williams headloss: `h_f = 10.67 × L × Q^1.852 / (C^1.852 × D^4.87)`
  [m, with Q m³/s, D m, L m; C = roughness coeff., ~130 new ductile iron,
  lower with age]. Residual pressure at peak/fire flow must meet minimum
  (commonly ≥20 psi / 140 kPa residual during fire flow; normal ≥35–40 psi —
  verify local standard).
- Velocity check: typically 0.9–2.4 m/s (3–8 ft/s) design range in mains.

Sewer:
- Design flow = avg flow × peaking factor (often 2.5–4 for small systems,
  decreasing with population) + infiltration/inflow allowance.
- Manning full-flow capacity: `Q_full = (1/n) × A × R^(2/3) × S_slope^(1/2)`
  [m³/s; A m², R hydraulic radius m, n ~0.013 PVC/concrete]. Check d/D ratio
  at design flow against utility criterion (often ≤0.75–0.85 for new design).
- Lift station: firm capacity = capacity with largest pump out of service.

Gas:
- Peak hourly demand [m³/h or therms/h] at design temperature; diversity by
  customer class; regulator/meter sizing at required delivery pressure;
  check main capacity at peak-day, low-pressure condition.

General:
- Headroom: `Headroom = Capacity_limiting − (Existing + Committed + Proposed)`.
  Report in native units and %; negative headroom = upgrade required, sized to
  restore positive headroom plus growth allowance.
- Cost allocation sanity: $/kW or $/unit of capacity vs. recent projects;
  flag outliers. Escalate estimates to construction midpoint.

## Common failure modes

- Nameplate sum used as demand (overbuild) or optimistic diversity (underbuild).
- Committed-but-unbuilt loads ignored; capacity double-promised.
- Limiting element off-site/downstream never checked (sewer especially).
- Fire flow forgotten or assumed available without a flow test/model.
- EV charging, electrified heating (cold-snap coincident peak), or process
  loads omitted from demand profile.
- Schedule ignores transformer/switchgear lead times (can exceed a year).
- Letter with no expiry, no conditions, read by lender as a guarantee.
- Cost estimate excludes easements, restoration, permits, capacity fees.
- Export/generation treated as negative load without interconnection study.
- Phasing: full build-out capacity assumed available on day one.

## Verification checklist

- [ ] Demand profile, phasing, point of connection precisely defined
- [ ] Existing + committed loads subtracted; commitment ledger updated
- [ ] Coincidence/demand/peaking factors stated with sources
- [ ] Limiting element named; headroom quantified before/after
- [ ] Model/calc performed when utilization high; scenario/year recorded
- [ ] Voltage/pressure/residual and fault-duty criteria checked
- [ ] Upgrade scope split utility vs. applicant; easements/permits listed
- [ ] Costs ranged with basis, fees itemized, allocation policy cited
- [ ] Schedule includes design, procurement, permits, construction, PTO
- [ ] Conditions, reservation requirements, and expiry date explicit
- [ ] Alternatives offered if capacity short or schedule infeasible
- [ ] Letter states it is not construction approval / not a guarantee

## Output format

Produce a capacity response letter/memo containing:

1. Header: applicant, site, date, response validity/expiry, reference numbers.
2. Request summary: demand/flow by phase, point of connection, required date.
3. Findings: available capacity, limiting element, headroom table
   (existing / committed / proposed / remaining).
4. Required upgrades: scope, responsibility, easements, standards.
5. Cost estimate: itemized range, fees, allocation basis, payment triggers.
6. Schedule: milestones with lead times, critical path, feasibility vs. need date.
7. Conditions: agreement, reservation, re-study triggers, inspection/PTO.
8. Alternatives / phasing options if applicable.
9. Next steps and contacts; disclaimer on validity and non-guarantee.
10. Attachments: site/connection sketch, demand calc, model summary.

## References to consult

Utility service rules, extension policies, and design standards for the specific
utility; IEEE/NESC for electric distribution planning; AWWA manuals for water
distribution; state/provincial wastewater design criteria (e.g., Ten States
Standards); local fire code for fire flow; NEC Article 220 load calculations.
Current local documents govern over generic values above.

## Appendix A — Demand data request form (applicant to utility)

- Project name, site address/parcel, applicant and engineer contacts.
- Land use / process description; floor area; units/beds/seats as applicable.
- Electric: connected + demand kW/kVA by end use, PF, voltage/phase requested,
  largest motor (hp, starting method), EV count + managed charging plan,
  generation/export kW, storage kW/kWh, required date, phasing table.
- Water: avg/max-day/peak-hour demand with factors, fire flow + duration,
  irrigation, cooling/process makeup, backflow devices.
- Sewer: avg/peak flow, discharge quality (BOD/TSS/FOG, industrial survey),
  lift station needs, grease/oil interceptors.
- Gas: peak hourly/daily demand, delivery pressure, firm vs. interruptible.
- Site plan with proposed connection points and easement corridors.
- Schedule: design, permit, construction, occupancy milestones.

Incomplete forms get queued, not answered. Submit the form complete.

## Appendix B — Capacity letter quality scorecard (0/1 each)

Quantified headroom; limiting element named; committed loads addressed;
demand factors stated; upgrade scope + responsibility split; cost range with
basis; fees itemized; schedule with lead times; conditions + expiry;
alternatives if constrained; non-guarantee disclaimer; named contact/next
step. Score <8/12: request clarification before relying on the letter for
land purchase, financing, or design freeze.

## Appendix C — Phasing and reservation practice

Reserve capacity only for the phase with executed agreement/payment; later
phases re-studied against then-current commitments. If the applicant delays
beyond validity, capacity returns to the pool — state this in the letter so
no party is surprised. Track reservations in a ledger: applicant, magnitude,
point of connection, expiry, status. Review the ledger before every new
response; it is the only defense against double-promising.

## Appendix D — Utility-specific traps

- **Electric:** service voltage choice drives cost (480Y/277 vs. 208Y/120);
  fault current may force higher-AIC gear; demand ratchets affect operating
  cost, not just capacity; export studied separately from load.
- **Water:** fire flow + sprinkler demand may exceed domestic peak and size
  the service; pressure zone boundary near site = verify which zone serves;
  backflow and metering requirements add cost/space.
- **Sewer:** invert elevation decides gravity vs. lift station (capital +
  lifetime O&M); downstream capacity, not the fronting main, often limits;
  FOG/industrial pretreatment can be the real constraint.
- **Gas:** firm capacity on design day vs. interruptible curtailment risk;
  regulator station siting/noise; electrification plans may strand investment.
- **District energy/telecom:** capacity, redundancy, and rate structure
  vary; confirm outage/maintenance windows in writing.
