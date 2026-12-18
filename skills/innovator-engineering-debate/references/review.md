# Review record
CSV header
id,discipline,owner,reviewer,challenge,reply,evidence,disposition,blocked_operation,next_test

Use one unique row per objection. Discipline is DFM or MEASUREMENT. Use roles or identities, never contact details. Evidence is a traceable path, test output, drawing coordinate or calculation. For revised designs, state both previous and new parameters in the reply. Dispositions are OPEN, REVISED, WITHDRAWN or VERIFIED. Revised files still need independent checks. WITHDRAWN requires a reason. VERIFIED applies only to the named operation. For an operation with no remaining hold use NONE. The next test is the cheapest observation capable of reversing the disposition.

For a bilateral tolerance [L,H], a conservative proposed decision accepts only [x-U,x+U] contained in [L,H]. A disjoint interval rejects. Overlap across a limit holds for review. Use actual calibrated uncertainty U with scope and coverage stated. Never use a default zero. Avoid double-counting tolerances and measurement errors. Check correlation when differencing. Keep calculated, simulated and physical traces separate.

Methods
- https://ilac.org/latest_ilac_news/revised-ilac-g8-published/
- https://www.nist.gov/system/files/documents/2017/05/09/tn1297s.pdf
- https://science.nasa.gov/wp-content/uploads/2023/04/nasa_systems_engineering_handbook_0.pdf

