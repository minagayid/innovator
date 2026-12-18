---
name: proof-certificate-verification
description: Turn numerical conjectures into reproducible exact certificates and independently audit mathematical reductions.
---
# Proof and certificate verification

- Separate heuristic search from the proof. The proof must use only the frozen witness data.
- Prefer integer and rational arithmetic. Document each scaling factor and the strict inequality verified.
- For packed convolution, prove a radix larger than every coefficient, verify total mass, endpoints, array symmetry where required, and exact output lengths.
- For polynomial bounds between grid points, derive interpolation coefficients and prove the basis is nonnegative and sums to one.
- Bound quadrature, truncation, rounding, and tails explicitly. Floating point may report approximations, never determine certification.
- Implement a second checker independently, ideally in another language and with a distinct algorithm.
- Rerun all verifiers from an extracted archive. Compare hashes and machine-readable outputs.
- Referee every functional-analytic step, including integrability, support, compactness, limiting arguments, attainment, and normalization.
- Report what the certificate proves and what it does not prove.