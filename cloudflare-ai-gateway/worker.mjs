const MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const MAX_INPUT_CHARS = 1200;
const MAX_OUTPUT_TOKENS = 320;
const DAILY_LIMIT = 12;
const DAILY_PROJECT_LIMIT = 8;
const PER_IP_MINUTE_LIMIT = 3;

const ALLOWED_ORIGINS = new Set([
  "https://innovator-proxy.vercel.app",
  "https://homzdoctor.vercel.app",
  "https://genopedia-azure.vercel.app",
]);
const ORIGIN_PROJECT = {
  "https://innovator-proxy.vercel.app": "innovator",
  "https://homzdoctor.vercel.app": "homzdoctor",
  "https://genopedia-azure.vercel.app": "genopedia",
};

const PROJECTS = {
  innovator: "Draft one research-stage invention candidate in at most 130 words. Include a proposed mechanism, key assumptions, one measurable falsifiable test, rejection criteria, and an open question. Do not claim novelty, patentability, feasibility, safety, performance, or prior-art results.",
  homzdoctor: "Organize fictional visit notes in at most 100 words as a neutral summary and two or three questions for a clinician. Do not diagnose, triage, prescribe, recommend treatment, or infer missing facts. If an emergency is mentioned, direct the person to local emergency services without assessing severity.",
  genopedia: "Explain supplied synthetic DNA/RNA quality metrics in at most 100 words for research and education only. Define the metrics, carefully explain the quality status, and state one limitation. Do not provide medical or clinical interpretation, disease risk, treatment, or sequence-editing suggestions.",
};

function headers(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    "Cache-Control": "no-store",
    "Content-Type": "application/json; charset=utf-8",
    Vary: "Origin",
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), { status, headers: headers(origin) });
}

