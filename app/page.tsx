"use client";

import Link from "next/link";
import { CSSProperties, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { LOCALES, buildCopy, designCopy, rainwaterCopy, isLocale, speechLangFor, stringsFor, type Locale } from "./lib/i18n";
import { AppSidebar, type ChatEntry } from "./components/AppSidebar";
import { Logo } from "./components/Logo";
import { parseStructuredDisclosure, type StructuredDisclosure } from "./api/disclosure/input";
import { buildInventionMediaPrompts } from "./media-prompts";
import { buildPatentscopeQuery, buildPatentscopeUrl } from "./patentscope";
import type { RoleName } from "./ai/roles";
import styles from "./page.module.css";
import { rainwaterDesigns, validDesign, type DesignSpec } from "./lib/design-spec";

type SessionUser = { id: string; email: string; displayName: string };
type Draft = { problem: string; targetUsers: string; existingApproaches: string; constraints: string; successCriteria: string; category: string; disclosure: StructuredDisclosure | null };
type ResearchItem = { id: string; title: string; authors: string[]; year: number | null; venue: string; url: string; source: string; evidence: string };
type RoleCandidate = { title: string; brief: string; mechanism: string; components: string[]; noveltyHypothesis: string; firstTest: string; openQuestions: string[] };
type CommitteeItem = { seat: string; finding: string; test: string };
type PlanItem = { stage: string; action: string; output: string };
type ManufacturingHandoff = { mode: string; boundary: string; requirements: Array<{ item: string; provenance: string; acceptance: string }>; componentRecords: Array<{ component: string; provenance: string; supplier: string; incomingInspection: string }>; gates: Array<{ gate: string; holdPoint: string; reversalCriteria: string }>; exclusions: string[]; unresolved: string[] };
type RoleResponse = { role?: RoleName; mode?: string; provenance?: { provider?: string | null; model?: string | null; evidence?: string }; candidate?: RoleCandidate; committee?: CommitteeItem[]; plan?: PlanItem[]; result?: unknown };
type StageId = "frame" | "bridge" | "challenge" | "test";
import { parseScholarReferences } from "./lib/scholar-handoff";

type FrontDoorPaper = { id: string; title: string; authors: string[]; year: number | null; venue: string; url: string; source: string; doi?: string | null; abstract?: string };
type FrontDoorPatent = { id: string; publication_number: string; title: string; abstract: string; inventors: string[]; assignee: string | null; url: string; linkouts: { googlePatents: string; patentscope: string; espacenet: string }; source: string };

// Browser-native Web Speech API (free, client-side, no audio upload).
// Minimal structural types — the API is not in this project's TS lib.
type SpeechRecognitionResultLike = { readonly isFinal: boolean; readonly 0: { readonly transcript: string } };
type SpeechRecognitionEventLike = { readonly resultIndex: number; readonly results: ArrayLike<SpeechRecognitionResultLike> };
type SpeechRecognitionLike = {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onend: (() => void) | null; onerror: (() => void) | null;
  start: () => void; stop: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

const STAGES: Array<{ id: StageId; number: string; title: string; hint: string }> = [
  { id: "frame", number: "01", title: "Frame", hint: "One box, your words" },
  { id: "bridge", number: "02", title: "Bridge", hint: "Research and transfer" },
  { id: "challenge", number: "03", title: "Challenge", hint: "Assumptions and failure modes" },
  { id: "test", number: "04", title: "Test", hint: "Measure and stop condition" },
];

const EMPTY_DRAFT: Draft = { problem: "", targetUsers: "", existingApproaches: "", constraints: "", successCriteria: "", category: "Climate and energy", disclosure: null };
const CLOUDFLARE_GATEWAY_URL = "https://project-ai-gateway.minagayid.workers.dev/v1/chat/completions";
const MAX_FREE_AI_INPUT = 1200;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isStructuredDisclosure(value: unknown): value is StructuredDisclosure {
  if (!isRecord(value) || !isRecord(value.provenance)) return false;
  return typeof value.title === "string" && typeof value.abstract === "string"
    && typeof value.problem === "string" && typeof value.solution === "string"
    && typeof value.technicalField === "string" && typeof value.noveltyHypothesis === "string"
    && typeof value.publicSummary === "string"
    && Array.isArray(value.components) && value.components.every((item) => typeof item === "string")
    && Array.isArray(value.keywords) && value.keywords.every((item) => typeof item === "string")
    && Array.isArray(value.missingQuestions) && value.missingQuestions.every((item) => typeof item === "string")
    && (value.mode === "live" || value.mode === "gemini-live" || value.mode === "huggingface-live" || value.mode === "freellmapi-live" || value.mode === "kilo-free-live" || value.mode === "demo-fallback" || value.mode === "cloudflare-free-live")
    && (value.provenance.kind === "model-assisted-draft" || value.provenance.kind === "deterministic-fallback")
    && (value.provenance.provider === "OpenAI" || value.provenance.provider === "Gemini" || value.provenance.provider === "Hugging Face" || value.provenance.provider === "FreeLLMAPI" || value.provenance.provider === "Kilo Gateway" || value.provenance.provider === "Cloudflare Workers AI" || value.provenance.provider === null)
    && (value.provenance.routerSelector === undefined || typeof value.provenance.routerSelector === "string")
    && (value.provenance.requestedModel === undefined || typeof value.provenance.requestedModel === "string")
    && (typeof value.provenance.model === "string" || value.provenance.model === null);
}

function buildBrief(draft: Draft): string {
  return [
    "PROBLEM TO SOLVE:\n" + draft.problem.trim(),
    "TARGET USERS AND CONTEXT:\n" + (draft.targetUsers.trim() || "Not specified; identify assumptions as open questions."),
    "EXISTING APPROACHES OR ATTEMPTS:\n" + (draft.existingApproaches.trim() || "Not supplied; do not invent prior-art facts."),
    "CONSTRAINTS AND EXCLUSIONS:\n" + (draft.constraints.trim() || "Not specified; surface important constraints as questions."),
    "MEASURABLE SUCCESS CRITERIA:\n" + (draft.successCriteria.trim() || "Not specified; propose testable criteria and label them as proposed."),
    "TASK: Generate one fresh invention candidate tailored to the complete specification. Explain a plausible mechanism, key components, differentiating hypothesis, assumptions, risks, and the first falsifiable test. Do not claim novelty, feasibility, safety, performance, patentability, or prior-art results without evidence. Label unknowns and proposed targets explicitly.",
  ].join("\n\n");
}

function scrollToStage(id: StageId) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

function roleLabel(role: RoleName) {
  return role === "review" ? "Research + peer-review committee" : role === "orchestration" ? "Orchestrator" : "Invention designer";
}

function RoleOutput({ response }: { response: RoleResponse }) {
  if (response.candidate) {
    return <div className={styles.outputSection}>
      <h4>Candidate mechanism</h4>
      <p><strong>{response.candidate.mechanism}</strong></p>
      <p>{response.candidate.firstTest}</p>
      {response.candidate.openQuestions.length > 0 && <ul>{response.candidate.openQuestions.map((item, index) => <li key={index}>{item}</li>)}</ul>}
    </div>;
  }
  if (response.committee) {
    return <div className={styles.committee}>{response.committee.map((item) => <article className={styles.committeeCard} key={item.seat}>
      <strong>{item.seat}</strong>
      <p>{item.finding}</p>
      <small>Suggested check: {item.test}</small>
    </article>)}</div>;
  }
  if (response.plan) {
    return <div className={styles.plan}>{response.plan.map((item) => <article className={styles.planCard} key={item.stage}>
      <strong>{item.stage}</strong>
      <div><p>{item.action}</p><small>Output: {item.output}</small></div>
    </article>)}</div>;
  }
  return <pre className={styles.rawResult}>{JSON.stringify(response.result ?? response, null, 2)}</pre>;
}

export default function Home() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [sessionReady, setSessionReady] = useState(false);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [draftReady, setDraftReady] = useState(false);
  const [activeStage, setActiveStage] = useState<StageId>("frame");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [authError, setAuthError] = useState("");
  const [researchQuery, setResearchQuery] = useState("");
  const [researchResults, setResearchResults] = useState<ResearchItem[]>([]);
  const [researchLoading, setResearchLoading] = useState(false);
  const [researchError, setResearchError] = useState("");
  const [roleResults, setRoleResults] = useState<Partial<Record<RoleName, RoleResponse>>>({});
  const [roleLoading, setRoleLoading] = useState<RoleName | null>(null);
  const [manufacturing, setManufacturing] = useState<ManufacturingHandoff | null>(null);
  const [manufacturingLoading, setManufacturingLoading] = useState(false);
  const [followUp, setFollowUp] = useState("");
  // Piece 2 — simple front door (ChatGPT-like): one small box, mic, 5 languages.
  const [locale, setLocale] = useState<Locale>("en");
  const [showStudio, setShowStudio] = useState(false);
  const [designs, setDesigns] = useState<DesignSpec[]>([]);
  const [openDesign, setOpenDesign] = useState<DesignSpec | null>(null);
  const [priorDesign, setPriorDesign] = useState<DesignSpec | null>(null);
  const [designEdit, setDesignEdit] = useState("");
  const [designError, setDesignError] = useState(false);
  const [exportPreview, setExportPreview] = useState(false);
  const inventionContent = useRef<HTMLDivElement>(null);
  const [frontDoorText, setFrontDoorText] = useState("");
  const [frontDoorListening, setFrontDoorListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [frontDoorVoiceNote, setFrontDoorVoiceNote] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sourceState, setSourceState] = useState<Record<"papers" | "patents", "loading" | "ready" | "error">>({ papers: "ready", patents: "ready" });
  const searchRequest = useRef<AbortController | null>(null);
  const frontDoorLoading = sourceState.papers === "loading" || sourceState.patents === "loading";
  const [frontDoorError, setFrontDoorError] = useState("");
  const [selectedSources, setSelectedSources] = useState<Array<FrontDoorPaper | FrontDoorPatent>>([]);
  const [studioSources, setStudioSources] = useState<Array<FrontDoorPaper | FrontDoorPatent>>([]);
  const [frontDoorPapers, setFrontDoorPapers] = useState<FrontDoorPaper[]>([]);
  const [frontDoorPatents, setFrontDoorPatents] = useState<FrontDoorPatent[]>([]);
  const [frontDoorTab, setFrontDoorTab] = useState<"papers" | "patents">("papers");
  const [frontDoorSearched, setFrontDoorSearched] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chats, setChats] = useState<ChatEntry[]>([]);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const voiceBaseRef = useRef("");
  const t = stringsFor(locale);
  const flow = designCopy[locale];

  const roleBrief = useMemo(() => {
    const sourceNote = researchResults.length > 0
      ? `\n\nSOURCED RESEARCH RECORDS TO CONSIDER (navigation only):\n${researchResults.map((item) => `- ${item.title} (${item.source}, ${item.year || "year unlisted"})`).join("\n")}`
      : "";
    const candidateNote = draft.disclosure ? `\n\nCURRENT CANDIDATE:\n${draft.disclosure.title}\n${draft.disclosure.solution}` : "";
    return buildBrief(draft) + candidateNote + sourceNote;
  }, [draft, researchResults]);

  useEffect(() => {
    fetch("/api/session")
      .then((response) => response.ok ? response.json() as Promise<{ user?: SessionUser | null }> : { user: null })
      .then((payload) => setUser(payload.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setSessionReady(true));

    try {
      const saved = sessionStorage.getItem("innovator-unsaved-draft-v1");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isRecord(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore user-entered work after OAuth navigation/hydration.
          setDraft({
            problem: typeof parsed.problem === "string" ? parsed.problem : "",
            targetUsers: typeof parsed.targetUsers === "string" ? parsed.targetUsers : "",
            existingApproaches: typeof parsed.existingApproaches === "string" ? parsed.existingApproaches : "",
            constraints: typeof parsed.constraints === "string" ? parsed.constraints : "",
            successCriteria: typeof parsed.successCriteria === "string" ? parsed.successCriteria : "",
            category: typeof parsed.category === "string" ? parsed.category : EMPTY_DRAFT.category,
            disclosure: isStructuredDisclosure(parsed.disclosure) ? parsed.disclosure : null,
          });
        }
      }
    } catch {
      // Browser storage is optional; the workspace remains usable without it.
    }
    try {
      const seedRaw = sessionStorage.getItem("innovator-paper-seed-v1");
      if (seedRaw) {
        sessionStorage.removeItem("innovator-paper-seed-v1");
        const seed: unknown = JSON.parse(seedRaw);
        if (isRecord(seed) && typeof seed.title === "string") {
          const verifiedReferences = parseScholarReferences(seed.references);
          setStudioSources(verifiedReferences);
          setShowStudio(true);
          const venue = typeof seed.venue === "string" && seed.venue ? ` (${seed.venue}${typeof seed.year === "number" ? `, ${seed.year}` : ""})` : "";
          const sourceLines = [
            `Seed paper: ${seed.title}${venue}`,
            typeof seed.url === "string" && seed.url ? `Source: ${seed.url}` : "",
            ...(Array.isArray(seed.similar) ? seed.similar.filter((item): item is string => typeof item === "string").slice(0, 6).map((item) => `Related: ${item}`) : []),
          ].filter(Boolean).join("\n");
          setDraft((current) => ({
            ...current,
            problem: current.problem.trim() || `Build on findings from: ${seed.title}${typeof seed.abstract === "string" && seed.abstract ? `\n\nPaper context: ${seed.abstract.slice(0, 700)}` : ""}`,
            existingApproaches: current.existingApproaches.trim() ? `${current.existingApproaches}\n\n${sourceLines}` : sourceLines,
          }));
          setMessage(`Studio seeded from "${seed.title.slice(0, 80)}". Research records are attached to your brief; claims still need verification.`);
        }
      }
    } catch {
      // Optional seed handoff from the research lab.
    }
    setDraftReady(true);

    const issue = new URLSearchParams(window.location.search).get("auth_error");
    if (issue === "google_email_not_allowed") setAuthError("This Google account is not on the configured access list.");
    else if (issue) setAuthError("Sign-in could not be completed. Check the OAuth configuration and try again.");
  }, []);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Voice support and saved language are browser-only facts read once after mount.
    setVoiceSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
    try {
      const saved = window.localStorage.getItem("innovator-locale-v1");
      if (isLocale(saved)) setLocale(saved);
    } catch {
      // Language preference is optional.
    }
    try {
      const savedChats = window.localStorage.getItem("innovator-chats-v1");
      if (savedChats) {
        const parsed: unknown = JSON.parse(savedChats);
        if (Array.isArray(parsed)) {
          setChats(parsed.filter((item): item is ChatEntry => isRecord(item) && typeof item.query === "string" && typeof item.at === "number").slice(0, 20));
        }
      }
    } catch {
      // Previous chats are optional.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("innovator-locale-v1", locale);
    } catch {
      // Language preference is optional.
    }
    document.documentElement.lang = locale;
    document.documentElement.dir = LOCALES.find((entry) => entry.code === locale)?.dir ?? "ltr";
  }, [locale]);

  // OAWC: boot the agentic assistant (public/site.js) client-only. A DOM
  // <script type="module"> tag keeps the bundler out of it entirely — the
  // vinext SSR build tried to resolve a dynamic import specifier and failed
  // (UNRESOLVED_IMPORT on the variable) — and SSR never touches the runtime.
  // The page keeps working if the assistant fails to load.
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/site.js";
    script.onerror = () => {
      console.error("Assistant failed to load");
    };
    document.body.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  useEffect(() => {
    if (!draftReady) return;
    try {
      sessionStorage.setItem("innovator-unsaved-draft-v1", JSON.stringify(draft));
    } catch {
      // Private browsing policies may disable session storage.
    }
  }, [draft, draftReady]);

  function setDraftField(key: Exclude<keyof Draft, "disclosure">, value: string) {
    setDraft((current) => ({ ...current, [key]: value, disclosure: null }));
    setError("");
    setMessage("");
  }

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runGeneration(draft);
  }

  function refineWithAnswers() {
    const answers = followUp.trim();
    if (!answers || loading) return;
    setFollowUp("");
    const merged = `${draft.problem.trim()}\n\nFollow-up answers from the creator:\n${answers}`.slice(0, 5000);
    void runGeneration({ ...draft, problem: merged });
  }

  async function runGeneration(nextDraft: Draft) {
    setError("");
    setMessage("");
    setDraft({ ...nextDraft, disclosure: null });
    if (!nextDraft.problem.trim()) {
      setError("Describe your idea first. Even one rough paragraph is enough.");
      return;
    }
    const notes = buildBrief(nextDraft);
    if (notes.length > 8000) {
      setError("Your full specification is too long. Shorten it and try again.");
      return;
    }
    const consent = window.confirm("Send your category, problem, follow-up answers, target users, existing approaches, constraints and success criteria to Cloudflare Workers AI through project-ai-gateway.minagayid.workers.dev for this draft?");
    if (!consent) {
      setMessage("Generation canceled. Your brief is still here.");
      return;
    }
    setLoading(true);
    try {
      const prefix = `Category: ${nextDraft.category || "unspecified"}\nNotes: `;
      const format = "\nReturn concise JSON only with title, abstract, problem, solution, technicalField, noveltyHypothesis, components, keywords, missingQuestions, and publicSummary. Do not claim novelty, safety, feasibility, performance, or patentability.";
      const truncationNote = "\n[Brief shortened to fit the free AI request limit.]";
      const noteBudget = Math.max(0, MAX_FREE_AI_INPUT - prefix.length - format.length);
      const truncated = notes.length > noteBudget;
      const availableNotes = Math.max(0, noteBudget - (truncated ? truncationNote.length : 0));
      const input = `${prefix}${notes.slice(0, availableNotes)}${truncated ? truncationNote : ""}${format}`;

      const response = await fetch(CLOUDFLARE_GATEWAY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project: "innovator", consent, input }),
        signal: AbortSignal.timeout(55_000),
      });
      const payload = await response.json() as {
        model?: unknown;
        error?: unknown;
        message?: unknown;
        choices?: Array<{ message?: { content?: unknown } }>;
      };
      if (!response.ok) {
        const providerMessage = typeof payload.error === "string"
          ? payload.error
          : isRecord(payload.error) && typeof payload.error.message === "string"
            ? payload.error.message
            : typeof payload.message === "string" ? payload.message : "The free AI request failed.";
        throw new Error(providerMessage);
      }
      const modelText = payload.choices?.[0]?.message?.content;
      if (typeof modelText !== "string" || !modelText.trim()) {
        throw new Error("Cloudflare Workers AI returned an empty response. Try again later.");
      }

      let normalizedText = modelText.trim();
      if (normalizedText.startsWith("```json")) normalizedText = normalizedText.slice(7);
      else if (normalizedText.startsWith("```")) normalizedText = normalizedText.slice(3);
      if (normalizedText.endsWith("```")) normalizedText = normalizedText.slice(0, -3);
      normalizedText = normalizedText.trim();
      const structured = parseStructuredDisclosure(normalizedText);
      const output = normalizedText.slice(0, 1000);
      const candidate: unknown = structured
        ? {
            ...structured,
            mode: "cloudflare-free-live",
            provenance: { kind: "model-assisted-draft", provider: "Cloudflare Workers AI", model: typeof payload.model === "string" ? payload.model : null },
          }
        : {
            title: "AI-assisted invention candidate",
            abstract: truncated
              ? `Cloudflare Workers AI returned an unverified draft from the first ${availableNotes} characters of the brief.`
              : "Cloudflare Workers AI returned an unverified candidate draft.",
            problem: notes.slice(0, 1000),
            solution: output,
            technicalField: nextDraft.category || "Unspecified",
            noveltyHypothesis: "Unassessed. This output does not establish novelty or patentability.",
            components: [],
            keywords: [],
            missingQuestions: [
              "Which assumptions should be tested before further development?",
              "What baseline and measurement would distinguish this candidate from the current approach?",
              "What result would make you stop or reframe the idea?",
            ],
            publicSummary: output,
            mode: "cloudflare-free-live",
            provenance: { kind: "model-assisted-draft", provider: "Cloudflare Workers AI", model: typeof payload.model === "string" ? payload.model : null },
          };
      if (!isStructuredDisclosure(candidate)) throw new Error("The AI response could not be formatted as an invention candidate.");

      setDraft((current) => ({ ...current, disclosure: candidate }));
      setActiveStage("frame");
      setMessage("Candidate drafted by Cloudflare Workers AI. Treat every mechanism and target as a proposal until tested.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The invention draft could not be generated.");
    } finally {
      setLoading(false);
    }
  }

  async function savePrivateDraft() {
    if (!draft.disclosure) return;
    if (!user) {
      window.location.assign("/api/auth/google?return_to=%2F");
      return;
    }
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: draft.disclosure.title,
          summary: (draft.disclosure.publicSummary || draft.disclosure.abstract || draft.disclosure.problem).slice(0, 1900),
          category: draft.category,
          visibility: "private",
          document: {
            rawNotes: buildBrief(draft),
            brief: { problem: draft.problem, targetUsers: draft.targetUsers, existingApproaches: draft.existingApproaches, constraints: draft.constraints, successCriteria: draft.successCriteria, category: draft.category },
            disclosure: draft.disclosure,
          },
        }),
      });
      const payload: unknown = await response.json();
      if (response.status === 401) {
        window.location.assign("/api/auth/google?return_to=%2F");
        return;
      }
      if (!response.ok || !isRecord(payload) || !isRecord(payload.project) || typeof payload.project.id !== "string") {
        throw new Error(isRecord(payload) && typeof payload.error === "string" ? payload.error : "This private workspace could not be saved.");
      }
      setMessage("Private workspace saved. Workspace ID: " + payload.project.id);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "This private workspace could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function searchResearch(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const query = researchQuery.trim();
    if (!query) {
      setResearchError("Enter a mechanism, field, or bottleneck to search.");
      return;
    }
    setResearchError("");
    setResearchLoading(true);
    try {
      const response = await fetch(`/api/research?q=${encodeURIComponent(query)}`);
      const payload = await response.json() as { results?: ResearchItem[]; error?: string };
      if (!response.ok) throw new Error(payload.error || "Research search failed.");
      setResearchResults(payload.results || []);
    } catch (cause) {
      setResearchResults([]);
      setResearchError(cause instanceof Error ? cause.message : "Research search failed. Try again.");
    } finally {
      setResearchLoading(false);
    }
  }

  // Translate a non-English query to English for the (mostly English)
  // indexes, best-effort via the existing free Cloudflare gateway. Any
  // failure falls back to the original text — search never blocks on it.
  function toggleVoice() {
    if (frontDoorListening) {
      recognitionRef.current?.stop();
      return;
    }
    const w = window as unknown as { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor || !("processLocally" in Ctor.prototype)) {
      setFrontDoorVoiceNote(t.micUnsupported);
      return;
    }
    const recognition = new Ctor();
    Object.assign(recognition, { processLocally: true });
    recognition.lang = speechLangFor(locale);
    recognition.interimResults = true;
    recognition.continuous = false;
    voiceBaseRef.current = showStudio ? designEdit : frontDoorText;
    recognition.onresult = (event) => {
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const item = event.results[i];
        if (item?.isFinal) finalText += item[0]?.transcript ?? "";
      }
      if (finalText.trim()) {
        const base = voiceBaseRef.current.trim();
        const next = base ? `${base} ${finalText.trim()}` : finalText.trim();
        voiceBaseRef.current = next;
        if (showStudio) setDesignEdit(next);
        else setFrontDoorText(next);
      }
    };
    recognition.onend = () => { setFrontDoorListening(false); recognitionRef.current = null; };
    recognition.onerror = () => { setFrontDoorListening(false); recognitionRef.current = null; setFrontDoorVoiceNote(t.micUnsupported); };
    recognitionRef.current = recognition;
    setFrontDoorListening(true);
    setFrontDoorVoiceNote("");
    try { recognition.start(); } catch { recognition.onerror(); }
  }

  function recordChat(query: string) {
    const entry: ChatEntry = { query, at: Date.now() };
    setChats((current) => {
      const next = [entry, ...current.filter((item) => item.query !== query)].slice(0, 20);
      try {
        window.localStorage.setItem("innovator-chats-v1", JSON.stringify(next));
      } catch {
        // Previous chats are optional.
      }
      return next;
    });
  }

  function newChat() {
    searchRequest.current?.abort();
    setSearchQuery("");
    setSourceState({ papers: "ready", patents: "ready" });
    setFrontDoorText("");
    setSelectedSources([]);
    setFrontDoorPapers([]);
    setFrontDoorPatents([]);
    setFrontDoorSearched(false);
    setFrontDoorError("");
    setShowStudio(false);
    document.getElementById("front-door-input")?.focus();
  }

  async function searchFrontDoor(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    await runFrontDoorSearch(frontDoorText);
  }

  async function runFrontDoorSearch(text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      setFrontDoorError(t.enterIdea);
      return;
    }
    searchRequest.current?.abort();
    const controller = new AbortController();
    searchRequest.current = controller;
    if (trimmed !== searchQuery) {
      setSelectedSources([]);
      setFrontDoorPapers([]);
      setFrontDoorPatents([]);
    }
    setFrontDoorText(trimmed);
    setSearchQuery(trimmed);
    setFrontDoorError("");
    setFrontDoorSearched(true);
    recordChat(trimmed);
    await Promise.all([loadSource("papers", trimmed, controller), loadSource("patents", trimmed, controller)]);
  }

  async function loadSource(source: "papers" | "patents", query: string, controller: AbortController) {
    setSourceState((current) => ({ ...current, [source]: "loading" }));
    try {
      const endpoint = source === "papers" ? "/api/research?scope=papers&q=" : "/api/patent?q=";
      const response = await fetch(endpoint + encodeURIComponent(query), {
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(22000)]),
      });
      const payload = await response.json() as { papers?: FrontDoorPaper[]; patents?: FrontDoorPatent[] };
      if (controller.signal.aborted) return;
      if (!response.ok || !Array.isArray(payload[source])) throw new Error();
      if (source === "papers") setFrontDoorPapers(payload.papers ?? []);
      else setFrontDoorPatents(payload.patents ?? []);
      setSourceState((current) => ({ ...current, [source]: "ready" }));
    } catch {
      if (!controller.signal.aborted) setSourceState((current) => ({ ...current, [source]: "error" }));
    }
  }

  function sourceCheckbox(item: FrontDoorPaper | FrontDoorPatent) {
    return <label><input type="checkbox" checked={selectedSources.some((record) => record.url === item.url)}
      onChange={(event) => {
        const checked = event.target.checked;
        setSelectedSources((records) => checked ? [...records, item] : records.filter((record) => record.url !== item.url));
      }} /> {flow.evidence}</label>;
  }

  function useInStudio() {
    const evidence = selectedSources.map((item) => item.id);
    const publicExample = /rainwater|مياه الأمطار|agua de lluvia|regenwasser|дождев|雨水|वर्षा/i.test(searchQuery);
    const candidates = publicExample ? rainwaterDesigns(evidence) : [];
    setDesigns(candidates.filter((spec) => validDesign(spec, new Set(evidence))));
    setStudioSources(selectedSources);
    setOpenDesign(null);
    setShowStudio(true);
  }

  function applyDesignEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!openDesign) return;
    const accessEdit = /clean|access|التنضيف|التنظيف|الوصول|limpieza|reinigung|очист|清洁|सफाई/i.test(designEdit);
    const next = { ...openDesign, version: openDesign.version + 1,
      parts: openDesign.parts.map((part) => part.number === 2 ? { ...part, x: part.x - 8, width: part.width + 16 } : part) };
    if (!accessEdit || !validDesign(next, new Set(studioSources.map((item) => item.id)))) {
      setDesignError(true);
      return;
    }
    setPriorDesign(openDesign);
    setOpenDesign(next);
    setDesigns((values) => values.map((item) => item.id === next.id ? next : item));
    setExportPreview(false);
    setDesignError(false);
    setDesignEdit("");
  }

  function exportDesign() {
    if (!openDesign || !inventionContent.current) return;
    const body = inventionContent.current.outerHTML;
    const file = new Blob([`<!doctype html><meta charset="utf-8"><html lang="${locale}" dir="${locale === "ar" ? "rtl" : "ltr"}"><body>${body}</body></html>`], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invention-${openDesign.id}-v${openDesign.version}.html`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function runRole(role: RoleName) {
    if (!draft.problem.trim()) {
      setError("Frame a problem before running a committee or orchestration pass.");
      scrollToStage("frame");
      return;
    }
    setError("");
    setMessage("");
    setRoleLoading(role);
    try {
      const response = await fetch(`/api/roles/${role}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief: roleBrief }),
      });
      const payload: unknown = await response.json();
      if (!response.ok || !isRecord(payload)) throw new Error(isRecord(payload) && typeof payload.error === "string" ? payload.error : "The role pass could not be completed.");
      setRoleResults((current) => ({ ...current, [role]: payload as RoleResponse }));
      setActiveStage(role === "orchestration" ? "test" : "challenge");
      setMessage(`${roleLabel(role)} returned a bounded result. Review its proposed checks before acting on it.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The role pass could not be completed.");
    } finally {
      setRoleLoading(null);
    }
  }

  async function copyText(text: string, successMessage: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(successMessage);
    } catch {
      setError("Clipboard access is unavailable in this browser. Use the download action instead.");
    }
  }

  async function generateManufacturingHandoff() {
    if (!disclosure) return;
    setManufacturingLoading(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/manufacturing", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: disclosure.title, problem: disclosure.problem, components: disclosure.components, category: disclosure.technicalField, researchEvidence: researchResults.map((item) => `${item.source}: ${item.title} — ${item.url}`) }) });
      const payload: unknown = await response.json();
      if (!response.ok || !isRecord(payload) || !Array.isArray(payload.gates)) throw new Error(isRecord(payload) && typeof payload.error === "string" ? payload.error : "The manufacturing handoff could not be generated.");
      setManufacturing(payload as ManufacturingHandoff);
      setMessage("Manufacturing handoff prepared as a gated research record. It is not build authorization.");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "The manufacturing handoff could not be generated."); }
    finally { setManufacturingLoading(false); }
  }

  function downloadBrief() {
    const contents = draft.disclosure ? `${draft.disclosure.title}\n\n${buildBrief(draft)}\n\nPROPOSED SOLUTION:\n${draft.disclosure.solution}\n\nOPEN QUESTIONS:\n${draft.disclosure.missingQuestions.map((item) => `- ${item}`).join("\n")}` : buildBrief(draft);
    const references = studioSources.map((record) =>
      [record.source, "publication_number" in record ? record.publication_number : record.id, "doi" in record ? record.doi : null, record.title, record.url].filter(Boolean).join(" · "));
    const exportText = references.length ? contents + "\n\nSELECTED SOURCES:\n" + references.join("\n") : contents;
    const blob = new Blob([exportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "innovator-brief.txt";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("Brief downloaded. It contains proposals and unresolved questions, not proof.");
  }

  function clearDraft() {
    if (!window.confirm("Clear this unsaved brief and candidate from this browser session?")) return;
    setStudioSources([]);
    setDraft(EMPTY_DRAFT);
    setResearchQuery("");
    setResearchResults([]);
    setRoleResults({});
    setError("");
    setMessage("Unsaved workspace cleared.");
    try { sessionStorage.removeItem("innovator-unsaved-draft-v1"); } catch { /* optional storage */ }
  }

  const disclosure = draft.disclosure;
  const currentRole = roleResults.review || roleResults.orchestration;

  function renderInvention(spec: DesignSpec, linked: boolean) {
    const copy = buildCopy[locale];
    const design = { settling: 0, screen: 1, diverter: 2 }[spec.id];
    return <div className={styles.designDetails}>
      <DesignDrawing spec={spec} linked={linked} />
      <div>
        <h3>{flow.details}</h3><p>{copy[6 + design]} · v{spec.version}</p>
        <h4>{copy[0]}</h4><p>{rainwaterCopy[locale][design + 1]}</p>
        <h4>{copy[1]}</h4>
        <ol>{spec.parts.map((part) => <li key={part.number} id={linked ? `design-part-${part.number}` : undefined}>
          {copy[(part.number === 1 ? 9 : 12) + design]} · {copy[part.number === 2 && spec.id === "screen" ? 16 : 15]} · <bdi dir="ltr">{part.width} × {part.height} mm</bdi>
        </li>)}</ol>
        <h4>{copy[2]}</h4><p>{copy[17]}</p>
        <h4>{copy[3]}</h4><p>{copy[5]}</p>
        <p>{copy[4]}</p>
        <ul>{studioSources.filter((record) => spec.evidence.includes(record.id)).map((record) =>
          <li key={record.id}><a href={record.url}>{record.title}</a> · <bdi dir="ltr">{record.id}</bdi></li>)}</ul>
      </div>
    </div>;
  }

  return <div className={styles.shell}>
    <div className={styles.topbar}>
      <button type="button" className={styles.menuButton} onClick={() => setSidebarOpen(true)} aria-label="Open menu">☰</button>
      <Link href="/" aria-label="Innovator home"><Logo size={28} /></Link>
      <span className={styles.topbarSpacer} />
    </div>
    <AppSidebar
      locale={locale}
      onLocaleChange={setLocale}
      user={user}
      sessionReady={sessionReady}
      open={sidebarOpen}
      onClose={() => setSidebarOpen(false)}
      onNewChat={newChat}
      onOpenStudio={useInStudio}
      chats={chats}
      onSelectChat={(query) => { void runFrontDoorSearch(query); }}
      projectTitle={disclosure ? disclosure.title : null}
      onClearWork={clearDraft}
    />

    <div className={styles.content}>
    <main className={styles.main}>
      <section hidden={showStudio} className={frontDoorSearched || showStudio ? styles.frontDoor : `${styles.frontDoor} ${styles.frontDoorCenter}`} aria-labelledby="front-door-title">
        <h1 id="front-door-title" className={styles.greeting}>{t.greeting}</h1>
        {frontDoorSearched && <div className={styles.frontDoorResults}>
          <p className={styles.resultMeta}><b>{t.resultsFor} “{searchQuery}”</b></p>
          <div className={styles.resultsTabs} role="tablist" aria-label={t.resultsFor}>
            <button type="button" role="tab" id="tab-papers" aria-controls="research-results" tabIndex={frontDoorTab === "papers" ? 0 : -1}
            onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault(); setFrontDoorTab("patents"); document.getElementById("tab-patents")?.focus();
            } }} aria-selected={frontDoorTab === "papers"} className={frontDoorTab === "papers" ? `${styles.tabButton} ${styles.tabActive}` : styles.tabButton} onClick={() => setFrontDoorTab("papers")}>{t.papers} ({frontDoorPapers.length})</button>
            <button type="button" role="tab" id="tab-patents" aria-controls="research-results" tabIndex={frontDoorTab === "patents" ? 0 : -1}
            onKeyDown={(event) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault(); setFrontDoorTab("papers"); document.getElementById("tab-papers")?.focus();
            } }} aria-selected={frontDoorTab === "patents"} className={frontDoorTab === "patents" ? `${styles.tabButton} ${styles.tabActive}` : styles.tabButton} onClick={() => setFrontDoorTab("patents")}>{t.patents} ({frontDoorPatents.length})</button>
          </div>
          <div id="research-results" role="tabpanel" aria-labelledby={`tab-${frontDoorTab}`} tabIndex={0}>
          {sourceState[frontDoorTab] === "loading" && <p role="status">{t.searching}</p>}
          {sourceState[frontDoorTab] === "error" && <div role="alert">{flow.unavailable} <button type="button" onClick={() => {
            if (searchRequest.current) void loadSource(frontDoorTab, searchQuery, searchRequest.current);
          }}>{flow.retry}</button></div>}
          {frontDoorTab === "papers" && (frontDoorPapers.length === 0
            ? sourceState.papers === "ready" && <div className={styles.resultEmpty}>{t.noResults}</div>
            : <div className={styles.results}>{frontDoorPapers.map((item) => <article className={styles.result} key={`${item.source}-${item.id}`}>
                <div><div className={styles.resultMeta}><b>{item.source}</b><bdi dir="ltr">{item.doi || item.id}</bdi></div><h3>{item.title}</h3><p>{item.venue} · {item.authors.join(", ")}</p>{item.abstract && <p>{item.abstract.slice(0, 280)}{item.abstract.length > 280 ? "…" : ""}</p>}</div>
                <div>{sourceCheckbox(item)} <a href={item.url} target="_blank" rel="noopener noreferrer">{t.openSource}</a></div>
              </article>)}</div>)}
          {frontDoorTab === "patents" && (frontDoorPatents.length === 0
            ? sourceState.patents === "ready" && <div className={styles.resultEmpty}>{t.noResults}</div>
            : <div className={styles.results}>{frontDoorPatents.map((item) => <article className={styles.result} key={item.publication_number}>
                <div><div className={styles.resultMeta}><b>{item.source}</b><bdi dir="ltr">{item.publication_number}</bdi></div><h3>{item.title}</h3><p>{item.assignee} · {item.inventors.join(", ")}</p>{item.abstract && <p>{item.abstract.slice(0, 280)}{item.abstract.length > 280 ? "…" : ""}</p>}
                {sourceCheckbox(item)}<p className={styles.patentLinks}><a href={item.url} target="_blank" rel="noopener noreferrer">Google Patents ↗</a>{" · "}<a href={item.linkouts.patentscope} target="_blank" rel="noopener noreferrer">PATENTSCOPE ↗</a>{" · "}<a href={item.linkouts.espacenet} target="_blank" rel="noopener noreferrer">Espacenet ↗</a></p></div>
              </article>)}</div>)}
          </div>
          <div className={styles.formActions}><button className={styles.secondary} type="button" onClick={useInStudio}>{flow.designs}</button></div>
        </div>}
        <div className={styles.bottomComposer}>
        <form className={styles.composer} onSubmit={searchFrontDoor}>
          <div className={styles.composerBox}>
            <label className={styles.visuallyHidden} htmlFor="front-door-input">{flow.idea}</label>
            <textarea id="front-door-input" className={styles.composerInput} rows={2} maxLength={500} value={frontDoorText} onChange={(event) => setFrontDoorText(event.target.value)} placeholder={flow.idea} aria-label={flow.idea} />
            <button type="button" className={frontDoorListening ? `${styles.micButton} ${styles.micListening}` : styles.micButton} onClick={toggleVoice} title={voiceSupported ? flow.dictate : t.micUnsupported} aria-label={flow.dictate} aria-pressed={frontDoorListening}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 1 0-7 0v6A3.5 3.5 0 0 0 12 15Zm6-3.5a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.94V22h2v-2.06a8 8 0 0 0 7-7.94h-2Z" /></svg>
            </button>
          </div>
          <button className={styles.primary} type="submit" disabled={frontDoorLoading}>{frontDoorLoading ? t.searching : t.send}</button>
        </form>
        <p className={styles.fieldHint}>{t.searchHint}</p>
        {frontDoorListening && <p className={styles.voiceNote} role="status">{t.listening}</p>}
        {frontDoorVoiceNote && <p className={styles.voiceNote} role="status">{frontDoorVoiceNote}</p>}
        {frontDoorError && <p className={styles.error} role="alert">{frontDoorError}</p>}
        </div>
      </section>

      {showStudio && <section className={styles.panel} aria-label={flow.gallery}>
        <button type="button" className={styles.secondary} onClick={() => setShowStudio(false)}>{flow.back}</button>
        <h2>{flow.gallery}</h2>
        {designs.length > 0 && <p>{rainwaterCopy[locale][0]}</p>}
        {designs.length === 0 && <p>{t.noResults}</p>}
        <div className={styles.designGallery}>
          {designs.map((spec, index) => <button key={spec.id} className={styles.secondary} type="button" onClick={() => { setOpenDesign(spec); setPriorDesign(null); setExportPreview(false); setDesignError(false); setDesignEdit(""); }} aria-label={flow.gallery + " " + (index + 1)}>
            <DesignDrawing spec={spec} />
          </button>)}
        </div>
        {openDesign && <>
        <div ref={inventionContent}>{renderInvention(openDesign, true)}</div>
        <form onSubmit={applyDesignEdit}>
          <label>{flow.edit}<textarea value={designEdit} onChange={(event) => setDesignEdit(event.target.value)} required /></label>
          <button type="button" onClick={toggleVoice} aria-pressed={frontDoorListening}>{flow.dictate}</button>
          <button type="submit">{flow.edit}</button>
          {frontDoorVoiceNote && <p role="status">{frontDoorVoiceNote}</p>}
          {designError && <p role="alert">{flow.unavailable}</p>}
        </form>
        {priorDesign && <button type="button" onClick={() => {
          setDesigns((values) => values.map((item) => item.id === priorDesign.id ? priorDesign : item));
          setOpenDesign(priorDesign); setPriorDesign(null); setExportPreview(false);
        }}>{flow.previous}</button>}
        <button type="button" aria-expanded={exportPreview} onClick={() => setExportPreview(!exportPreview)}>{flow.export}</button>
        {exportPreview && <section aria-label={flow.preview}><h3>{flow.preview} · v{openDesign.version}</h3>
          {renderInvention(openDesign, false)}
          <button type="button" onClick={exportDesign}>{flow.export}</button>
        </section>}
        </>}
      </section>}
    </main>

    <link rel="stylesheet" href="/assistant.css" />
    <section id="assistant" className="assistant" aria-labelledby="assistant-heading">
      <h2 id="assistant-heading">Ask Innovator</h2>
      <p>Ask about a problem or idea: I search open research and patent prior art and show you the sourced evidence.</p>
      <p className="assistant-note">Your messages and this page&apos;s data go to the LLM provider you choose in the settings below. You confirm anything that cannot be undone before it happens.</p>
      <p id="assistant-status" role="status">Connecting the assistant… If this message stays, the assistant could not load. You can still use the page directly.</p>
      <div id="agent-app">
        <div data-ns-slot="header"></div>
        <div className="assistant-panels">
          <div data-ns-slot="chat"></div>
          <div data-ns-slot="agents"></div>
        </div>
        <div data-ns-slot="settings"></div>
      </div>
    </section>

    <footer className={styles.footer}><span>Innovator · Evidence-first invention generation</span><strong>Keep the claim smaller than the evidence.</strong></footer>
    </div>
  </div>;
}



function DesignDrawing({ spec, linked = false }: { spec: DesignSpec; linked?: boolean }) {
  return <svg aria-hidden={!linked} viewBox="0 0 200 120" width="100%">
    {spec.parts.map((part) => {
      const centerX = part.x + part.width / 2;
      const centerY = part.y + part.height / 2;
      const label = <text x={centerX} y={centerY} textAnchor="middle" dominantBaseline="middle" fill="currentColor">{part.number}</text>;
      return <g key={part.number}>
        {part.shape === "box"
          ? <rect x={part.x} y={part.y} width={part.width} height={part.height} fill="none" stroke="currentColor" />
          : <ellipse cx={centerX} cy={centerY} rx={part.width / 2} ry={part.height / 2} fill="none" stroke="currentColor" />}
        {linked ? <a href={`#design-part-${part.number}`}>{label}</a> : label}
      </g>;
    })}
  </svg>;
}
