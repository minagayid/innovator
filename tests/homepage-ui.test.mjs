import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { LOCALES, stringsFor } from "../app/lib/i18n.ts";

const LOCALE_CODES = ["en", "ar", "es", "de", "ru", "zh", "hi"];

test("homepage is a ChatGPT-style shell: sidebar, one text bar, one language dropdown", async () => {
  const [page, sidebar, logo, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/AppSidebar.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/Logo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.module.css", import.meta.url), "utf8"),
  ]);

  // Sidebar holds everything that is not the text bar.
  assert.match(page, /AppSidebar/);
  assert.match(sidebar, /newChat/);
  assert.match(sidebar, /previousChats/);
  assert.match(sidebar, /projects/);
  assert.match(sidebar, /pluginsSkills/);
  assert.match(sidebar, /settings/);
  assert.match(sidebar, /signIn/);
  assert.match(sidebar, /onOpenStudio/);
  assert.match(sidebar, /onSelectChat/);

  // Languages: one scrollable dropdown button, never five buttons in a row.
  assert.match(sidebar, /langDropdown/);
  assert.match(sidebar, /langMenu/);
  assert.match(sidebar, /LOCALES\.map/);
  assert.doesNotMatch(page, /localeBar/);
  assert.doesNotMatch(page, /localeButton/);

  // First screen is minimal: one greeting line, the text bar, no hero text.
  assert.match(page, /frontDoorCenter/);
  assert.match(page, /t\.greeting/);
  assert.doesNotMatch(page, /frontDoorTitle/);
  // The big hero line survives only inside the studio (hidden on first load).
  assert.equal((page.match(/Turn a hard problem into a/g) || []).length, 1);

  // Text bar hero: placeholder + mic inside it, voice dictation kept.
  assert.match(page, /front-door-input/);
  assert.match(page, /toggleVoice/);
  assert.match(page, /micButton/);

  // Final logo: design C (hexagon, patent fold + rising spark, indigo/violet),
  // chosen by Mina 2026-12-04. Mark is embedded in Logo.tsx as a data URI;
  // favicon embeds the same mark.
  assert.match(logo, /FINAL LOGO/);
  assert.match(logo, /data:image\/png;base64/);
  assert.match(logo, /Innovator/);
  assert.match(page, /Logo/);
  await access(new URL("../public/favicon.svg", import.meta.url));
  const favicon = await readFile(new URL("../public/favicon.svg", import.meta.url), "utf8");
  assert.match(favicon, /data:image\/png;base64/);

  // Studio stays intact behind the sidebar link (existing contracts).
  assert.match(page, /Stage 01 · Frame/);
  assert.match(page, /Stage 04 · Test/);

  // CSS: sidebar layout, collapsible on mobile, scrollable language menu.
  assert.match(css, /\.sidebar/);
  assert.match(css, /\.langMenu/);
  assert.match(css, /max-height: 232px/);
  assert.match(css, /\.frontDoorCenter/);
  assert.match(css, /@media \(max-width: 860px\)/);
});

test("sidebar strings exist in all seven languages", () => {
  assert.equal(LOCALES.length, 7);
  for (const code of LOCALE_CODES) {
    const t = stringsFor(code);
    for (const key of [
      "greeting", "newChat", "searchChats", "previousChats", "noChatsYet",
      "projects", "studio", "pluginsSkills", "settings", "account",
      "signIn", "signOut", "voiceDictation", "researchLab", "aiDemo",
      "clearWork", "noProjectYet", "language", "placeholder",
    ]) {
      assert.ok(t[key] && t[key].length > 0, `${code}.${key} must be a non-empty string`);
    }
  }
  assert.equal(stringsFor("en").placeholder, "Describe an issue or an idea you have");
});

