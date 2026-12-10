"use client";

import { FormEvent, useState } from "react";
import type { PaperItem, PatentItem, SourceStatus } from "../lib/unified-search";
import { publicationWindow } from "../lib/publication-cutoff";
import { PATENT_INDEXES, type PatentCoverage } from "../lib/patent-coverage";
import styles from "./page.module.css";

type Row = Pick<PaperItem, "id" | "title" | "url" | "source"> & { publicationDate?: string | null; kind?: "paper" | "patent" };
type Result = {
  query: string;
  publicationCutoff: string;
  results: Row[];
  patentCoverage: PatentCoverage;
  dateReview?: { papers: PaperItem[]; patents: PatentItem[] };
  sourceStatus: (SourceStatus & { query?: string })[];
};

export default function DatedResearch() {
  const [topic, setTopic] = useState("");
  const [cutoff, setCutoff] = useState("");
  const [englishPatentTopic, setEnglishPatentTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !topic.trim() || !cutoff) return;
    const params = new URLSearchParams({ q: topic.trim(), publishedThrough: cutoff });
    if (englishPatentTopic.trim()) params.set("englishPatentTopic", englishPatentTopic.trim());
    setBusy(true); setError(""); setResult(null);
    try {
      const response = await fetch(`/api/research?${params}`);
      const data: Result & { error?: string } = await response.json();
      if (!response.ok) {
        if (response.status === 503 && Array.isArray(data.sourceStatus)) setResult(data);
        throw new Error(data.error || "Search failed.");
      }
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Search failed.");
    } finally {
      setBusy(false);
    }
  }

  const papers = result?.results.filter((row) => row.kind !== "patent") ?? [];
  const patents = result?.results.filter((row) => row.kind === "patent") ?? [];
  const patentIndexes = result?.sourceStatus.filter((source) => PATENT_INDEXES.some((name) => name === source.source)) ?? [];
  function statusText(source: SourceStatus) {
    if (source.partial) return "Partial";
    if (source.ok) return source.count ? `${source.count} dated records` : "No matches in this date range from this source";
    if (source.error?.startsWith("english_topic_required")) return "English topic needed";
    if (source.error?.startsWith("not_configured")) return "Not configured";
    return "Unavailable";
  }
  const unverified: Row[] = result?.dateReview ? [
    ...result.dateReview.papers.map((row) => ({ ...row, publicationDate: row.publicationDate ?? (row.year ? String(row.year) : null) })),
    ...result.dateReview.patents.map((row) => ({ ...row, publicationDate: publicationWindow(row.dates.publication, true)?.display })),
  ] : [];

  function list(rows: Row[], accepted: boolean) {
    return <ul className={styles.datedList}>{rows.map((row) => {
      const date = publicationWindow(row.publicationDate);
      return <li key={`${row.source}:${row.id}`}>
        <a href={row.url} target="_blank" rel="noopener noreferrer">{row.title}</a>
        <span>{row.source} · {date?.display ?? "Date not stated"}{date && date.from !== date.through ? " (partial date)" : ""}
          {accepted && date?.display === result?.publicationCutoff ? " · On cutoff date" : ""}</span>
      </li>;
    })}</ul>;
  }

  return <section id="dated-search" className={styles.panel} aria-labelledby="dated-title">
    <div className={styles.panelHeader}><div>
      <p className={styles.kicker}>Prior-art research · calendar filter</p>
      <h2 id="dated-title">Search papers and patents by publication date</h2>
      <p>Search one topic at a time. Results include the selected day and earlier. For patents, the filter uses publication, not filing or priority.</p>
    </div></div>
    <form className={styles.datedForm} onSubmit={submit} aria-describedby="dated-boundary">
      <label>Topic<input className={styles.input} value={topic} required disabled={busy}
        onChange={(event) => setTopic(event.target.value)} maxLength={180} placeholder="e.g. passive rainwater filtration" /></label>
      <label>Published through (inclusive)<input className={styles.input} type="date" required disabled={busy}
        min="0001-01-01" max="9999-12-31" value={cutoff} onChange={(event) => setCutoff(event.target.value)} /></label>
      <button className={styles.primary} type="submit" disabled={busy}>{busy ? "Searching…" : "Search by date"}</button>
      <label className={styles.englishTopic}>English topic for EPO (optional)
        <input className={styles.input} value={englishPatentTopic} disabled={busy} maxLength={180}
          onChange={(event) => setEnglishPatentTopic(event.target.value)} placeholder="e.g. rainwater harvesting" />
      </label>
      {/[\p{Script=Arabic}]/u.test(topic) && <div className={styles.englishTopic}>
        <p>EPO searches English titles and abstracts. Enter your own English topic. For rainwater topics, try one of these editable examples:</p>
        {["rainwater collection", "rainwater harvesting"].map((example) => <button
          key={example} type="button" className={styles.secondary} disabled={busy}
          onClick={() => setEnglishPatentTopic(example)}>{example}</button>)}
      </div>}
    </form>
    <p><a className={styles.secondary} href="https://patentscope.wipo.int/search/en/search.jsf" target="_blank" rel="noopener noreferrer">Open WIPO PATENTSCOPE for manual search ↗</a></p>
    <p id="dated-boundary" className={styles.notice}>Use public keywords only, since topics are sent to external indexes. This is a bounded search, not a complete prior-art search or a novelty determination. Verify source dates and any same-day or prior-filed/later-published records separately.</p>
    {busy && <p role="status">Searching public indexes with a publication cutoff…</p>}
    {error && <p className={styles.error} role="alert">{error}</p>}
    {result && <div aria-live="polite">
      <h3>Results for “{result.query}” through {result.publicationCutoff}</h3>
      <h4>Papers ({papers.length})</h4>
      {papers.length > 0 ? list(papers, true) : <p>No dated papers returned by the available indexes.</p>}
      <h4>Patents ({patents.length})</h4>
      {result.patentCoverage === "unavailable" ? <p role="status"><strong>Patent search unavailable for this query.</strong> The paper count does not establish patent coverage.</p> :
        result.patentCoverage === "partial" ? <p role="status"><strong>Partial patent coverage.</strong> Some indexes did not return a complete response.</p> : null}
      <ul>{patentIndexes.map((source) => <li key={source.source}>
        {source.source}: {statusText(source)}{source.query ? ` · Query: “${source.query}”` : ""}
      </li>)}</ul>
      {patents.length > 0 ? list(patents, true) : result.patentCoverage !== "unavailable" && <p>No patents returned within the date range by the responding indexes.</p>}
      {unverified.length > 0 && <details>
        <summary>Date unclear — review separately ({unverified.length})</summary>
        {list(unverified, false)}
      </details>}
      <details className={styles.sourceStatus}>
        <summary>Index status and coverage</summary>
        <ul>{result.sourceStatus.map((source, i) => <li key={`${source.source}:${i}`}>
          {source.source}: {statusText(source)}
          {source.ok && source.error?.startsWith("served from") ? " (cached)" : ""}
          {source.source === "arXiv" || source.source === "CORE" ? " · date screened within fetched records only" : ""}
        </li>)}</ul>
      </details>
    </div>}
  </section>;
}
