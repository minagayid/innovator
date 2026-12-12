const MODEL = "@cf/ibm-granite/granite-4.0-h-micro";
const TRANSLATION_MODEL = "@cf/meta/m2m100-1.2b";
const MAX_INPUT_CHARS = 1200;
const MAX_OUTPUT_TOKENS = 320;
const MAX_TARGET_LANGUAGES = 2;
const DAILY_LIMIT = 12;
const DAILY_PROJECT_LIMIT = 8;
const PROCAD_DAILY_LIMIT = 2;
const PROCAD_FIXTURE = "Public ACTA-DIRECT extracted-tooth pilot. Historical normalized occupancy Dice on 20 held-out teeth was 0.7345. Two model inputs were used, but a third image B determined the crop. This score does not measure performance with A and C alone. The output is a normalized external surface on a 32³ grid. View geometry is assumed, and no patient-use validation or physical scale was established.";
const DENTALOOP_FIXTURE = "Fictional directory pilot only. Request: Cairo, zirconia milling, STL, within five days. Only draft candidate: fictional Nakhil lab, three days, all requested fields match, demo-only consent marked true. Fictional Mawj has no consent; fictional Madar has no verified intake format; fictional Daffa is wrong city/service/material.";
const PER_IP_MINUTE_LIMIT = 3;
const LANGUAGES = {
  ar: "arabic", de: "german", en: "english", es: "spanish", fr: "french", hi: "hindi",
  id: "indonesian", it: "italian", ja: "japanese", ko: "korean", pt: "portuguese",
  ru: "russian", sw: "swahili", tr: "turkish", ur: "urdu", zh: "chinese",
};
const TRANSLATION_ORIGIN = "https://project-ai-gateway.minagayid.workers.dev";
const TRANSLATION_STYLE = `html{color-scheme:light dark;font:17px system-ui}body{margin:0}main{box-sizing:border-box;max-width:44rem;margin:0 auto;padding:2rem 1rem 3rem}h1{margin:.2rem 0 .6rem}p{line-height:1.5}form{display:grid;gap:1rem}.languages{display:flex;flex-wrap:wrap;gap:.8rem}.languages label{flex:1 1 10rem;display:grid;gap:.3rem}textarea,select,button{font:inherit;padding:.5rem;box-sizing:border-box}textarea{display:block;width:100%;margin-top:.3rem}button{width:max-content;max-width:100%;cursor:pointer}.actions{display:flex;flex-wrap:wrap;gap:.5rem}#translations p{white-space:pre-wrap;overflow-wrap:anywhere}`;
const TRANSLATION_STYLE_HASH = "bx6q09A9AQqNGAcAd2VDeRQFQuk7rLnuhQa9ue64ijM=";
const TRANSLATION_SCRIPT = `const form = document.getElementById("translation-form");
const source = document.getElementById("source");
const first = document.getElementById("first-target");
const second = document.getElementById("second-target");
const text = document.getElementById("source-text");
const consent = document.getElementById("consent");
const status = document.getElementById("status");
const results = document.getElementById("translations");
const submit = document.getElementById("submit");
const example = document.getElementById("example");

example.addEventListener("click", () => {
  text.value = "هذا مثال تجريبي قصير عن كتاب جديد في المكتبة.";
  source.value = "ar";
  first.value = "en";
  second.value = "fr";
  consent.checked = false;
  results.replaceChildren();
  status.textContent = "Example loaded.";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  results.replaceChildren();
  const input = text.value.trim();
  const targets = [first.value, second.value].filter(Boolean);
  if (!input || !consent.checked) {
    status.textContent = "Enter text and tick the consent box.";
    return;
  }
  if (new Set(targets).size !== targets.length || targets.includes(source.value)) {
    status.textContent = "Choose different source and target languages.";
    return;
  }
  submit.disabled = true;
  example.disabled = true;
  status.textContent = "Translating…";
  try {
    const response = await fetch("/v1/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        project: "innovator",
        consent: true,
        input,
        source_language: source.value,
        target_languages: targets,
      }),
    });
    const data = await response.json();
    if (!response.ok || !Array.isArray(data.translations)) {
      status.textContent = response.status === 429
        ? "The free quota or rate limit has been reached. Try again later."
        : "Translation is temporarily unavailable.";
      return;
    }
    const labels = new Map(Array.from(first.options, (option) => [option.value, option.textContent]));
    for (const item of data.translations) {
      const heading = document.createElement("h2");
      heading.textContent = labels.get(item.language) || "Translation";
      const output = document.createElement("p");
      output.lang = labels.has(item.language) ? item.language : "";
      output.dir = "auto";
      output.textContent = item.text || "Translation unavailable for this language.";
      results.append(heading, output);
    }
    status.textContent = "Request complete.";
  } catch {
    status.textContent = "Could not reach the translation service.";
  } finally {
    submit.disabled = false;
    example.disabled = false;
  }
});`;

