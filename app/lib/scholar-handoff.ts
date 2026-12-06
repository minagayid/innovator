export type ScholarReference = {id: string; title: string; authors: string[]; year: number | null; venue: string; url: string; source: "OpenAlex" | "Crossref"; doi: string | null};
function str(x: unknown,n: number) {
  return typeof x === "string" ? x.replace(/[\u0000-\u001f]/g," ").trim().slice(0,n) : "";
}
export function parseScholarReferences(input: unknown): ScholarReference[] {
  const seen = new Set<string>();
  if (!Array.isArray(input)) return [];
  return input.slice(0,9).flatMap(a => {
    if (!a || typeof a !== "object" || Array.isArray(a)) return [];
    const r = a as Record<string, unknown>;
    if (r.source !== "OpenAlex" && r.source !== "Crossref") return [];
    const id = str(r.id,300), title = str(r.title,300), raw = str(r.url,500), doi = str(r.doi,200) || null;
    if (!id || !title) return [];
    let url: URL;
    try { url = new URL(raw); } catch { return []; }
    if (url.protocol !== "https:" || url.username || url.password) return [];
    const key = doi?.toLowerCase() || id;
    if (seen.has(key)) return [];
    seen.add(key);
    return [{id,title,url:url.href,doi,source:r.source,year:typeof r.year==="number"&&Number.isInteger(r.year)?r.year:null,
      venue:str(r.venue,160),authors:Array.isArray(r.authors)?r.authors.slice(0,5).map(x=>str(x,120)).filter(Boolean):[]}];
  });
}
