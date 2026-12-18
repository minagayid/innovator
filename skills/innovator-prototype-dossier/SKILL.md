---
name: innovator-prototype-dossier
description: Prepare a quoteable first article from a named invention with a revision-controlled BOM, dimensioned geometry, inspection limits, assembly instructions, runnable checks and a release decision. Use after idea selection, before supplier handoff or when changing a critical interface.
---

# Prototype dossier

1. Read the design and prior corrections. Freeze revision, bench scope, production ambition, operator, permitted energy sources and a measurable function. Track every departure from the original objective as retained, deferred or removed. Identify protected information. Keep all actual invention data in a private work directory.
2. Work backwards from the acceptance test. Name the physical signal, reference, range, acceptable error, sample rate, fixture, calibration, positive and deliberately failing controls. Make a quick feasibility calculation with SI units and source links. Stop scale-up if the effect is comparable to drift or resolution. State which test would reverse the decision.
3. Write Spec.md in the target working language using references/contract.md. Use a consistent numbered description from field and problem through interfaces, operation, alternatives and industrial use. Write claims only on request. Preserve mechanism and dimensions across views. Verify supplier drawings including inactive envelope, service clearance and routing before freezing mating parts. Mark substitutions conditional.
4. Generate actual CAD or full-size vector profiles and a readable dimensioned drawing. Compute material and fit at minimum and maximum conditions including coatings, fastener access and assembly order. Reopen geometry using an independent reader and report units, bounds, topology and clearances. Keep illustrative renders separate. Never send geometry to a machine.
5. Generate BOM.csv. Capture stock sizes, process, quantity per assembly, make or buy, supplier qualification, receiving inspection, rework and reject limits. Separate tools and recurring items. Record quote date, currency, scrap, setup, labour and inspection. Leave missing prices empty. Attach calibration and trace templates.
6. Supply controlled assembly steps and first-article tests. Run calculations with nominal, limit, blocked, reversed and missing data. Use innovator-engineering-debate for independent challenge. Close issues by changing the actual file and rerunning affected tests.
7. Run python3 scripts/check.py PATH from this skill directory. Save its JSON output outside PATH. Compare its digest list after every revision. A structural pass only permits review. Keep separate decisions for quotation, coupon cutting, full assembly, powered test, claim evidence and production. Report which materials may be ordered, which interfaces remain held and why. Require physical evidence and responsible sign-off for production.

