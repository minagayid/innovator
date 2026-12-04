import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";
import { LOCALES, stringsFor } from "../app/lib/i18n.ts";

const LOCALE_CODES = ["en", "ar", "es", "de", "ru"];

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

test("sidebar strings exist in all five languages", () => {
  assert.equal(LOCALES.length, 5);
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
