import { buildFallbackDisclosure, parseStructuredDisclosure, readBoundedProviderResponse } from "./input.ts";

const CLOUDFLARE_GATEWAY_TIMEOUT_MS = 40_000;
const CLOUDFLARE_GATEWAY_URL = "https://project-ai-gateway.minagayid.workers.dev/v1/chat/completions";
const CLOUDFLARE_GATEWAY_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

export async function cloudflareFreeDisclosure(notes: string, category: string) {
  const fallback = buildFallbackDisclosure(notes, category);
  const prefix = `Category: ${category || "unspecified"}\nNotes: `;
  const format = '\nReturn concise JSON only with title, abstract, problem, solution, technicalField, noveltyHypothesis, components, keywords, missingQuestions, and publicSummary. Do not claim novelty, safety, feasibility, or patentability.';
  const truncationNote = "\n[Brief shortened to fit the free AI request limit.]";
  let available = Math.max(0, 1200 - prefix.length - format.length);
  const truncated = notes.length > available;
  if (truncated) available = Math.max(0, available - truncationNote.length);
  const input = `${prefix}${notes.slice(0, available)}${truncated ? truncationNote : ""}${format}`;

  try {
    const response = await fetch(CLOUDFLARE_GATEWAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://innovator-proxy.vercel.app",
      },
      body: JSON.stringify({ project: "innovator", consent: true, input }),
      redirect: "error",
      signal: AbortSignal.timeout(CLOUDFLARE_GATEWAY_TIMEOUT_MS),
    });
    if (!response.ok) return fallback;

    const responseText = await readBoundedProviderResponse(response);
    const payload = JSON.parse(responseText) as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    const text = payload.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) return fallback;

    const structured = parseStructuredDisclosure(text);
    if (structured) {
      return {
        ...structured,
        mode: "cloudflare-free-live",
        provenance: {
          kind: "model-assisted-draft",
          provider: "Cloudflare Workers AI",
          model: CLOUDFLARE_GATEWAY_MODEL,
        },
      };
    }

    const output = text.trim().slice(0, 1_000);
    return {
      ...fallback,
      title: "AI-assisted invention candidate",
      abstract: truncated
        ? `Cloudflare Workers AI returned a draft from the first ${available} characters of the brief.`
        : "Cloudflare Workers AI returned an unverified candidate draft.",
      problem: notes.slice(0, 1_000),
      solution: output,
      publicSummary: output,
      mode: "cloudflare-free-live",
      provenance: {
        kind: "model-assisted-draft",
        provider: "Cloudflare Workers AI",
        model: CLOUDFLARE_GATEWAY_MODEL,
      },
    };
  } catch {
    return fallback;
  }
}
