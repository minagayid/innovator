---
name: diaphragm-shear
description: Use when designing or checking floor and roof diaphragms, shear walls, collectors, and chords that transfer wind or seismic loads to vertical lateral elements, including shear flow, openings, and flexible-versus-rigid behaviour.
---

# Diaphragm Shear (Wind & Seismic)

## Purpose

Floors and roofs are horizontal beams. They collect lateral load from
facades and from their own mass, span between vertical lateral elements
(walls, braced bays, moment frames), and deliver the load as shear flow
into those elements through chords and collectors.

Most lateral failures and most modelling errors live here: a diaphragm
assumed rigid that is actually flexible, collectors omitted around
openings, chord forces with nowhere to go at a re-entrant corner, or
shear connections spaced for average shear instead of peak shear.

This skill gives a complete hand-checkable method. Binding capacities,
load combinations, and detailing rules come from the adopted standards
(for example ASCE/SEI 7 for loads and diaphragm classification,
ACI 318 for concrete diaphragms, AISC 360 / SDI for steel deck,
EN 1992/EN 1993/EN 1998 in the Eurocode system, and local code).

## When to use

- Any building where wind/seismic load must travel horizontally to
  reach walls, cores, or braced frames.
- Checking a 3D model: is the rigid-diaphragm assumption justified?
- Floors/roofs with large openings: stairs, atria, shafts, skylights.
- Precast, timber, steel-deck, or composite diaphragms where shear
  transfer depends on connectors, topping, or fasteners.
- Transfer diaphragms at podium/setback levels with discontinuous walls.
- Assessing an existing building for lateral retrofit or added openings.
- Non-building structures: bridge decks, platforms, tank roofs acting
  as diaphragms.

## Inputs needed

### Geometry

- Diaphragm plan dimensions per level: length, width, shape, re-entrant
  corners, openings (size and location), edge distances.
- Locations and lengths of vertical lateral elements per direction;
  support conditions of the diaphragm span (simple, continuous,
  cantilevered ends).
- Chord locations (edge beams/walls) and collector lines to each wall.
- Level-to-level changes: walls that stop, shift, or start at this floor.

### Construction of the diaphragm

- Type: cast-in-situ concrete slab, composite deck + topping, precast
  units + topping, timber sheathing, steel deck bare, bracing in plane.
- Thickness, material strengths (concrete f'c/fck MPa, deck gauge,
  sheathing grade), reinforcement/fastener layout and spacing.
- Connections: slab-to-wall dowels, deck fasteners (screw/weld pattern),
  side-lap fasteners, precast ties, collector splices.
- Construction joints, pour strips, and any plane of weakness.

### Loads

- Wind: storey shear per level and direction from facade pressures,
  including torsional cases and internal pressure where relevant.
- Seismic: storey forces, diaphragm design force per code (often
  amplified above the storey force), mass distribution, accidental
  eccentricity, vertical-element overstrength requirements where the
  code imposes them on collectors/diaphragms.
- Concurrent gravity load on chords/collectors (they are also beams/
  columns carrying vertical load - combined actions matter).

### Criteria

- Strength format and combinations; capacity-reduction / partial factors.
- Deflection limit for the diaphragm itself and drift limits overall.
- Classification thresholds for flexible/rigid behaviour in adopted code.
- Detailing/ductility class: is the diaphragm required to remain
  essentially elastic while walls/frames yield?

## Method

1. **Isolate one level, one direction.** Draw the diaphragm plan with
   vertical elements as supports, applied lateral load as distributed
   load along the loaded edges (wind) or as mass-proportional inertia
   (seismic). Repeat for the orthogonal direction and torsion cases.

2. **Classify diaphragm behaviour.** Compare diaphragm in-plane
   deflection with the drift of the vertical elements it spans between.
   Common code rule of thumb: flexible if diaphragm deflection exceeds
   about twice the average storey drift of supporting elements;
   otherwise rigid/semi-rigid analysis distributes load by stiffness.
   Record the classification and its basis - it changes every reaction.

3. **Distribute load to vertical elements.**
   - Flexible: tributary-area (simple-span) reactions; torsion largely
     ignored by the diaphragm, each element takes its tributary share.
   - Rigid: reactions by relative stiffness plus torsional moment from
     eccentricity between centre of mass/load and centre of rigidity,
     including accidental eccentricity required by code.
   - Semi-rigid: model diaphragm stiffness explicitly; justify the
     stiffness value (cracked concrete, deck shear stiffness, etc.).

4. **Model the diaphragm as a horizontal beam.** Span = distance
   between vertical elements; depth = diaphragm dimension perpendicular
   to load. Compute shear diagram V(x) and moment diagram M(x) along
   the span, including cantilever overhangs beyond end supports.

5. **Compute shear flow and unit shear.** Peak unit shear usually at
   supports and at opening corners, not midspan. Check against
   diaphragm shear capacity for the actual construction/fastener pattern.

6. **Compute chord forces.** Tension/compression couple at diaphragm
   edges from M(x). Trace chords around corners and openings; a chord
   that terminates at an opening needs a detour with collectors.

