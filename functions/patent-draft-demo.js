/**
 * A self-contained page that proves the patent-draft endpoint from a browser.
 * Served as a Pages Function so it needs no build step and does not touch the site's pages.
 */

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Patent draft, live</title>
<style>
  :root { --bg:#0d0f12; --panel:#15181d; --line:#262b33; --ink:#e8ebf0; --dim:#8f98a6; --accent:#6ee7a8; --warn:#f5b942; }
  * { box-sizing:border-box; }
  body { margin:0; background:var(--bg); color:var(--ink); font:16px/1.55 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; }
  .wrap { max-width:520px; margin:0 auto; padding:20px 16px 48px; }
  h1 { font-size:20px; margin:0 0 6px; letter-spacing:-.01em; }
  p.sub { margin:0 0 18px; color:var(--dim); font-size:14px; }
  .langs { display:flex; gap:8px; margin-bottom:14px; }
  .langs button { font:inherit; font-size:13px; padding:5px 12px; border-radius:999px; border:1px solid var(--line); background:#1c2027; color:var(--ink); cursor:pointer; }
  .langs button[aria-pressed="true"] { background:var(--accent); color:#06210f; border-color:transparent; font-weight:600; }
  label { display:block; font-size:13px; color:var(--dim); margin:0 0 6px; }
  textarea { width:100%; min-height:96px; font:inherit; font-size:15px; padding:10px 12px; border-radius:10px; border:1px solid var(--line); background:#1c2027; color:var(--ink); resize:vertical; }
  .row { display:flex; gap:10px; align-items:center; margin:12px 0 0; flex-wrap:wrap; }
  button.go { font:inherit; font-weight:600; padding:10px 16px; border-radius:10px; border:0; background:var(--accent); color:#06210f; cursor:pointer; }
  button.go[disabled] { opacity:.55; cursor:progress; }
  .status { font-size:13px; color:var(--dim); min-height:20px; }
  .status b { color:var(--ink); font-weight:600; }
  .card { margin-top:18px; background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:16px; }
  .draft { white-space:pre-wrap; font-size:15px; }
  .meta { margin-top:12px; padding-top:12px; border-top:1px solid var(--line); font-size:12px; color:var(--dim); font-family:ui-monospace,SFMono-Regular,Menlo,monospace; }
  .note { margin-top:14px; font-size:12px; color:var(--warn); }
  .rule { margin:0 0 8px; font-size:13px; color:var(--warn); }
  .meta, #meta { direction:ltr; unicode-bidi:isolate; text-align:left; }
  [dir="rtl"] body { text-align:right; }
  /* The brief and the draft are English even when the interface is Arabic. */
  textarea[dir="ltr"], .draft { direction:ltr; unicode-bidi:isolate; text-align:left; }
</style>
</head>
<body>
<div class="wrap">
  <div class="langs">
    <button id="en" aria-pressed="true">English</button>
    <button id="ar" aria-pressed="false">العربية</button>
  </div>
  <h1 id="h">Patent draft, live</h1>
  <p class="sub" id="s"></p>
  <label id="lb" for="brief"></label>
  <p class="rule" id="rule" hidden></p>
  <textarea id="brief" dir="ltr" placeholder=""></textarea>
  <div class="row">
    <button class="go" id="go"></button>
    <span class="status" id="status"></span>
  </div>
  <div class="card" id="card" hidden>
    <div class="draft" id="draft"></div>
    <div class="meta" id="meta"></div>
  </div>
  <p class="note" id="note"></p>
</div>
<script>
const T = {
  en: {
    h: 'Patent draft, live',
    s: 'Your brief goes to Mina Gayid patent adapter, served on Hugging Face, and comes back as patent-style prose.',
    lb: 'What is the invention?',
    ph: 'A wearable sensor housing with a resilient latch that survives field repair.',
    go: 'Draft',
    working: 'drafting, about 8 seconds...',
    waking: 'model waking up, retrying...',
    note: 'The output is a draft for a human to check. It is not a filing, not a novelty search, and not legal advice.',
    served: 'Served by',
    secs: 'round trip',
    rule: '',
    reject: '',
  },
  ar: {
    h: 'مسودة براءة، مباشرة',
    s: 'يُرسل وصفك إلى محوّل براءات مينا جيد على Hugging Face ويعود كنص بأسلوب براءات الاختراع.',
    lb: 'ما هو الاختراع؟',
    ph: 'غلاف مستشعر قابل للارتداء بمزلاج مرن يتحمل الإصلاح الميداني.',
    go: 'اكتب المسودة',
    working: 'جارٍ الكتابة، نحو ٨ ثوانٍ...',
    waking: 'النموذج يستيقظ، إعادة المحاولة...',
    note: 'الناتج مسودة يراجعها إنسان. ليست طلب تسجيل ولا بحثًا عن الجدة ولا استشارة قانونية.',
    rule: 'النموذج مدرَّب على براءات اختراع إنجليزية فقط. اكتب وصف الاختراع بالإنجليزية، وستعود المسودة بالإنجليزية.',
    reject: 'اكتب الوصف بالإنجليزية من فضلك: النموذج لا يكتب بالعربية.',
    served: 'يخدمها',
    secs: 'زمن الرحلة',
  },
};
let lang = 'en';
function apply() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('h').textContent = t.h;
  document.getElementById('s').textContent = t.s;
  document.getElementById('lb').textContent = t.lb;
  document.getElementById('brief').placeholder = t.ph;
  document.getElementById('go').textContent = t.go;
  document.getElementById('note').textContent = t.note;
  const rule = document.getElementById('rule');
  rule.textContent = t.rule || '';
  rule.hidden = !t.rule;
  document.getElementById('en').setAttribute('aria-pressed', String(lang === 'en'));
  document.getElementById('ar').setAttribute('aria-pressed', String(lang === 'ar'));
}
document.getElementById('en').onclick = function () { lang = 'en'; apply(); };
document.getElementById('ar').onclick = function () { lang = 'ar'; apply(); };
apply();

const status = document.getElementById('status');
const go = document.getElementById('go');

async function ask(brief) {
  for (let attempt = 0; attempt < 4; attempt++) {
    status.innerHTML = '<b>' + T[lang].working + '</b>';
    const res = await fetch('/api/patent-draft', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ brief: brief, max_new_tokens: 48 }),
    });
    const body = await res.json().catch(function () { return {}; });
    if (res.ok && body.draft) return body;
    if (res.status === 503 || body.state === 'waking') {
      status.innerHTML = '<b>' + T[lang].waking + '</b>';
      await new Promise(function (r) { setTimeout(r, (body.retry_after_seconds || 10) * 1000); });
      continue;
    }
    throw new Error(body.error || ('HTTP ' + res.status));
  }
  throw new Error('the model did not wake up in time');
}

const NON_LATIN = /[\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/;

go.onclick = async function () {
  const brief = document.getElementById('brief').value.trim();
  if (!brief) { document.getElementById('brief').focus(); return; }
  if (NON_LATIN.test(brief)) {
    status.innerHTML = '<b>' + T[lang].reject + '</b>';
    document.getElementById('card').hidden = true;
    return;
  }
  go.disabled = true;
  document.getElementById('card').hidden = true;
  const started = Date.now();
  try {
    const out = await ask(brief);
    document.getElementById('draft').textContent = out.draft;
    document.getElementById('meta').textContent =
      T[lang].served + ': ' + out.serving + ' · ' + T[lang].secs + ' ' + ((Date.now() - started) / 1000).toFixed(1) + ' s';
    document.getElementById('card').hidden = false;
    status.textContent = '';
  } catch (err) {
    status.innerHTML = '<b>' + String(err.message) + '</b>';
  } finally {
    go.disabled = false;
  }
};
</script>
</body>
</html>`;

export const onRequestGet = async () =>
  new Response(page, {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
