"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LOCALES, stringsFor, type Locale } from "../lib/i18n";
import { Logo } from "./Logo";
import styles from "../page.module.css";

export type ChatEntry = { query: string; at: number };

type SessionUser = { id: string; email: string; displayName: string };

function LanguageDropdown({ locale, onLocaleChange }: { locale: Locale; onLocaleChange: (locale: Locale) => void }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const current = LOCALES.find((entry) => entry.code === locale) ?? LOCALES[0];

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open ]);

  return (
    <div className={styles.langDropdown} ref={menuRef}>
      <button
        type="button"
        className={styles.langButton}
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={stringsFor(locale).language}
        title={stringsFor(locale).language}
      >
        <span aria-hidden="true">🌐</span>
        <span>{current.label}</span>
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open && (
        <div className={styles.langMenu} role="listbox" aria-label={stringsFor(locale).language}>
          {LOCALES.map((entry) => (
            <button
              key={entry.code}
              type="button"
              role="option"
              aria-selected={entry.code === locale}
              className={entry.code === locale ? `${styles.langOption} ${styles.langOptionActive}` : styles.langOption}
              onClick={() => {
                onLocaleChange(entry.code);
                setOpen(false);
              }}
            >
              {entry.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type SidebarProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  user: SessionUser | null;
  sessionReady: boolean;
  open: boolean;
  onClose: () => void;
  onNewChat: () => void;
  onOpenStudio: () => void;
  chats: ChatEntry[];
  onSelectChat: (query: string) => void;
  projectTitle: string | null;
  onClearWork: () => void;
};

/**
 * ChatGPT-style left sidebar. Holds everything that is not the text bar:
 * new chat, previous chats, projects, Innovator Studio, plugins & skills,
 * settings, language, and login / account at the bottom.
 */
export function AppSidebar({
  locale,
  onLocaleChange,
  user,
  sessionReady,
  open,
  onClose,
  onNewChat,
  onOpenStudio,
  chats,
  onSelectChat,
  projectTitle,
  onClearWork,
}: SidebarProps) {
  const t = stringsFor(locale);
  const [chatFilter, setChatFilter] = useState("");
  const visibleChats = chats.filter((chat) =>
    chat.query.toLowerCase().includes(chatFilter.trim().toLowerCase()),
  );

  return (
    <>
      {open && <button type="button" className={styles.sidebarBackdrop} aria-label="Close menu" onClick={onClose} />}
      <aside className={open ? `${styles.sidebar} ${styles.sidebarOpen}` : styles.sidebar} aria-label="Innovator menu">
        <div className={styles.sidebarTop}>
          <Link className={styles.sidebarBrand} href="/" aria-label="Innovator home" onClick={onClose}>
            <Logo size={30} />
          </Link>
          <button type="button" className={styles.sidebarClose} onClick={onClose} aria-label="Close menu">
            ✕
          </button>
        </div>

        <button type="button" className={styles.sidebarNewChat} onClick={() => { onNewChat(); onClose(); }}>
          <span aria-hidden="true">＋</span> {t.newChat}
        </button>

        <div className={styles.sidebarSearch}>
          <label className={styles.visuallyHidden} htmlFor="sidebar-chat-search">{t.searchChats}</label>
          <input
            id="sidebar-chat-search"
            type="search"
            value={chatFilter}
            onChange={(event) => setChatFilter(event.target.value)}
            placeholder={t.searchChatsPlaceholder}
          />
        </div>

        <nav className={styles.sidebarNav}>
          <p className={styles.sidebarSection}>{t.previousChats}</p>
          {visibleChats.length === 0 ? (
            <p className={styles.sidebarEmpty}>{t.noChatsYet}</p>
          ) : (
            <ul className={styles.sidebarChats}>
              {visibleChats.slice(0, 20).map((chat) => (
                <li key={`${chat.at}-${chat.query}`}>
                  <button
                    type="button"
                    className={styles.sidebarChatItem}
                    title={chat.query}
                    onClick={() => { onSelectChat(chat.query); onClose(); }}
                  >
                    {chat.query}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <p className={styles.sidebarSection}>{t.projects}</p>
          <p className={styles.sidebarNote}>{projectTitle ?? t.noProjectYet}</p>

          <button type="button" className={styles.sidebarItem} onClick={() => { onOpenStudio(); onClose(); }}>
            <span aria-hidden="true">🧪</span> {t.studio}
          </button>

          <p className={styles.sidebarSection}>{t.pluginsSkills}</p>
          <ul className={styles.sidebarList}>
            <li><span aria-hidden="true">🎙️</span> {t.voiceDictation}</li>
            <li>
              <Link href="/research">🔬 {t.researchLab}</Link>
            </li>
            <li>
              <Link href="/ai-demo">✨ {t.aiDemo}</Link>
            </li>
          </ul>

          <p className={styles.sidebarSection}>{t.settings}</p>
          <button type="button" className={styles.sidebarItem} onClick={onClearWork}>
            <span aria-hidden="true">🗑️</span> {t.clearWork}
          </button>
        </nav>

        <div className={styles.sidebarFooter}>
          <LanguageDropdown locale={locale} onLocaleChange={onLocaleChange} />
          <div className={styles.sidebarAccount} aria-label={t.account}>
            {sessionReady && user ? (
              <>
                <span className={styles.userChip}>{user.displayName}</span>
                <Link href="/api/auth/logout?return_to=%2F">{t.signOut}</Link>
              </>
            ) : (
              <>{sessionReady ? <Link className={styles.signInCta} href="/login">{t.signIn}</Link> : "…"}</>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