async function hashIp(value, secret) {
  if (typeof secret !== "string" || secret.length < 32) throw new Error("IP_HASH_SALT is unavailable");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.sign("HMAC", key, bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export class DailyBudget {
  constructor(ctx) {
    this.ctx = ctx;
  }

  async fetch(request) {
    let payload;
    try {
      payload = await request.json();
    } catch {
      return new Response(JSON.stringify({ ok: false, code: "invalid_quota_request" }), { status: 400 });
    }
    const project = payload?.project;
    const ipHash = payload?.ipHash;
    if (!Object.hasOwn(PROJECTS, project) || typeof ipHash !== "string" || !/^[a-f0-9]{64}$/.test(ipHash)) {
      return new Response(JSON.stringify({ ok: false, code: "invalid_quota_request" }), { status: 400 });
    }

    return this.ctx.blockConcurrencyWhile(async () => {
      try {
        const day = new Date().toISOString().slice(0, 10);
        const minute = Math.floor(Date.now() / 60000);
        const stored = await this.ctx.storage.get("daily");
        const daily = stored?.day === day ? stored : { day, total: 0, projects: {} };
        const minuteKey = "ips:" + minute;
        const perIp = await this.ctx.storage.get(minuteKey) || {};

        if (daily.total >= DAILY_LIMIT) {
          return new Response(JSON.stringify({ ok: false, code: "daily_limit" }), { status: 429 });
        }
        if ((daily.projects[project] || 0) >= DAILY_PROJECT_LIMIT) {
          return new Response(JSON.stringify({ ok: false, code: "project_daily_limit" }), { status: 429 });
        }
        if ((perIp[ipHash] || 0) >= PER_IP_MINUTE_LIMIT) {
          return new Response(JSON.stringify({ ok: false, code: "rate_limit" }), { status: 429 });
        }

        daily.total += 1;
        daily.projects[project] = (daily.projects[project] || 0) + 1;
        perIp[ipHash] = (perIp[ipHash] || 0) + 1;
        await Promise.all([
          this.ctx.storage.put("daily", daily),
          this.ctx.storage.put(minuteKey, perIp),
        ]);
        const ipBuckets = await this.ctx.storage.list({ prefix: "ips:" });
        const expired = [...ipBuckets.keys()].filter((key) => Number(key.slice(4)) < minute);
        if (expired.length) await this.ctx.storage.delete(expired);
        return new Response(JSON.stringify({ ok: true, remaining: DAILY_LIMIT - daily.total }), {
          headers: { "Content-Type": "application/json" },
        });
      } catch {
        return new Response(JSON.stringify({ ok: false, code: "quota_storage_unavailable" }), { status: 503 });
      }
    });
  }
}

function backupReady(env) {
  return env.GROQ_FREE_FALLBACK === "true" && Boolean(env.GROQ_API_KEY?.trim() && env.GROQ_MODEL?.trim());
}

async function infer(env, options, consent) {
  let timer;
  try {
    const result = await Promise.race([
      env.AI.run(MODEL, options),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), 12000);
      }),
    ]);
    const choice = result?.choices?.[0];
    const content = choice?.message?.content ?? result?.response;
    if (choice?.finish_reason === "content_filter" || choice?.message?.refusal) return null;
    if (typeof content === "string" && content.trim()) return { result, provider: "cloudflare", model: MODEL };
  } catch (error) {
    const status = Number(error?.status ?? error?.statusCode);
    if (status >= 400 && status < 500 && status !== 408) throw error;
  } finally {
    clearTimeout(timer);
  }
  if (consent !== true || !backupReady(env)) return null;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST", redirect: "error", signal: controller.signal,
      headers: { Authorization: "Bearer " + env.GROQ_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: env.GROQ_MODEL, messages: options.messages,
        temperature: options.temperature, max_completion_tokens: options.max_tokens,
      }),
    });
    if (!response.ok) return null;
    return { result: await response.json(), provider: "groq", model: env.GROQ_MODEL };
  } finally {
    clearTimeout(timeout);
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (!origin || !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ error: "origin_not_allowed" }), {
        status: 403,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: headers(origin) });
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ status: "ok", provider: "Cloudflare Workers AI", model: MODEL, fallbackConfigured: backupReady(env), primaryConfigured: Boolean(env.AI?.run), quotaReady: Boolean(env.DAILY_BUDGET), privacyKeyReady: typeof env.IP_HASH_SALT === "string" && env.IP_HASH_SALT.length >= 32, limits: { totalDaily: DAILY_LIMIT, perProjectDaily: DAILY_PROJECT_LIMIT, perIpPerMinute: PER_IP_MINUTE_LIMIT } }, 200, origin);
    }
    if (request.method === "GET" && url.pathname === "/v1/models") {
      return json({ object: "list", data: [{ id: MODEL, object: "model", owned_by: "cloudflare" }] }, 200, origin);
    }
    if (request.method !== "POST" || url.pathname !== "/v1/chat/completions") {
      return json({ error: "not_found" }, 404, origin);
    }
    if (!request.headers.get("Content-Type")?.toLowerCase().includes("application/json")) {
      return json({ error: "json_required" }, 415, origin);
    }
    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > 10000) return json({ error: "request_too_large" }, 413, origin);

    let body;
    try {
      const text = await request.text();
      if (text.length > 10000) return json({ error: "request_too_large" }, 413, origin);
      body = JSON.parse(text);
    } catch {
      return json({ error: "invalid_json" }, 400, origin);
    }
    if (body?.consent !== true) return json({ error: "explicit_consent_required" }, 400, origin);
    if (!Object.hasOwn(PROJECTS, body?.project)) return json({ error: "invalid_project" }, 400, origin);
    if (ORIGIN_PROJECT[origin] !== body.project) return json({ error: "project_origin_mismatch" }, 403, origin);
    if (typeof body?.input !== "string" || !body.input.trim()) return json({ error: "input_required" }, 400, origin);
    const input = body.input.trim();
    if (input.length > MAX_INPUT_CHARS) return json({ error: "input_too_long", max_chars: MAX_INPUT_CHARS }, 413, origin);


    let ipHash;
    try {
      ipHash = await hashIp(request.headers.get("CF-Connecting-IP") || "unknown", env.IP_HASH_SALT);
    } catch {
      return json({ error: "quota_unavailable", stage: "ip_hash", message: "The safety quota check failed at stage ip_hash; the model was not run." }, 503, origin);
    }
    let quotaResponse;
    try {
      const budget = env.DAILY_BUDGET.get(env.DAILY_BUDGET.idFromName("account-daily-budget"));
      quotaResponse = await budget.fetch("https://budget.internal/consume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ project: body.project, ipHash }),
      });
    } catch {
      return json({ error: "quota_unavailable", stage: "durable_object", message: "The safety quota check failed at stage durable_object; the model was not run." }, 503, origin);
    }
    if (!quotaResponse.ok) {
      const quota = await quotaResponse.json();
      const status = quotaResponse.status === 429 ? 429 : 503;
      return json({ error: quota.code || "quota_exceeded", message: status === 429 ? "The free demo quota is temporarily exhausted. Try again later." : "The safety quota could not be checked; the AI request was not run." }, status, origin);
    }

    try {
      const completion = await infer(env, {
        messages: [
          { role: "system", content: PROJECTS[body.project] },
          { role: "user", content: input },
        ],
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.2,
      }, body.groqConsent);
      if (!completion) return json({ error: "inference_unavailable" }, 502, origin);
      const { result, model, provider } = completion;
      const choice = result?.choices?.[0];
      const text = typeof choice?.message?.content === "string" ? choice.message.content : result?.response;
      if (typeof text !== "string" || !text.trim()) return json({ error: "model_empty_response" }, 502, origin);
      return json({
        id: result?.id || "chatcmpl-" + crypto.randomUUID(),
        object: "chat.completion",
        created: result?.created || Math.floor(Date.now() / 1000),
        model, provider,
        choices: [{ index: 0, message: { role: "assistant", content: text }, finish_reason: choice?.finish_reason || "stop" }],
        usage: result?.usage || null,
      }, 200, origin);
    } catch {
      return json({ error: "inference_unavailable", message: "AI unavailable. Use the local tools." }, 502, origin);
    }
  },
};
