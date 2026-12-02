"use client";

import Link from "next/link";
import { CSSProperties, FormEvent, useEffect, useState } from "react";
import styles from "./page.module.css";

import { addEvidence, evidenceKey, exportEvidence, readShortlist, shortlistLimit, shortlistStorageKey, type EvidenceRecord } from "../lib/evidence-shortlist";
import type { Paper } from "../lib/research-index";

type ScholarResponse = { paper?: Paper; related?: Paper[]; error?: string };

export default function ResearchLab() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paper, setPaper] = useState<Paper | null>(null);
  const [related, setRelated] = useState<Paper[]>([]);
  const [seeded, setSeeded] = useState(false);

  const [shortlist, setShortlist] = useState<EvidenceRecord[]>([]);
  const [savedToSession, setSavedToSession] = useState(true);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(shortlistStorageKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Session data is available only after hydration.
      setShortlist(readShortlist(stored));
    } catch {
      setSavedToSession(false);
    }
  }, []);

  function updateShortlist(next: EvidenceRecord[]) {
    setShortlist(next);
    try {
      sessionStorage.setItem(shortlistStorageKey, JSON.stringify(next));
    } catch {
      setSavedToSession(false);
    }
  }

  function shortlistButton(item: Paper) {
    const key = evidenceKey(item);
    const saved = shortlist.some((entry) => evidenceKey(entry) === key);
    return (
      <button
        className={styles.secondary}
        type="button"
        aria-pressed={saved}
        aria-label={`Shortlist ${item.title}`}
        disabled={!saved && shortlist.length >= shortlistLimit}
        onClick={() => updateShortlist(saved ? shortlist.filter((entry) => evidenceKey(entry) !== key) : addEvidence(shortlist, item))}
      >{saved ? "Shortlisted" : "Shortlist evidence"}</button>
    );
  }

  function downloadShortlist() {
    const url = URL.createObjectURL(new Blob([exportEvidence(shortlist)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "innovator-evidence.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    if (value.length < 3) {
      setError("Give me a DOI, a paper URL, or at least a few words of the title.");
      return;
    }
    setError("");
    setBusy(true);
    setSeeded(false);
    try {
      const response = await fetch(`/api/scholar?paper=${encodeURIComponent(value)}`);
      const payload: ScholarResponse = await response.json();
      if (response.status >= 500) {
        const { lookupPublicIndexes } = await import("../lib/public-research-client");
        const recovered = await lookupPublicIndexes(value);
        if (recovered.paper) {
          setPaper(recovered.paper);
          setRelated(recovered.related);
          return;
        }
      }
      if (!response.ok || !payload.paper) throw new Error(payload.error || "No record matched that paper.");
      setPaper(payload.paper);
      setRelated(payload.related ?? []);
    } catch (cause) {
      setPaper(null);
      setRelated([]);
      setError(cause instanceof Error ? cause.message : "The lookup failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function seedStudio() {
    if (!paper) return;
    try {
      sessionStorage.setItem("innovator-paper-seed-v1", JSON.stringify({
        title: paper.title,
        url: paper.url,
        venue: paper.venue,
        year: paper.year,
        abstract: paper.abstract,
        similar: related.map((item) => `${item.title}${item.year ? ` (${item.year})` : ""}`),
      }));
      setSeeded(true);
      window.setTimeout(() => window.location.assign("/"), 650);
    } catch {
      window.location.assign("/");
    }
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Innovator home">
          <span className={styles.brandMark}>IN</span>
          <span>INNOVATOR<small>RESEARCH LAB</small></span>
        </Link>
        <nav className={styles.nav} aria-label="Primary">
          <Link className={styles.navLink} href="/">Studio</Link>
          <Link className={`${styles.navLink} ${styles.navLinkActive}`} href="/research">Research lab</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <section className={`${styles.hero} reveal`}>
          <p className={styles.eyebrow}>Paper to invention</p>
          <h1>Start from a paper, <em>not a blank page.</em></h1>
          <p className={styles.heroCopy}>
            Drop in a DOI, a link, or a title. The lab finds the indexed record and the closest related work,
            then hands everything to the studio as the evidence base for a new invention candidate.
          </p>
        </section>

        <form className={`${styles.search} reveal`} style={{ "--d": "80ms" } as CSSProperties} onSubmit={search}>
          <input
            className={styles.input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="DOI, paper URL, or title — e.g. 10.1126/scirobotics.adt5254"
            maxLength={300}
            aria-label="Paper DOI, URL, or title"
          />
          <button className={styles.primary} type="submit" disabled={busy}>{busy ? "Searching…" : "Find similar research"}</button>
        </form>

        {error && <p className={styles.error} role="alert">{error}</p>}
        {busy && <p className={styles.notice} role="status">Checking research indexes…</p>}

        {paper && (
          <section className={`${styles.panel} reveal`} aria-live="polite">
            <div className={styles.panelHeader}>
              <div>
                <p className={styles.kicker}>Seed paper · {paper.source} · sourced record</p>
                <h2>{paper.title}</h2>
                <p>{paper.authors.join(", ") || "authors unlisted"} · {paper.venue}{paper.year ? ` · ${paper.year}` : ""}{paper.citedBy !== null ? ` · ${paper.citedBy} citations` : ""}</p>
              </div>
            </div>
            {paper.abstract && <p className={styles.abstract}>{paper.abstract}{paper.abstract.length >= 1400 ? "…" : ""}</p>}
            <div className={styles.actions}>
              <button className={styles.primary} type="button" onClick={seedStudio}>{seeded ? "Opening the studio…" : "Build invention ideas from this paper"}</button>
              <a className={styles.secondary} href={paper.url} target="_blank" rel="noopener noreferrer">Open source ↗</a>
              {shortlistButton(paper)}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className={styles.relatedWrap} aria-label="Similar research">
            <h2 className={styles.relatedTitle}>Closest related work <span>{related.length} records</span></h2>
            <div className={styles.grid}>
              {related.map((item, index) => (
                <article className={`${styles.card} reveal`} style={{ "--d": `${index * 60}ms` } as CSSProperties} key={item.id}>
                  <div className={styles.cardMeta}><b>{item.source}</b><span>{item.year || "year unlisted"}</span>{item.citedBy !== null && <span>· {item.citedBy} citations</span>}</div>
                  <h3>{item.title}</h3>
                  <p>{item.venue} · {item.authors.slice(0, 3).join(", ") || "authors unlisted"}</p>
                  <div className={styles.actions}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer">Open source ↗</a>
                    {shortlistButton(item)}
                  </div>
                </article>
              ))}
            </div>
            <p className={styles.boundary}>Sourced index records for navigation — not peer review, truth, novelty, or patentability determinations.</p>
          </section>
        )}

        {!paper && !busy && !error && (
          <section className={`${styles.hints} reveal`} style={{ "--d": "140ms" } as CSSProperties}>
            <article><strong>1 · Supply the paper</strong><p>Paste a DOI or link for an exact match, or a title for a best-effort match.</p></article>
            <article><strong>2 · Review the neighborhood</strong><p>The lab looks up related records in public research indexes.</p></article>
            <article><strong>3 · Seed the studio</strong><p>One click sends the paper and its neighborhood into your invention brief.</p></article>
          </section>
        )}
        {shortlist.length > 0 && (
          <section className={styles.panel} aria-labelledby="evidence-shortlist">
            <div className={`${styles.panelHeader} ${styles.shortlistHeader}`}>
              <div>
                <h2 id="evidence-shortlist">Evidence shortlist</h2>
                <p role="status">{shortlist.length} of {shortlistLimit} records · {savedToSession ? "Saved in this tab for the session" : "Saved on this page until you leave"}</p>
              </div>
              <button className={styles.secondary} type="button" onClick={downloadShortlist}>Export evidence JSON</button>
            </div>
            <ul className={styles.shortlist}>
              {shortlist.map((item) => (
                <li key={evidenceKey(item)}>
                  <div>
                    <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                    <p>{item.source}{item.year ? ` · ${item.year}` : ""}{item.doi ? ` · DOI ${item.doi}` : ""}</p>
                  </div>
                  <button className={styles.secondary} type="button" aria-label={`Remove ${item.title} from shortlist`}
                    onClick={() => updateShortlist(shortlist.filter((entry) => evidenceKey(entry) !== evidenceKey(item)))}
                  >Remove</button>
                </li>
              ))}
            </ul>
          </section>
        )}

        <details className={styles.panel}>
          <summary>Literature ranking benchmarks</summary>
          <p className={styles.boundary}>
            SciFact · 300 held-out queries. The trained hybrid improved on the frozen encoder.
          </p>
          <dl className={styles.benchmark}>
            <div><dt>nDCG@10</dt><dd>0.6967 → 0.7155</dd></div>
            <div><dt>Recall@10</dt><dd>0.8157 → 0.8396</dd></div>
          </dl>
          <a className={styles.secondary}
            href="https://www.kaggle.com/code/minagayid/innovator-scifact-literature-ranking-gpu/output?scriptVersionId=377264106"
            target="_blank" rel="noopener noreferrer">SciFact output on Kaggle ↗</a>
          <p className={styles.boundary}>
            SciDocs · 512 independent queries. The same weights improved citation retrieval without further training.
          </p>
          <dl className={styles.benchmark}>
            <div><dt>nDCG@10</dt><dd>0.1995 → 0.2098</dd></div>
            <div><dt>Recall@10</dt><dd>0.2124 → 0.2236</dd></div>
          </dl>
          <a className={styles.secondary}
            href="https://www.kaggle.com/code/minagayid/innovator-scidocs-transfer-check-gpu/output?scriptVersionId=377276716"
            target="_blank" rel="noopener noreferrer">SciDocs output on Kaggle ↗</a>
          <p className={styles.boundary}>
            Public search uses index ordering while the candidate awaits evaluation on labeled product queries.
          </p>
        </details>
      </main>
    </div>
  );
}
