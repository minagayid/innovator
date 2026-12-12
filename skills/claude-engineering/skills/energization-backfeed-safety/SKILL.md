---
name: energization-backfeed-safety
description: Use when preparing or reviewing a permission-to-operate (PTO), energization, backfeed-prevention, or interconnection safety memo for generators, solar PV, batteries, UPS, or any source that can energize a building or utility system.
---

# Permission-to-Operate / Energization & Backfeed Safety Memos

## Purpose

Ensure no alternate source — generator, PV inverter, battery (BESS), UPS, EV
bidirectional charger, or temporary construction power — can backfeed a utility
feeder, energize supposedly dead conductors, or parallel out of phase, and that
energization only occurs under a documented permission-to-operate (PTO) process
with tested protective functions. The memo is the safety case: sources, isolation,
protection, grounding, labeling, testing, and operating procedure in one place.

Life safety dominates: backfeed has killed line workers who believed a feeder
was de-energized. When in doubt, the answer is do not energize.

## When to use

- New or modified service, generator, PV, BESS, microgrid, or transfer scheme.
- Requesting utility PTO / authorization to operate in parallel.
- Temporary power, phased energization, or partial occupancy energization.
- Reviewing a contractor energization plan, switching procedure, or LOTO plan.
- Incident / near-miss review involving unexpected energization.

## Inputs needed

1. Single-line diagram (SLD) as-built: utility service, meters, main disconnect(s),
   transfer switches (ATS/MTS), inverters, generators, panels, grounding electrodes.
2. Equipment data: ratings (kVA/kW, V, A, phases), listings (e.g., UL 1741 / IEEE
   1547 for inverters, UL 1008 transfer switches, UL 2200 generators), fault-current
   ratings (SCCR/AIC), interrupting ratings.
3. Utility requirements: interconnection agreement, PTO conditions, required
   visible-break disconnect, metering, protection settings, witness testing.
4. Protection study: short-circuit, coordination, arc-flash labels; relay settings.
5. Grounding/bonding design: system grounding type, neutral switching (solid vs.
   switched), ground-fault protection, separately-derived system determination.
6. Operating modes: grid-parallel, islanded, standby-only, peak shaving, export/
   non-export; load list for backed-up panel; black-start sequence if any.
7. Test records: insulation resistance, continuity, phasing, rotation, protective
   function tests, transfer tests under load.
8. Personnel/roles: authorized operators, utility contact, LOTO procedure.

## Method

1. **Inventory every source.** List utility, each generator/inverter/BESS/UPS,
   and any tie to another building/feeder. For each: can it energize (a) the
   building bus, (b) upstream of the main disconnect, (c) the utility feeder?
   Draw all paths on the SLD. Any path to the utility without approved parallel
   operation is a stop-work finding.
2. **Classify operation.** Standby-only (never parallel, break-before-make),
   momentary parallel (closed transition, typically <100 ms–1 s, utility-approved),
   or continuous parallel (export or non-export). Requirements escalate sharply
   across these classes; do not let a standby system drift into parallel operation.
3. **Verify isolation / anti-backfeed means.** Acceptable means, as applicable:
   listed transfer switch interlocked break-before-make; inverter anti-islanding
   certified to IEEE 1547 / UL 1741 (cease to energize on loss of grid within
   required time); reverse-power / directional relays; mechanical/electrical
   interlocks preventing simultaneous closure; visible-break lockable disconnect
   accessible to utility. Software-only prevention without listed hardware
   protection is generally insufficient for utility parallel operation.
4. **Check neutral and grounding.** Determine if each source is separately derived.
   Switched-neutral transfer requires ground-fault sensing/protection coordinated
   for both modes and a single neutral-to-ground bond per active source; solid-
   neutral requires careful GF and circulating-current review. Verify no duplicate
   bonds creating parallel neutral/ground paths, and electrode system continuity.
5. **Verify fault duty and protection in every mode.** Available fault current
   differs grid-fed vs. islanded (inverter-limited vs. generator). Check AIC/SCCR
   ≥ available fault current in each mode; protective devices must still clear
   faults on generator/inverter source (low fault current may not trip breakers —
   check pickup vs. generator decrement curve / inverter current limit).
6. **Check synchronization (if any parallel).** Voltage, frequency, phase sequence,
   phase angle windows; sync-check relay (ANSI 25) settings; reverse-power (32),
   over/under voltage (59/27), over/under frequency (81), directional overcurrent
   (67) as required by utility/IEEE 1547 category. Record settings and test them.
7. **Load and capacity check.** Backed-up load ≤ source continuous rating with
   motor-starting, step-load, harmonic (VFD/UPS) and derating (altitude/temp)
   allowances. Load-shed scheme if load can exceed source. Battery: usable kWh,
   discharge rate, reserve SOC, recharge source (grid recharge restrictions).