7. **Design collectors (drag struts).** Where a wall/frame is shorter
   than the diaphragm depth, or offset, collectors accumulate shear
   flow along their length and deliver axial force into the element.
   Include collector splices, connections into the wall, and combined
   gravity bending if the collector is also a beam.

8. **Handle openings explicitly.** Recompute net depth at the opening
   section; check shear around the opening perimeter, trimmer/chord
   forces beside it, and diagonal tension at corners (add diagonal
   reinforcement/fastening where concrete/timber). Large openings
   (>~15-25% of diaphragm area or cutting a chord/collector line)
   usually need a sub-diaphragm analysis.

9. **Check transfer conditions.** Walls discontinued above/below,
   columns landing on the diaphragm, podium levels: the diaphragm must
   transfer the full element force horizontally to the elements below.
   These levels often attract code amplification factors - apply them.

10. **Check connections for the shear flow they actually see.**
    Fastener/dowel spacing from local unit shear, not average.
    Check edge distances, tear-out, concrete breakout/pullout of
    embedded items, deck side-lap capacity, and weld/screw capacities
    under cyclic (seismic) degradation where relevant.

11. **Check diaphragm deflection.** Shear deformation plus chord
    bending (flange) deformation plus connection slip. Confirm the
    classification in step 2 still holds with the computed deflection;
    iterate if it flips.

12. **Combine with gravity and check the pieces as members.**
    Chords/collectors as beams/columns under axial + bending;
    diaphragm slab under in-plane shear + gravity punching/bending;
    walls receiving the shear checked for their own in-plane capacity.

13. **Detail for the assumed behaviour.** Continuity reinforcement,
    chord splices capable of full chord force, collector anchorage
    into walls (developed length, not just bearing), diaphragm-to-wall
    dowels across the full wall length, and construction joints
    located/detailed so they do not sever the shear path.

## Key formulas & checks

### Horizontal beam analogy

```
w(x)  = lateral load per unit length along span (kN/m)
V(x)  = shear in diaphragm at section x (kN)
M(x)  = moment in diaphragm at section x (kN*m)
For uniform w, simple span L:  V_max = w*L/2 ;  M_max = w*L^2/8
```

- `L` = diaphragm span between vertical elements (m).
- Wind case: `w` derives from facade pressure times tributary height.
- Seismic case: `w` derives from floor mass distribution; total
  diaphragm force is the code diaphragm design force for that level.

### Unit shear / shear flow

```
v = V / d_eff
q = V * Q / I   (general shear flow; reduces to v for a thin web analogy)
```

- `v` = unit shear (kN/m) - the number compared with diaphragm capacity
  tables (steel deck, timber) or converted to stress for concrete.
- `d_eff` = effective diaphragm depth at the section (m), net of openings.
- `q` = shear flow (kN/m) along a joint/connection line.
- `Q` = first moment of area beyond the joint (m3); `I` = second moment
  of the diaphragm section in plan (m4).
- Connection spacing check: required capacity per metre >= q at that
  location; spacing s <= (capacity per fastener) / q.

### Concrete diaphragm shear stress benchmark

```
tau = V_u / (phi * b * d)   compared with code limit of order
      k * sqrt(f'c)  [MPa, with f'c in MPa; k and phi per adopted code]
```

- `tau` = average in-plane shear stress (MPa = N/mm2).
- `V_u` = factored diaphragm shear (N for consistency with mm).
- `b` = slab thickness (mm); `d` = diaphragm depth (mm).
- `f'c` = concrete cylinder strength (MPa); `phi` = strength reduction.
- Use the adopted code's exact limit and reinforcement requirements;
  the square-root form is the standard shape, coefficients vary.

### Chord force

```
T = C = M / z ,   z approx 0.9 * d  (lever arm between chords, m)
```

- `T`, `C` = chord tension/compression (kN) at the section.
- `M` = diaphragm moment at that section (kN*m).
- `d` = diaphragm depth (m); `z` = internal lever arm (m).
- Check chord steel/reinforcement area: A_s >= T / (phi * f_y) in
  consistent units, plus continuity/splice capacity >= T.

### Collector force accumulation

```
N_coll(x) = integral of v dx along collector from free end to wall
Simplified uniform case:  N_max = v_avg * L_coll
```

- `N_coll` = axial force in collector (kN), maximum at the wall face.
- `v` = unit shear feeding the collector (kN/m) along its length.
- `L_coll` = collector length from diaphragm edge/opening to wall (m).
- Design collector and its wall connection for N_max (with code
  overstrength/amplification where required for seismic collectors).

### Rigid diaphragm torsion distribution

```
e = distance between centre of mass (or load) and centre of rigidity (m)
M_t = V_storey * (e + e_accidental)
F_i = V * k_i / sum(k)  +/-  M_t * k_i * r_i / sum(k_j * r_j^2)
```

- `M_t` = torsional moment at the level (kN*m).
- `V_storey` = total storey shear (kN); `e_accidental` per code
  (commonly 5% of plan dimension perpendicular to load).
- `F_i` = shear assigned to vertical element i (kN).
- `k_i` = lateral stiffness of element i (kN/m); `r_i` = distance from
  centre of rigidity to element i (m).
