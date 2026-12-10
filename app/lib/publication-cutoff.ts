/** Date-only publication metadata; never substitute filing, priority, index, or grant dates. */
export type PublicationWindow = { from: string; through: string; display: string };
export function exactDate(value: string): string | null {
  if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const d = new Date(value + "T00:00:00Z");
  return Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === value ? value : null;
}
export function nextDate(value: string): string | null {
  const iso = exactDate(value);
  if (!iso || iso === "9999-12-31") return null;
  return new Date(new Date(iso + "T00:00:00Z").valueOf() + 86400000).toISOString().slice(0, 10);
}
export function publicationWindow(value: unknown, allowCompact = false): PublicationWindow | null {
  if (typeof value !== "string") return null;
  let input = value.trim().replace(/^(\d{4}-\d{2}-\d{2})T\d\d:.*$/, "$1");
  if (allowCompact && /^\d{8}$/.test(input)) input = input.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
  const full = exactDate(input);
  if (full) return { from: full, through: full, display: full };
  const m = /^(?!0000)(\d{4})(?:-(0[1-9]|1[0-2]))?$/.exec(input);
  if (!m) return null;
  const [, y, month] = m;
  if (!month) return { from: y + "-01-01", through: y + "-12-31", display: y };
  const days = new Date(y + "-" + month + "-01T00:00:00Z");
  days.setUTCMonth(days.getUTCMonth() + 1, 0);
  return { from: input + "-01", through: days.toISOString().slice(0, 10), display: input };
}
export function crossrefParts(values: unknown): string | null {
  if (!Array.isArray(values) || values.length < 1 || values.length > 3 ||
      values.some((value) => !Number.isInteger(value) || value <= 0)) return null;
  return publicationWindow(values.map((v, i) => String(v).padStart(i === 0 ? 4 : 2, "0")).join("-"))?.display ?? null;
}
export function pubmedDate(value: string): string | null {
  const normalized = publicationWindow(value);
  if (normalized) return normalized.display;
  const m = /^(\d{4}) ([A-Z][a-z]{2})(?: (\d{1,2}))?$/.exec(value);
  const index = m ? "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ").indexOf(m[2]) : -1;
  if (!m || index < 0) return /^\d{4}\b/.exec(value)?.[0] ?? null;
  return publicationWindow(m[1] + "-" + String(index + 1).padStart(2, "0") +
    (m[3] ? "-" + m[3].padStart(2, "0") : ""))?.display ?? null;
}
export type DateDecision = "in_scope" | "after" | "date_unverified";
export function classifyPublication(value: unknown, cutoff: string, allowCompact = false): DateDecision {
  const date = publicationWindow(value, allowCompact);
  if (!date || !exactDate(cutoff)) return "date_unverified";
  if (date.through <= cutoff) return "in_scope";
  if (date.from > cutoff) return "after";
  return "date_unverified";
}
