# Implementation contract
Store each design under its own access-controlled revision. A revision contains Spec.md, BOM.csv, CAD and a drawing. Paths are relative. BOM fields are id,part,qty,material,spec,make_buy,inspection. Use unique stable IDs, numeric positive quantities and explicit units for bulk stock. The drawing controls only after review. A mismatch with CAD blocks cutting.

Spec order
1. Field, prior failure, retained mechanism, exclusions, revision changes.
2. Numbered parts, datum scheme, coordinates, section and motion limits.
3. Procurement envelope, power interfaces, failure state and service path.
4. Assembly with gauges, in-process checks, sequence, stop and rework.
5. Governing equations, parameter provenance, extreme cases and raw outputs.
6. Test matrix with specimen, control, trigger, limits, uncertainty and evidence.
7. Alternatives, manufacturing risks, owner, release boundaries and open questions.

App events
- On geometry edit mark mating drawings, calculations, BOM, tests and signed decisions stale.
- On supplier change recheck envelope, ratings, interfaces, materials and qualification.
- On approval bind user, time and decision to a digest. A file change invalidates approval.
- Export separate customer and internal bundles. Omit secrets, confidential drafts and personal data from public examples.
- Before release repeat review with the actual supplier and physical first article. Preserve failures.