test("Chinese and Hindi are fully translated — no English fallback", () => {
  // Every key in the Strings type must exist for zh and hi and must not
  // be the English text (the type system enforces presence; this test
  // enforces that the value is a real translation, not a copy of en).
  const enKeys = Object.keys(stringsFor("en"));
  assert.ok(enKeys.length > 30, `expected 30+ UI keys, got ${enKeys.length}`);
  for (const code of ["zh", "hi"]) {
    const t = stringsFor(code);
    for (const key of enKeys) {
      assert.ok(t[key] && t[key].length > 0, `${code}.${key} must be a non-empty string`);
      assert.notEqual(t[key], stringsFor("en")[key], `${code}.${key} must not fall back to English`);
    }
  }
  assert.equal(stringsFor("zh").greeting, "今天你要发明什么？");
  assert.equal(stringsFor("hi").greeting, "आज आप क्या आविष्कार करेंगे?");
  assert.equal(stringsFor("zh").placeholder, "描述一个你遇到的问题或想法");
  assert.equal(stringsFor("hi").placeholder, "अपनी कोई समस्या या विचार बताइए");
  assert.equal(stringsFor("zh").send, "搜索");
  assert.equal(stringsFor("hi").send, "खोजें");
  assert.equal(stringsFor("zh").newChat, "新建对话");
  assert.equal(stringsFor("hi").newChat, "नई चैट");
  assert.equal(stringsFor("zh").studio, "Innovator 工作室");
  assert.equal(stringsFor("hi").studio, "Innovator स्टूडियो");
  // The dropdown lists all seven languages.
  assert.deepEqual(LOCALES.map((entry) => entry.code), ["en", "ar", "es", "de", "ru", "zh", "hi"]);
  assert.deepEqual(LOCALES.map((entry) => entry.label), ["English", "العربية", "Español", "Deutsch", "Русский", "中文", "हिन्दी"]);
  assert.equal(LOCALES.find((entry) => entry.code === "zh").speechLang, "zh-CN");
  assert.equal(LOCALES.find((entry) => entry.code === "hi").speechLang, "hi-IN");
});

test("mobile layout: sidebar closed by default, content full width, no squeeze", async () => {
  const [page, css, globals] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.module.css", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  // Sidebar starts closed on every load (state default false).
  assert.match(page, /const \[sidebarOpen, setSidebarOpen\] = useState\(false\)/);

  // The 860px block must stack the shell vertically: the topbar is a
  // full-width bar on top, never a full-height flex column item on the
  // left (that was the bug in Mina's phone screenshot — the shell is a
  // row flexbox, and a display:flex topbar became a left strip that
  // squeezed the content into the right half).
  const mobileBlock = css.slice(css.indexOf("@media (max-width: 860px)"));
  assert.match(mobileBlock, /\.shell\s*\{\s*flex-direction: column;/);
  assert.match(mobileBlock, /\.topbar\s*\{[^}]*width: 100%;/);

  // Closed sidebar must not occupy layout space at all; open it is a
  // fixed overlay over the content with the backdrop beneath it.
  assert.match(mobileBlock, /\.sidebar\s*\{[^}]*display: none;/);
  assert.match(mobileBlock, /\.sidebarOpen\s*\{\s*display: flex; transform: translateX\(0\);/);

  // Greeting fits on one or two lines on a phone, never one word per line.
  assert.match(mobileBlock, /\.greeting\s*\{[^}]*font-size: clamp\(22px, 6\.8vw, 28px\)/);

  // Composer is full width on mobile; input never shrinks below usable.
  assert.match(mobileBlock, /\.composer\s*\{\s*width: 100%;/);
  assert.match(mobileBlock, /\.composerBox\s*\{\s*min-width: 0;/);

  // No horizontal overflow anywhere on mobile.
  assert.match(globals, /overflow-x: clip;/);
});

test("AI consent is explicit, shown before any external call, and remembered only for the session", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");

  // The gateway is never called with consent hardcoded in code: both call
  // sites send the boolean that came back from the confirm dialog.
  assert.doesNotMatch(page, /consent: true/);
  assert.match(page, /body: JSON\.stringify\(\{ project: "innovator", consent, groqConsent, input \}\)/);

  assert.equal((page.match(/const groqConsent = window\.confirm/g) || []).length, 2);
  // Both dialogs name the destination and the exact payload categories.
  assert.match(page, /Send your category, problem, follow-up answers, target users, existing approaches, constraints and success criteria to Cloudflare Workers AI through project-ai-gateway\.minagayid\.workers\.dev/);
  assert.match(page, /Send the first 500 characters of your search query to Cloudflare Workers AI through project-ai-gateway\.minagayid\.workers\.dev for translation\? Cancel to search the public indexes in the original language\./);

  // A refusal cancels without any fetch: generation returns before
  // setLoading/fetch, translation returns the original query untranslated.
  assert.match(page, /if \(!consent\) \{\s*setMessage\("Generation canceled\. Your brief is still here\."\);/);
  assert.match(page, /if \(!consent\) return \{ query: text, translated: false \};/);

  // The opt-in is remembered for this browser session only (sessionStorage,
  // never localStorage), so a demo does not re-prompt on every call — and a
  // refusal is never stored.
  assert.match(page, /innovator-ai-consent-v1/);
  assert.match(page, /sessionStorage\.getItem\(AI_CONSENT_KEY\) === "granted"/);
  assert.match(page, /sessionStorage\.setItem\(AI_CONSENT_KEY, "granted"\)/);
  assert.doesNotMatch(page, /localStorage\.(get|set)Item\(AI_CONSENT_KEY\)/);
  assert.match(page, /confirmAiSend\(/);
});

test("Studio seed says so when no verifiable references could be attached", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /No verifiable references could be attached from the source record/);
});