function translationPage() {
  function options(selected) {
    return Object.entries(LANGUAGES).map(([code, name]) => {
      const label = name[0].toUpperCase() + name.slice(1);
      return `<option value="${code}"${code === selected ? " selected" : ""}>${label}</option>`;
    }).join("");
  }
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Multilingual translator</title>
  <style>${TRANSLATION_STYLE}</style>
  <script src="/translate.js" defer></script>
</head>
<body><main>
  <h1>Multilingual translator</h1>
  <p>Translate public or fictional text into one or two languages with M2M100.</p>
  <form id="translation-form">
    <div class="languages">
      <label>Source language <select id="source">${options("ar")}</select></label>
      <label>First target <select id="first-target">${options("en")}</select></label>
      <label>Second target <select id="second-target"><option value="">None</option>${options("fr")}</select></label>
    </div>
    <label for="source-text">Text to translate
      <textarea id="source-text" rows="5" maxlength="1200" dir="auto" autocomplete="off" required></textarea>
    </label>
    <label><input id="consent" type="checkbox" required> Send this text to Cloudflare Workers AI. I will use public or fictional text.</label>
    <div class="actions">
      <button id="submit" type="submit">Translate</button>
      <button id="example" type="button">Load synthetic example</button>
    </div>
  </form>
  <p id="status" role="status"></p>
  <section id="translations" aria-label="Translations" aria-live="polite"></section>
</main></body>
</html>`;
}

function translationAsset(script) {
  return new Response(script ? TRANSLATION_SCRIPT : translationPage(), {
    headers: {
      "Content-Type": script ? "text/javascript; charset=utf-8" : "text/html; charset=utf-8",
      "Content-Security-Policy": `default-src 'none'; script-src 'self'; connect-src 'self'; style-src 'sha256-${TRANSLATION_STYLE_HASH}'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });
}

const ALLOWED_ORIGINS = new Set([
  "https://innovator-proxy.vercel.app",
  "https://homzdoctor.vercel.app",
  "https://genopedia-azure.vercel.app",
  "https://minagayid-procad-tooth-shape-research.static.hf.space",
  "https://dentaloop-pilot-eg.still-bean-5118.chatgpt.site",
]);
const ORIGIN_PROJECT = {
  "https://innovator-proxy.vercel.app": "innovator",
  "https://homzdoctor.vercel.app": "homzdoctor",
  "https://genopedia-azure.vercel.app": "genopedia",
  "https://minagayid-procad-tooth-shape-research.static.hf.space": "procad",
  "https://dentaloop-pilot-eg.still-bean-5118.chatgpt.site": "dentaloop",
};

