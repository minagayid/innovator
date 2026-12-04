import { NextRequest, NextResponse } from "next/server";
import { buildFallbackDisclosure, parseDisclosureBody, parseHuggingFaceChatCompletion, parseStructuredDisclosure, readBoundedBody, readBoundedProviderResponse, RequestBodyTooLargeError } from "./input";
import { authenticatedDisclosureCallerHash, runDisclosureProviderIfQuotaAllows, trustedDisclosureCallerHash } from "../../../db/disclosure-quota.ts";
import { getDatabase } from "../../../db/index.ts";
import { getChatGPTUser } from "../../chatgpt-auth";
import { freeLlmChat, freeLlmSelected } from "../../ai/freellmapi.ts";
import { callKiloFree, KILO_FREE_MODEL } from "../../ai/kilo-free.ts";

const PROVIDER_TIMEOUT_MS = 15_000;
const CLOUDFLARE_GATEWAY_TIMEOUT_MS = 40_000;
const CLOUDFLARE_GATEWAY_URL = "https://project-ai-gateway.minagayid.workers.dev/v1/chat/completions";
const CLOUDFLARE_GATEWAY_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const MAX_PROVIDER_OUTPUT_TOKENS = 1200;
export const maxDuration = 60;
const DISCLOSURE_SYSTEM_PROMPT = "You draft one tailored, unvalidated invention candidate from the user's specification. The idea may be physical, digital, or process-based as appropriate. Do not invent facts, measurements, materials, equations, citations, prior-art results, performance, novelty, safety, manufacturability, or feasibility. Separate user-supplied statements from open questions. When the input does not support a field, say it is unknown or unassessed. noveltyHypothesis must remain a hypothesis, never a novelty determination. Never claim patentability. Return concise JSON only with title, abstract, problem, solution, technicalField, noveltyHypothesis, components, keywords, missingQuestions, and publicSummary.";

function providerFetch(url: string, init: RequestInit, timeoutMs = PROVIDER_TIMEOUT_MS): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}

async function callCloudflareFreeProvider(notes: string, category: string): Promise<NextResponse> {
  const fallback = buildFallbackDisclosure(notes, category);
  const prefix = `Category: ${category || "unspecified"}\nNotes: `;
  const format = '\nReturn concise JSON only with title, abstract, problem, solution, technicalField, noveltyHypothesis, components, keywords, missingQuestions, and publicSummary. Do not claim novelty, safety, feasibility, or patentability.';
  const truncationNote = "\n[Brief shortened to fit the free AI request limit.]";
  let available = Math.max(0, 1200 - prefix.length - format.length);
  const truncated = notes.length > available;
  if (truncated) available = Math.max(0, available - truncationNote.length);
  const input = `${prefix}${notes.slice(0, available)}${truncated ? truncationNote : ""}${format}`;

  try {
    const response = await providerFetch(CLOUDFLARE_GATEWAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://innovator-proxy.vercel.app",
      },
      body: JSON.stringify({ project: "innovator", consent: true, input }),
      redirect: "error",
    }, CLOUDFLARE_GATEWAY_TIMEOUT_MS);
    if (!response.ok) return NextResponse.json(fallback);

    const responseText = await readBoundedProviderResponse(response);
    const payload = JSON.parse(responseText) as {
      choices?: Array<{ message?: { content?: unknown } }>;
    };
    const text = payload.choices?.[0]?.message?.content;
    if (typeof text !== "string" || !text.trim()) return NextResponse.json(fallback);

    const structured = parseStructuredDisclosure(text);
    if (structured) {
      return NextResponse.json({
        ...structured,
        mode: "cloudflare-free-live",
        provenance: {
          kind: "model-assisted-draft",
          provider: "Cloudflare Workers AI",
          model: CLOUDFLARE_GATEWAY_MODEL,
        },
      });
    }

    const output = text.trim().slice(0, 1_000);
    return NextResponse.json({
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
    });
  } catch {
    return NextResponse.json(fallback);
  }
}