8. **Labeling and signage.** Permanent plaques at service, meters, disconnects,
   and each source identifying all sources, disconnect locations, and warning
   that terminals may be energized from multiple sources. Directory updates.
   Arc-flash and shock labels per NFPA 70E / site standard.
9. **Pre-energization testing.** Dead checks first: insulation, continuity,
   torque, phasing. Then controlled energization: voltage/rotation verification,
   protective function trip tests, transfer test (simulate utility loss),
   anti-islanding witness test if utility requires, backfeed measurement upstream
   of open disconnect (must be ~0 V). Record instrument, date, tester, results.
10. **PTO gate.** No parallel operation before written utility PTO where required.
    Confirm interconnection agreement executed, inspections passed (AHJ),
    metering installed, witness tests complete. State explicitly in memo what
    operation is authorized, from when, and what remains prohibited.
11. **Operating & emergency procedure.** Normal switching steps, LOTO points for
    each source (including stored energy: batteries, DC PV conductors energized
    in daylight, UPS capacitors), emergency shutdown, utility notification,
    re-energization after outage (avoid cold-load pickup / inrush issues).
12. **Ongoing compliance.** Periodic testing schedule (transfer, generator load
    bank/exercise, relay calibration, battery capacity), change control: any
    added source/load/settings change reopens this memo.

## Key formulas & checks

Symbols: S = apparent power [kVA], P = real power [kW], V_LL = line-line voltage
[V], I = current [A], PF = power factor [—], Z = impedance [Ω or pu],
I_sc = short-circuit current [A], t = time [s], E = energy [kWh].

- Three-phase current: `I = S×1000 / (√3 × V_LL)` [A]. Single-phase: `I = S×1000/V`.
- Source sizing: `S_source ≥ S_load / PF_load` with margin; continuous loading
  typically ≤80–90% of standby rating for reliability; prime/continuous ratings
  differ from standby — use correct rating class.
- Motor starting: starting kVA ≈ `kVA_start = hp × code_factor` (NEMA code letter,
  ~3–6× running kVA typical); voltage dip `ΔV% ≈ kVA_start/(kVA_start + kVA_sc_source)×100`,
  kVA_sc_source from generator subtransient reactance X″d (often 0.10–0.15 pu):
  `kVA_sc = S_rated / X″d_pu`. Keep dip within load tolerance (often ≤15–20%).
- Generator fault current (initial): `I_sc ≈ I_rated / X″d_pu`, decaying rapidly;
  check protective device trip time against decrement curve, not just initial value.
- Inverter fault contribution: typically 1.1–1.5× rated current, current-limited;
  do not assume breaker magnetic trip will operate in island mode.
- Utility fault current: from utility letter (available fault current at service);
  equipment AIC/SCCR must be ≥ that value (series ratings only if listed/tested).
- Anti-islanding: certified inverters must detect island and cease energizing
  within IEEE 1547 required time (commonly ≤2 s for unintentional island);
  voltage/frequency trip windows and times per applicable IEEE 1547 category
  and utility tariff — record actual settings, do not assume defaults.
- Sync windows (typical, verify per utility/relay): ΔV ≤5–10%, Δf ≤0.1–0.3 Hz,
  Δphase ≤10–20° at breaker close accounting for breaker closing time.
- Battery runtime: `t = E_usable / P_load` [h], E_usable = nameplate kWh ×
  allowable DoD × efficiency × aging/temperature factors. State reserve.
- Voltage drop (feeder): `ΔV = √3 × I × L × (R cosθ + X sinθ)` [V], L in consistent
  length units with R,X per unit length. Design targets commonly ≤3% branch,
  ≤5% total (guidance, not a safety limit).
- Ground-fault: pickup and delay coordinated so only faulted feeder trips in
  both grid and island modes; neutral switching changes sensing — test both.
- Backfeed check criterion: with utility disconnect open and alternate source
  running (standby mode), voltage upstream of transfer means must be essentially
  zero (induced/capacitive ghost voltage distinguished with low-impedance tester).

## Common failure modes

- Generator connected via breaker interlock kit incorrectly installed / interlock
  defeated; male-to-male cord ("suicide cord") — immediate stop, remove.
- PV/BESS export enabled before PTO; non-export controls not listed/tested.
- Neutral double-bond or missing bond after transfer-switch change; GF nuisance
  trips or, worse, GF blind in one mode.
- Protection set for grid fault levels only; island faults don't clear.
- Closed-transition ATS paralleling without utility approval/sync protection.
- Backed-up panel overloaded; motor starting collapses generator voltage.
- Labels/directories not updated — responders unaware of second source.
- DC PV / battery conductors assumed dead after AC disconnect opened.
- Settings changed in field without study update or utility notification.
- Temporary construction generator tied into building without transfer means.

## Verification checklist

