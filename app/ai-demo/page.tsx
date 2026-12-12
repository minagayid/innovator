"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import styles from "../page.module.css";

const GATEWAY = "https://project-ai-gateway.minagayid.workers.dev/v1/chat/completions";

export default function InnovatorAiDemoPage() {
  const [input, setInput] = useState("Design a low-cost passive way to keep a small medicine cooler within a safe temperature range during a 6-hour power outage. Assume no battery and a hot climate.");
  const [groqConsent, setGroqConsent] = useState(false);
  const [consent, setConsent] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOutput("");
    if (!consent) { setError("Choose the consent box before sending the brief."); return; }
    if (!input.trim() || input.trim().length > 1200) { setError("Enter a problem between 1 and 1,200 characters."); return; }
    setLoading(true);
    setConsent(false);
    setGroqConsent(false);
    try {
      const response = await fetch(GATEWAY, {
        method: "POST", signal: AbortSignal.timeout(26000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project: "innovator", consent, groqConsent, input: input.trim() }),
      });
      const payload = await response.json() as {
        provider?: string; message?: string; error?: string; choices?: Array<{ message?: { content?: unknown } }>;
      };
      if (!response.ok) throw new Error(payload.message || payload.error || "The AI request failed.");
      const text = payload.choices?.[0]?.message?.content;
      if (typeof text !== "string" || !text.trim()) throw new Error("The model returned an empty response.");
      setOutput((payload.provider === "groq" ? "Groq" : "Cloudflare") + " · " + text);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not reach the AI gateway.");
    } finally { setLoading(false); }
  }

  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Innovator home"><span className={styles.brandMark}>IN</span><span>INNOVATOR<small>EVIDENCE-FIRST INVENTION STUDIO</small></span></Link>
        <nav className={styles.nav} aria-label="Primary"><Link className={styles.navLink} href="/">Studio</Link><Link className={styles.navLink} href="/research">Research lab</Link><Link className={`${styles.navLink} ${styles.navLinkActive}`} href="/ai-demo">AI API demo</Link></nav>
      </header>
      <section className={`${styles.main} ${styles.panel}`}>
        <div className={styles.panelHeader}>
          <div>
            <p className={styles.kicker}>Live Cloudflare Workers AI connection</p>
            <h2>Test an invention research prompt</h2>
            <p>This bounded demo returns one proposed mechanism, assumptions, a falsifiable first test, rejection criteria, and open questions. Every result is unverified research text.</p>
          </div>
          <span className={styles.step}>API</span>
        </div>
        <form className={styles.form} onSubmit={generate}>
          <div className={styles.field}>
            <label className={styles.fieldLabel} htmlFor="ai-problem">Problem to explore <span>{input.length}/1200</span></label>
            <textarea id="ai-problem" disabled={loading} value={input} onChange={(event) => { setInput(event.target.value); setOutput(""); setConsent(false); setGroqConsent(false); }} maxLength={1200} rows={6} />
          </div>
          <label className={styles.consentRow}><input type="checkbox" disabled={loading} checked={consent} onChange={(event) => { setConsent(event.target.checked); setGroqConsent(false); }} /> <span>I agree to send this text to Cloudflare Workers AI for this request. I will not include trade secrets, confidential invention details, or personal data.</span></label>
          <label className={styles.consentRow}><input type="checkbox" disabled={!consent || loading} checked={groqConsent} onChange={event => setGroqConsent(event.target.checked)} /> Optional: permit Groq to receive this brief once if Cloudflare inference fails and backup is enabled.</label>
          <button className={styles.primary} type="submit" disabled={!consent || loading || !input.trim()}>{loading ? "Generating…" : "Generate a research candidate"}</button>
        </form>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {output && <section className={`${styles.panel} ${styles.output}`} aria-live="polite"><h2>Model output · unverified proposal</h2><pre className={styles.rawResult}>{output}</pre></section>}
        <p className={styles.formFootnote}>Free demo limit: 8 requests per project per UTC day, 12 total per day, and 3 per IP per minute. Do not rely on this output as evidence of novelty, safety, feasibility, or patentability.</p>
      </section>
      <footer className={styles.footer}><span>Innovator · Evidence-first invention generation</span><strong>Keep the claim smaller than the evidence.</strong></footer>
    </main>
  );
}