- Check both signs of accidental eccentricity; edge elements govern.

### Diaphragm deflection components

```
Delta_total = Delta_shear + Delta_chord + Delta_slip
Delta_shear approx (v_avg * L) / (G' * d)   [form depends on construction]
```

- `Delta` terms in mm; `G'` = effective shear stiffness of diaphragm
  construction (kN/m per unit shear strain, from tables/tests for deck
  and timber; cracked-section estimate for concrete).
- Chord (flange) deflection follows beam theory with chord areas as
  flanges: I_plan approx A_chord * d^2 / 2 for equal chords.
- Slip: fastener/connection deformation accumulated along the span;
  significant for nailed/screwed timber and deck side-laps.
- Compare Delta_total with supporting-element drift for classification,
  and with any code diaphragm deflection limit.

### Span-to-depth sanity

- Diaphragm span/depth beyond roughly 3:1 (timber/steel deck) or 4:1
  (concrete) deserves explicit deflection and capacity scrutiny;
  adopted codes set enforceable limits by construction type.
- Deep, short diaphragms (span/depth < ~1) behave as deep beams:
  strut-and-tie or strut checks at supports/openings replace beam theory.

### Seismic diaphragm force reminder

- Diaphragm design force is commonly *larger* than the storey shear
  from the equivalent lateral force procedure, with code minimum and
  maximum bounds tied to floor weight and spectral values. Always
  compute the code diaphragm force; never reuse storey shear blindly.
- Collectors and their connections may require overstrength-level
  design in seismic systems; confirm in the adopted code.

## Common failure modes

- **Rigid assumption, flexible reality:** long-span deck/timber floor
  modelled rigid; end walls under-loaded in model, over-loaded in life
  (or the reverse), torsion misdistributed.
- **Missing collectors:** wall shorter than diaphragm depth with no drag
  strut; shear flow has no path into the wall, slab tears at wall ends.
- **Chord interrupted by opening:** stair/shaft cuts the edge chord;
  no trimmer detour, corner cracking and loss of moment capacity.
- **Average-shear fastening:** uniform screw/dowel spacing sized on
  average unit shear; peak shear at supports unzips the connection.
- **Re-entrant corner tearing:** L/T-shaped plans concentrate shear and
  chord force at the notch; no diagonal reinforcement or collector.
- **Transfer level under-designed:** discontinued wall force dumped
  into a normal floor slab without amplification or collector design.
- **Diaphragm-to-wall connection shortfall:** dowels/anchors sized for
  gravity bearing, not horizontal shear flow along the wall.
- **Side-lap / joint weakness:** deck side-laps or precast joints are
  the shear bottleneck, weaker than the field fastening checked.
- **Collector as beam ignored:** collector carries gravity bending plus
  axial drag; combined check omitted, splice at peak moment+axial.
- **Construction joint severing path:** pour strip or joint across the
  diaphragm with smooth interface and no shear-friction reinforcement.
- **Torsion ignored:** eccentric core, accidental eccentricity omitted;
  perimeter frames/walls overloaded.
- **Deflection incompatibility:** diaphragm deflects enough to damage
  partitions/cladding or overload stiff elements it was assumed to
  relieve.

## Verification checklist

- [ ] Each level/direction drawn with supports, loads, chords, collectors
- [ ] Flexible/rigid/semi-rigid classification stated with deflection basis
- [ ] Load distribution method matches classification; torsion included
- [ ] Diaphragm V and M diagrams computed, incl. cantilever ends
- [ ] Unit shear checked at supports, openings, and net sections
- [ ] Chord forces traced continuously around corners and openings
- [ ] Collectors designed for accumulated force + wall connection
- [ ] Openings checked: net depth, trimmers, corner diagonals
- [ ] Transfer levels identified and code amplification applied
- [ ] Fastener/dowel spacing from local shear flow, edge distances OK
- [ ] Diaphragm deflection computed; classification re-confirmed
- [ ] Chords/collectors checked under axial + gravity bending
- [ ] Seismic diaphragm force (not just storey shear) used where required
- [ ] Detailing delivers assumed path: splices, anchorage, joints, dowels

## Output format

Produce, per level and direction (summarise identical levels):

1. **Diaphragm plan sketch reference:** dimensions, openings, vertical
   elements, chord and collector lines.
2. **Classification statement:** flexible/rigid/semi-rigid with the
   deflection comparison numbers behind it.
3. **Load distribution table:** total storey/diaphragm force, share per
   vertical element, torsional increment, governing eccentricity sign.
4. **Shear/moment results:** V_max, M_max, peak unit shear locations,
   capacity and utilisation at each critical section.
5. **Chord & collector schedule:** force, required area/section,
   splice and anchorage provision, combined-action utilisation.
6. **Connection schedule:** shear flow, fastener/dowel type and spacing
   by zone (support zones vs field), capacity utilisation.
7. **Deflection result:** components and total vs classification basis
   and any code limit.
8. **Findings:** missing/weak path items first, with the specific
   detail or calculation needed to close each; clear statement whether
   the lateral path is complete and adequate at every level.
