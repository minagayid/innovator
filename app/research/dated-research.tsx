"use client";

import { FormEvent, useState } from "react";
import type { PaperItem, PatentItem, SourceStatus } from "../lib/unified-search";
import { publicationWindow } from "../lib/publication-cutoff";
import styles from "./page.module.css";

type Row = Pick<PaperItem, "id" | "title" | "url" | "source"> & { publicationDate?: string | null };
type Result = {
  query: string;
  publicationCutoff: string;
  results: Row[];
  dateReview?: { papers: PaperItem[]; patents: PatentItem[] };
  sourceStatus: SourceStatus[];
};

export default function DatedResearch() {
  const [topic, setTopic] = useState("");
  const [cutoff, setCutoff] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !topic.trim() || !cutoff) return;
    const params = new URLSearchParams({ q: topic.trim(), publishedThrough: cutoff });
    setBusy(true); setError(""); setResult(null);
    try {
      const response = await fetch(`/api/research?${params}`);
      const data: Result & { error?: string } = await response.json();
      if (!response.ok) throw new Error(data.error || "Search failed.");
      setResult(data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Search failed.");
    } finally {
      setBusy(false);
    }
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
    </form>
    <p id="dated-boundary" className={styles.notice}>This is a bounded search of available indexes, not a complete prior-art search or a novelty determination. Verify source dates and any same-day or prior-filed/later-published records separately.</p>
    {busy && <p role="status">Searching public indexes with a publication cutoff…</p>}
    {error && <p className={styles.error} role="alert">{error}</p>}
    {result && <div aria-live="polite">
      <h3>{result.results.length} in-scope records for “{result.query}” through {result.publicationCutoff}</h3>
      {result.results.length > 0 ? list(result.results, true) : <p>No dated match returned by the available indexes. This does not establish novelty.</p>}
      {unverified.length > 0 && <details>
        <summary>Date unclear — review separately ({unverified.length})</summary>
        {list(unverified, false)}
      </details>}
      <details className={styles.sourceStatus}>
        <summary>Index status and coverage</summary>
        <ul>{result.sourceStatus.map((source, i) => <li key={`${source.source}:${i}`}>
          {source.source}: {source.ok ? `${source.count} in-scope before cross-source ranking` :
            source.error?.startsWith("not_configured") ? "Not configured" : "Unavailable"}
          {source.ok && source.error?.startsWith("served from") ? " (cached)" : ""}
          {source.source === "arXiv" || source.source === "CORE" ? " · date screened within fetched records only" : ""}
        </li>)}</ul>
      </details>
    </div>}
  </section>;
}