- [ ] All sources inventoried; every backfeed path traced on as-built SLD
- [ ] Operation class (standby / momentary / continuous parallel) stated & approved
- [ ] Listed transfer/anti-islanding/interlock means verified, not software-only
- [ ] Neutral switching, bonding, grounding, GF protection correct in all modes
- [ ] AIC/SCCR ≥ available fault current; protection clears in island mode too
- [ ] Sync/protective relay settings recorded and trip-tested (if parallel)
- [ ] Load, motor-starting, battery runtime calculations checked with margins
- [ ] Visible-break lockable disconnect (if required) installed & accessible
- [ ] Multi-source labeling, directories, arc-flash labels complete
- [ ] Pre-energization + transfer + anti-islanding tests passed and recorded
- [ ] AHJ inspection passed; written utility PTO received before parallel operation
- [ ] Switching/LOTO/emergency procedure issued; operators trained & named

## Output format

Produce an energization / PTO safety memo containing:

1. Header: site, service/account (if releasable), date, author, revision, status
   (requesting PTO / authorized / standby-only).
2. Executive decision box: what may be energized, in what mode, from when;
   explicit prohibitions.
3. Source inventory table + SLD reference (attach/redline SLD).
4. Anti-backfeed / isolation design description with equipment listings.
5. Grounding/neutral/GF analysis for each operating mode.
6. Fault-duty and protection summary with settings table.
7. Load/capacity/motor-starting/battery calculations.
8. Labeling schedule (location + text).
9. Test plan and results table (test, criterion, result, date, tester).
10. PTO conditions checklist: utility, AHJ, metering, witness tests — status each.
11. Operating, switching, LOTO, and emergency procedures.
12. Change-control and periodic-test requirements; signatures (engineer/owner/
    utility as applicable).

State clearly if PTO has NOT been granted: "Parallel operation is not authorized
until written utility permission is received."

## References to consult

NFPA 70 (NEC) Articles 230, 250, 445, 690, 700–708, 705 as applicable; NFPA 70E;
IEEE 1547 + UL 1741 (interconnection/anti-islanding); UL 1008/2200 listings;
utility interconnection tariff/handbook for the specific service; ANSI/IEEE relay
device numbers. Consult current editions and the utility's requirements — they
govern over generic guidance.

## Appendix A — Switching procedure template (adapt per site)

1. Confirm authorization: PTO/permit reference, scope, date/time window.
2. Notify utility and affected occupants; post attendant at disconnects.
3. Verify source status: utility voltage/rotation, generator ready, fuel,
   battery SOC, inverter settings revision.
4. Open/close devices in listed sequence only; one operator, one checker
   reading back each step; no improvisation mid-sequence.
5. Verify result with instruments (voltage, rotation, load current) at
   listed test points; record readings.
6. Apply locks/tags per LOTO plan; update status board and directories.
7. Abort criteria: unexpected voltage, alarm, smell/sound, protection
   operation — stop, make safe, escalate. State abort authority: anyone.

## Appendix B — Source-specific hazards

- **PV:** DC conductors live in daylight even with AC open; rapid-shutdown
  function and labeling; arc-flash on DC side; roof access for firefighters.
- **BESS:** stored energy cannot be "switched off" at cell level; thermal
  runaway isolation, ventilation, emergency response guide for responders.
- **Generator:** fuel system, exhaust/CO, hot surfaces, auto-start during
  maintenance — disable auto-start and lock out before work.
- **UPS:** internal batteries + capacitors; bypass path can backfeed input.
- **EV bidirectional:** vehicle as source; only listed equipment and utility
  approval make this parallel operation, not a charger setting.
- **Temporary power:** construction generators and spider boxes tied into
  permanent panels without transfer means are a recurring fatal pattern.

## Appendix C — Witness test record fields

Test name; procedure reference; instrument make/model/serial/calibration due;
initial conditions; steps; expected vs. measured values with units; pass/fail
criterion; tester and witness signatures; date/time; deficiencies and retest
date. Photograph nameplates, settings screens, and label installations.

## Appendix D — Protection device quick reference (ANSI numbers)

- 25 sync-check; 27 undervoltage; 32 reverse/directional power;
  50/51 overcurrent (instantaneous/time); 59 overvoltage;
  67 directional overcurrent; 81 over/under frequency;
  87 differential; 86 lockout relay.
Record for each applied function: pickup, time delay/curve, CT/PT ratios,
trip target (breaker/shunt/contactor), test method and last test date.
Settings without test records are assumptions, not protection.

## Appendix E — Energization day roles

- **Person in charge:** owns sequence, abort authority, utility contact.
- **Operator:** performs switching, one step at a time.
- **Checker:** reads procedure, verifies device IDs, records readings.
- **Standby:** fire watch / first aid, keeps bystanders clear.
No person works alone on energization; no step skipped because of schedule.
