import type { Paper } from "./research-index.ts";

export const shortlistStorageKey = "innovator-research-shortlist-v1";
export const shortlistLimit = 20;
const providers = new Set(["OpenAlex", "Crossref", "DataCite"]);

export type EvidenceRecord = Pick<Paper, "id" | "title" | "authors" | "year" | "venue" | "url" | "doi" | "source" | "evidence">;

function isEvidenceRecord(value: unknown): value is EvidenceRecord {
  if (!value || typeof value !== "object") return false;
  const item = value as EvidenceRecord;
  if (![item.id, item.title, item.venue, item.url].every((field) => typeof field === "string" && field.length > 0 && field.length <= 500)) return false;
  if (!providers.has(item.source) || item.evidence !== "sourced") return false;
  if (item.doi !== null && (typeof item.doi !== "string" || item.doi.length > 500 || !/^10\.\d{4,9}\/[^\s<>"?#]+$/i.test(item.doi))) return false;
  if (item.year !== null && !Number.isInteger(item.year)) return false;
  if (!Array.isArray(item.authors) || item.authors.length > 5 ||
      !item.authors.every((author) => typeof author === "string" && author.length <= 120)) return false;
  try {
    const url = new URL(item.url);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function evidenceKey(item: EvidenceRecord): string {
  return item.doi ? `doi:${item.doi.toLowerCase()}` : `record:${item.source}:${item.id}`;
}

function evidenceMetadata({ id, title, authors, year, venue, url, doi, source, evidence }: EvidenceRecord): EvidenceRecord {
  return { id, title, authors, year, venue, url, doi, source, evidence };
}

export function addEvidence(items: EvidenceRecord[], item: EvidenceRecord): EvidenceRecord[] {
  if (items.length >= shortlistLimit || !isEvidenceRecord(item) || items.some((saved) => evidenceKey(saved) === evidenceKey(item))) return items;
  return [...items, evidenceMetadata(item)];
}

export function readShortlist(raw: string | null): EvidenceRecord[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.reduce<EvidenceRecord[]>(addEvidence, []);
  } catch { /* Invalid storage is treated as an empty shortlist. */ }
  return [];
}

export function exportEvidence(items: EvidenceRecord[], exportedAt = new Date().toISOString()): string {
  return JSON.stringify({
    schemaVersion: 1,
    exportedAt,
    evidenceBoundary: "Sourced index metadata for research navigation. Independent verification is required before making a claim.",
    records: items.map(evidenceMetadata),
  }, null, 2) + "\n";
}