const PROJECTS = {
  dentaloop: "Explain only the fixed fictional directory match in Arabic or English, in at most 80 words. Do not invent contacts, availability, prices, capabilities, or real facilities. State that the sole draft candidate is fictional and needs human verification before referral.",
  procad: "Explain the supplied public research benchmark in 70 words or fewer. Preserve the Dice, sample size and grid values. Explicitly mention the third image used for cropping. Explain the research limitations. Use only the supplied public facts, give no clinical advice, and do not infer patient performance.",
  innovator: "Draft one research-stage invention candidate in at most 130 words. Include a proposed mechanism, key assumptions, one measurable falsifiable test, rejection criteria, and an open question. Do not claim novelty, patentability, feasibility, safety, performance, or prior-art results.",
  homzdoctor: "Organize fictional visit notes in at most 100 words as a neutral summary and two or three questions for a clinician. Do not diagnose, triage, prescribe, recommend treatment, or infer missing facts. If an emergency is mentioned, direct the person to local emergency services without assessing severity.",
  genopedia: "Explain supplied synthetic DNA/RNA quality metrics in at most 100 words for research and education only. Repeat only reported values and status. State that these metrics cannot identify the cause of any warning. Never speculate about sample quality, fidelity, synthesis or sequencing errors. Do not provide medical or clinical interpretation, disease risk, treatment, or sequence-editing suggestions.",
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

function validTargets(value) {
  return Array.isArray(value) && value.length > 0 && value.length <= MAX_TARGET_LANGUAGES
    && value.every((language) => typeof language === "string" && Object.hasOwn(LANGUAGES, language))
    && new Set(value).size === value.length;
}

function translations(ai, text, source, targets) {
  return Promise.all(targets.map(async (language) => {
    if (language === source) return { language, text };
    try {
      const result = await ai.run(TRANSLATION_MODEL, {
        text, source_lang: LANGUAGES[source], target_lang: LANGUAGES[language],
      });
      if (typeof result?.translated_text === "string" && result.translated_text.trim()) {
        return { language, text: result.translated_text };
      }
    } catch {
      // One translation failure need not discard successful target languages.
    }
    return { language, error: "translation_unavailable" };
  }));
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
    const units = payload?.units ?? 1;
    if (!Object.hasOwn(PROJECTS, project) || typeof ipHash !== "string" || !/^[a-f0-9]{64}$/.test(ipHash)
      || !Number.isInteger(units) || units < 1 || units > PER_IP_MINUTE_LIMIT) {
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

        if (daily.total + units > DAILY_LIMIT) {
          return new Response(JSON.stringify({ ok: false, code: "daily_limit" }), { status: 429 });
        }
        const projectLimit = project === "procad" ? PROCAD_DAILY_LIMIT : DAILY_PROJECT_LIMIT;
        if ((daily.projects[project] || 0) + units > projectLimit) {
          return new Response(JSON.stringify({ ok: false, code: "project_daily_limit" }), { status: 429 });
        }
        if ((perIp[ipHash] || 0) + units > PER_IP_MINUTE_LIMIT) {
          return new Response(JSON.stringify({ ok: false, code: "rate_limit" }), { status: 429 });
        }

        daily.total += units;
        daily.projects[project] = (daily.projects[project] || 0) + units;
        perIp[ipHash] = (perIp[ipHash] || 0) + units;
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

function groqReady(env) {
  return env.GROQ_FREE_FALLBACK === 'true' && Boolean(env.GROQ_API_KEY?.trim());
}
const GROQ_MODEL = 'openai/gpt-oss-20b';
async function generateWithBackup(env, options, permit) {
  const allowBackup = permit && groqReady(env);
  let timer;
  try {
    const result = await Promise.race([env.AI.run(MODEL, options),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('timeout')),12000);})]);
    const choice = result?.choices?.[0];
    if (choice?.finish_reason === 'content_filter' || choice?.message?.refusal || result?.error) return null;
    const text = choice?.message?.content ?? result?.response;
    if (typeof text === 'string' && text.trim()) return {result, provider:'cloudflare', model:MODEL};
  } catch (error) {
    const status = Number(error?.status ?? error?.statusCode);
    if ((status >= 400 && status < 500 && status !== 408) || /quota|rate.?limit|policy|filter|unauthori[sz]ed|forbidden/i.test(String(error?.message))) throw error;
  } finally { clearTimeout(timer); }
  if (!allowBackup) return null;
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method:'POST', redirect:'manual', signal:controller.signal,
      headers:{Authorization:'Bearer '+env.GROQ_API_KEY,'Content-Type':'application/json'},
      body: JSON.stringify({model:GROQ_MODEL,messages:options.messages,max_completion_tokens:options.max_tokens,reasoning_effort:'low',temperature:options.temperature})
    });
    if (!response.ok) return null;
    const result=await response.json();
    if (result?.error || result?.choices?.[0]?.message?.refusal || result?.choices?.[0]?.finish_reason !== 'stop') return null;
    return {result,provider:'groq',model:GROQ_MODEL};
  } finally { clearTimeout(deadline); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const translating = url.pathname === "/v1/translate";
    const origin = request.headers.get("Origin");
    if (url.origin === TRANSLATION_ORIGIN && request.method === "GET"
      && (url.pathname === "/translate" || url.pathname === "/translate.js")) {
      return translationAsset(url.pathname === "/translate.js");
    }
    const sameWorkerTranslation = origin === TRANSLATION_ORIGIN && url.origin === TRANSLATION_ORIGIN
      && request.method === "POST" && translating;
    // A top-level browser visit carries no Origin. Keep configuration private.
    if (origin === null && request.method === "GET" && url.pathname === "/health") {
      return Response.json({status:"ok", scope:"liveness-only"}, {headers:{"Cache-Control":"no-store"}});
    }
    if (!ALLOWED_ORIGINS.has(origin) && !sameWorkerTranslation) {
      return new Response(JSON.stringify({ error: "origin_not_allowed" }), {
        status: 403,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: headers(origin) });
    if (request.method === "GET" && url.pathname === "/health") {
      return json({ status: "ok", provider: "Cloudflare Workers AI", model: MODEL, translationModel: TRANSLATION_MODEL, translationLanguages: Object.keys(LANGUAGES), fallbackConfigured: groqReady(env), quotaReady: Boolean(env.DAILY_BUDGET), privacyKeyReady: typeof env.IP_HASH_SALT === "string" && env.IP_HASH_SALT.length >= 32, limits: { totalDaily: DAILY_LIMIT, perProjectDaily: DAILY_PROJECT_LIMIT, perIpPerMinute: PER_IP_MINUTE_LIMIT } }, 200, origin);
    }
    if (request.method === "GET" && url.pathname === "/v1/models") {
      return json({ object: "list", data: [MODEL, TRANSLATION_MODEL].map((id) => ({ id, object: "model", owned_by: "cloudflare" })) }, 200, origin);
    }
    if (request.method !== "POST" || (!translating && url.pathname !== "/v1/chat/completions")) {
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
    const allowedProject = sameWorkerTranslation ? "innovator" : ORIGIN_PROJECT[origin];
    if (allowedProject !== body.project) return json({ error: "project_origin_mismatch" }, 403, origin);
    if ((translating || body.output_languages !== undefined) && body.project !== "innovator") {
      return json({ error: "translation_project_not_allowed" }, 403, origin);
    }
    if (typeof body?.input !== "string" || !body.input.trim()) return json({ error: "input_required" }, 400, origin);
    const submitted = body.input.trim();
    if (body.project === "procad" && submitted !== "explain-public-procad-benchmark") {
      return json({ error: "public_fixture_required" }, 400, origin);
    }
    if (body.project === "dentaloop" && submitted !== "explain-fictional-dentaloop-match") {
      return json({ error: "fictional_fixture_required" }, 400, origin);
    }
    const input = body.project === "procad" ? PROCAD_FIXTURE : body.project === "dentaloop" ? DENTALOOP_FIXTURE : submitted;
    if (input.length > MAX_INPUT_CHARS) return json({ error: "input_too_long", max_chars: MAX_INPUT_CHARS }, 413, origin);
    const targetField = translating ? "target_languages" : "output_languages";
    const targets = body[targetField];
    if ((translating || targets !== undefined) && !validTargets(targets)) {
      return json({ error: "invalid_target_languages", max_targets: MAX_TARGET_LANGUAGES }, 400, origin);
    }
    const source = translating ? body.source_language : "en";
    if (typeof source !== "string" || !Object.hasOwn(LANGUAGES, source)) {
      return json({ error: "invalid_source_language" }, 400, origin);
    }
    const translationUnits = targets?.filter((language) => language !== source).length ?? 0;
    const units = translating ? Math.max(1, translationUnits) : 1 + translationUnits;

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
        body: JSON.stringify({ project: body.project, ipHash, units }),
      });
    } catch {
      return json({ error: "quota_unavailable", stage: "durable_object", message: "The safety quota check failed at stage durable_object; the model was not run." }, 503, origin);
    }
    const quota = await quotaResponse.json().catch(() => null);
    if (!quotaResponse.ok || quota?.ok !== true) {
      const status = quotaResponse.status === 429 ? 429 : 503;
      return json({ error: quota?.code || "quota_unavailable", message: status === 429 ? "The free demo quota is temporarily exhausted. Try again later." : "The safety quota could not be checked; the AI request was not run." }, status, origin);
    }

    if (translating) {
      const translated = await translations(env.AI, input, source, targets);
      const ok = translated.some((entry) => typeof entry.text === "string");
      return json({ model: TRANSLATION_MODEL, source_language: source, translations: translated }, ok ? 200 : 502, origin);
    }

    try {
      const instructions = PROJECTS[body.project] + (targets ? " Write the complete response in English for downstream translation." : "");
      const permitBackup = body.groqConsent === true && ['innovator','homzdoctor','genopedia'].includes(body.project);
      const generation = await generateWithBackup(env, {
        messages: [
          { role: "system", content: instructions },
          { role: "user", content: input },
        ],
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.2,
      }, permitBackup);
      if (!generation) return json({error:'inference_unavailable'},502,origin);
      const {result, provider, model} = generation;
      const choice = result?.choices?.[0];
      const text = typeof choice?.message?.content === "string" ? choice.message.content : result?.response;
      if (typeof text !== "string" || !text.trim()) return json({ error: "model_empty_response" }, 502, origin);
      const localization = targets ? {
        translation_model: TRANSLATION_MODEL,
        translations: await translations(env.AI, text, source, targets),
      } : {};
      return json({
        id: result?.id || "chatcmpl-" + crypto.randomUUID(),
        object: "chat.completion",
        created: result?.created || Math.floor(Date.now() / 1000),
        model, provider,
        choices: [{ index: 0, message: { role: "assistant", content: text }, finish_reason: choice?.finish_reason || "stop" }],
        usage: result?.usage || null,
        ...localization,
      }, 200, origin);
    } catch {
      return json({ error: "inference_unavailable", message: "Cloudflare Workers AI did not complete this request." }, 502, origin);
    }
  },
};