async function callPaidProvider(hasGemini: boolean, hasHuggingFace: boolean, notes: string, category: string): Promise<NextResponse> {
  if (freeLlmSelected()) {
    const result = await freeLlmChat([
      { role: "system", content: DISCLOSURE_SYSTEM_PROMPT },
      { role: "user", content: `Category: ${category || "unspecified"}\nNotes: ${notes}` },
    ], MAX_PROVIDER_OUTPUT_TOKENS);
    const disclosure = result ? parseStructuredDisclosure(result.text) : null;
    if (disclosure && result) return NextResponse.json({ ...disclosure, mode: "freellmapi-live", provenance: { kind: "model-assisted-draft", provider: "FreeLLMAPI", model: null, routerSelector: result.selector } });
    return callCloudflareFreeProvider(notes, category);
  }
  // Use one paid provider per request. A failed Gemini call does not fall through to OpenAI.
  if (hasGemini) {
    const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
    const safeModel = /^[a-zA-Z0-9._-]{1,100}$/.test(model) ? model : "gemini-3.8-flash";
    try {
      const response = await providerFetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${safeModel}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: DISCLOSURE_SYSTEM_PROMPT }] },
            contents: [{ role: "user", parts: [{ text: `Category: ${category || "unspecified"}\nNotes: ${notes}` }] }],
            generationConfig: { responseMimeType: "application/json", maxOutputTokens: MAX_PROVIDER_OUTPUT_TOKENS, thinkingConfig: { thinkingLevel: "low" } },
          }),
        },
      );
      if (response.ok) {
        const responseText = await readBoundedProviderResponse(response);
        const payload = JSON.parse(responseText) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
        const text = payload.candidates?.[0]?.content?.parts?.[0]?.text;
        const disclosure = text ? parseStructuredDisclosure(text) : null;
        if (disclosure) return NextResponse.json({
          ...disclosure,
          mode: "gemini-live",
          provenance: { kind: "model-assisted-draft", provider: "Gemini", model: safeModel },
        });
      }
    } catch { /* Use the deterministic fallback; do not spend on a second provider. */ }
    return NextResponse.json(buildFallbackDisclosure(notes, category));
  }

  if (hasHuggingFace) {
    const token = process.env.HF_TOKEN;
    const model = process.env.HF_MODEL || "Qwen/Qwen3-4B-Instruct-2507:fastest";
    const safeModel = /^[A-Za-z0-9][A-Za-z0-9._/-]{0,200}(?::[A-Za-z0-9._-]{1,80})?$/.test(model)
      ? model
      : "Qwen/Qwen3-4B-Instruct-2507:fastest";
    if (!token) return NextResponse.json(buildFallbackDisclosure(notes, category));

    try {
      const response = await providerFetch("https://router.huggingface.co/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          model: safeModel,
          max_tokens: MAX_PROVIDER_OUTPUT_TOKENS,
          messages: [
            { role: "system", content: DISCLOSURE_SYSTEM_PROMPT },
            { role: "user", content: `Category: ${category || "unspecified"}\nNotes: ${notes}` },
          ],
        }),
      });
      if (response.ok) {
        const responseText = await readBoundedProviderResponse(response);
        const disclosure = parseHuggingFaceChatCompletion(responseText);
        if (disclosure) return NextResponse.json({
          ...disclosure,
          mode: "huggingface-live",
          provenance: { kind: "model-assisted-draft", provider: "Hugging Face", model: safeModel },
        });
      }
    } catch { /* Return the deterministic fallback; do not spend on another provider. */ }
    return NextResponse.json(buildFallbackDisclosure(notes, category));
  }

  try {
    const model = process.env.OPENAI_MODEL || "gpt-6.1-sol";
    const safeModel = /^[a-zA-Z0-9._-]{1,100}$/.test(model) ? model : "gpt-6.1-sol";
    const response = await providerFetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: safeModel,
        max_output_tokens: MAX_PROVIDER_OUTPUT_TOKENS,
        input: [
          { role: "system", content: DISCLOSURE_SYSTEM_PROMPT },
          { role: "user", content: `Category: ${category || "unspecified"}\nNotes: ${notes}` },
        ],
        text: { format: { type: "json_object" } },
      }),
    });
    if (response.ok) {
      const responseText = await readBoundedProviderResponse(response);
      const payload = JSON.parse(responseText) as { output_text?: string };
      const disclosure = parseStructuredDisclosure(payload.output_text || "");
      if (disclosure) return NextResponse.json({
        ...disclosure,
        mode: "live",
        provenance: { kind: "model-assisted-draft", provider: "OpenAI", model: safeModel },
      });
    }
  } catch { /* Return the deterministic fallback if the provider is unavailable. */ }
  return NextResponse.json(buildFallbackDisclosure(notes, category));
}

