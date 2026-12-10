export type PatentCoverage = "unavailable" | "partial" | "searched";
export type CoverageStatus = { source: string; ok: boolean; partial?: boolean; count: number };
export const PATENT_INDEXES = ["Google Patents", "EPO OPS"] as const;

/** Coverage describes only configured automatic indexes; it never implies exhaustiveness. */
export function patentCoverage(statuses: CoverageStatus[]): PatentCoverage {
  const indexes = PATENT_INDEXES.map((name) => statuses.find((status) => status.source === name));
  if (!indexes.some((status) => status?.ok)) return "unavailable";
  return indexes.every((status) => status?.ok && !status.partial) ? "searched" : "partial";
}