export async function POST(request: NextRequest) {
  let bodyText: string;
  try {
    bodyText = await readBoundedBody(request);
  } catch (error) {
    const status = error instanceof RequestBodyTooLargeError ? 413 : 400;
    const message = status === 413 ? "Request body is too large." : "Request body must be valid JSON.";
    return NextResponse.json({ error: message }, { status });
  }
  const parsed = parseDisclosureBody(bodyText);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: parsed.status });
  const { notes, category, kiloConsent, cloudflareConsent } = parsed.value;

  if (cloudflareConsent) {
    return callCloudflareFreeProvider(notes, category);
  }

  // A request explicitly choosing Kilo never falls through to another provider.
  // Consent alone is insufficient: the deployment must also enable it.
  if (kiloConsent) {
    if (process.env.KILO_FREE_ENABLED !== "true") return NextResponse.json(buildFallbackDisclosure(notes, category));
    const identity = await getChatGPTUser();
    const callerHash = identity
      ? await authenticatedDisclosureCallerHash(identity.email, process.env.DISCLOSURE_RATE_LIMIT_HMAC_SECRET)
      : await trustedDisclosureCallerHash(request, process.env.DISCLOSURE_TRUST_CF_EDGE, process.env.DISCLOSURE_RATE_LIMIT_HMAC_SECRET);
    const gated = await runDisclosureProviderIfQuotaAllows(callerHash, getDatabase, async () => {
      const disclosure = await callKiloFree(DISCLOSURE_SYSTEM_PROMPT, `Category: ${category || "unspecified"}\nNotes: ${notes}`);
      return disclosure
        ? NextResponse.json({ ...disclosure, mode: "kilo-free-live", provenance: { kind: "model-assisted-draft", provider: "Kilo Gateway", model: null, requestedModel: KILO_FREE_MODEL } })
        : NextResponse.json(buildFallbackDisclosure(notes, category));
    });
    return gated.allowed ? gated.value : NextResponse.json(buildFallbackDisclosure(notes, category));
  }

  const hasGemini = Boolean(process.env.GEMINI_API_KEY);
  const hasHuggingFace = Boolean(process.env.HF_TOKEN);
  const hasOpenAI = Boolean(process.env.OPENAI_API_KEY);
  const configuredProvidersEnabled = process.env.DISCLOSURE_CONFIGURED_PROVIDER_ENABLED === "true";
  if (!configuredProvidersEnabled || (!hasGemini && !hasHuggingFace && !hasOpenAI && !freeLlmSelected())) {
    return callCloudflareFreeProvider(notes, category);
  }

  // Paid work requires an authenticated app identity (or an explicitly trusted edge) and the shared quota.
  const identity = await getChatGPTUser();
  const callerHash = identity
    ? await authenticatedDisclosureCallerHash(identity.email, process.env.DISCLOSURE_RATE_LIMIT_HMAC_SECRET)
    : await trustedDisclosureCallerHash(request, process.env.DISCLOSURE_TRUST_CF_EDGE, process.env.DISCLOSURE_RATE_LIMIT_HMAC_SECRET);
  const gated = await runDisclosureProviderIfQuotaAllows(
    callerHash,
    getDatabase,
    () => callPaidProvider(hasGemini, hasHuggingFace, notes, category),
  );
  // Missing identity, missing D1, quota denials, and quota errors fail closed.
  if (!gated.allowed) return NextResponse.json(buildFallbackDisclosure(notes, category));
  return gated.value;
}

