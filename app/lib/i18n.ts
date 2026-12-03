/**
 * Piece 2 — UI languages: English, Arabic, Spanish, German, Russian.
 * Front-door strings only; the studio behind "Add details" stays English
 * (its approved copy is unchanged). Translations are plain UI strings —
 * result titles/abstracts are always shown in their original language
 * beside any translation, never replaced by it.
 */

export type Locale = "en" | "ar" | "es" | "de" | "ru";

export const LOCALES: Array<{ code: Locale; label: string; speechLang: string; dir: "ltr" | "rtl" }> = [
  { code: "en", label: "English", speechLang: "en-US", dir: "ltr" },
  { code: "ar", label: "العربية", speechLang: "ar-EG", dir: "rtl" },
  { code: "es", label: "Español", speechLang: "es-ES", dir: "ltr" },
  { code: "de", label: "Deutsch", speechLang: "de-DE", dir: "ltr" },
  { code: "ru", label: "Русский", speechLang: "ru-RU", dir: "ltr" },
];

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "ar" || value === "es" || value === "de" || value === "ru";
}

export function speechLangFor(locale: Locale): string {
  return LOCALES.find((entry) => entry.code === locale)?.speechLang ?? "en-US";
}

/** Script-based language detection for a typed query (best-effort). */
export function detectQueryLanguage(text: string): Locale | "other" {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[\u0400-\u04FF]/.test(text)) return "ru";
  if (/[äöüÄÖÜß]/.test(text)) return "de";
  if (/[áéíóúñÁÉÍÓÚÑ¿¡]/.test(text)) return "es";
  return "other";
}

type Strings = {
  placeholder: string;
  send: string;
  listening: string;
  tapToStop: string;
  micUnsupported: string;
  micLabel: string;
  searchHint: string;
  searching: string;
  papers: string;
  patents: string;
  noResults: string;
  sourceFailed: string;
  openSource: string;
  studioToggle: string;
  studioNote: string;
  enterIdea: string;
  resultsFor: string;
  translatedFrom: string;
};

export const STRINGS: Record<Locale, Strings> = {
  en: {
    placeholder: "Describe an issue or an idea you have",
    send: "Search",
    listening: "Listening… tap the mic to stop",
    tapToStop: "Stop listening",
    micUnsupported: "Voice input is not supported in this browser — type instead.",
    micLabel: "Dictate with your voice",
    searchHint: "One sentence is enough — patents and research papers, in one place.",
    searching: "Searching patents and papers…",
    papers: "Papers",
    patents: "Patents",
    noResults: "No records found yet. Try different words.",
    sourceFailed: "Some sources were unavailable — results below are partial.",
    openSource: "Open source ↗",
    studioToggle: "Studio — Add details",
    studioNote: "Frame, bridge, challenge and test — the full evidence-first studio.",
    enterIdea: "Describe your idea first. Even one rough sentence is enough.",
    resultsFor: "Results for",
    translatedFrom: "Translated from the original for search; original text is shown with each result.",
  },
  ar: {
    placeholder: "صِف مشكلة أو فكرة لديك",
    send: "ابحث",
    listening: "أستمع الآن… اضغط على الميكروفون للإيقاف",
    tapToStop: "إيقاف الاستماع",
    micUnsupported: "الإدخال الصوتي غير مدعوم في هذا المتصفح — اكتب بدلًا من ذلك.",
    micLabel: "إملاء صوتي",
    searchHint: "جملة واحدة تكفي — البراءات والأبحاث في مكان واحد.",
    searching: "جارٍ البحث في البراءات والأبحاث…",
    papers: "الأبحاث",
    patents: "البراءات",
    noResults: "لم يتم العثور على نتائج بعد. جرّب كلمات مختلفة.",
    sourceFailed: "بعض المصادر غير متاحة — النتائج أدناه جزئية.",
    openSource: "فتح المصدر ↗",
    studioToggle: "الاستوديو — إضافة تفاصيل",
    studioNote: "التأطير والربط والتحدي والاختبار — الاستوديو الكامل القائم على الأدلة.",
    enterIdea: "صِف فكرتك أولًا. جملة واحدة تقريبية تكفي.",
    resultsFor: "نتائج عن",
    translatedFrom: "تمت الترجمة من النص الأصلي لأغراض البحث؛ ويظهر النص الأصلي مع كل نتيجة.",
  },
  es: {
    placeholder: "Describe un problema o una idea que tengas",
    send: "Buscar",
    listening: "Escuchando… toca el micrófono para parar",
    tapToStop: "Dejar de escuchar",
    micUnsupported: "La entrada de voz no es compatible con este navegador; escribe en su lugar.",
    micLabel: "Dictar con tu voz",
    searchHint: "Una frase basta: patentes y artículos en un solo lugar.",
    searching: "Buscando patentes y artículos…",
    papers: "Artículos",
    patents: "Patentes",
    noResults: "Aún no hay resultados. Prueba con otras palabras.",
    sourceFailed: "Algunas fuentes no estaban disponibles; los resultados son parciales.",
    openSource: "Abrir fuente ↗",
    studioToggle: "Estudio — Añadir detalles",
    studioNote: "Encuadre, puente, desafío y prueba: el estudio completo basado en evidencia.",
    enterIdea: "Describe primero tu idea. Una frase aproximada basta.",
    resultsFor: "Resultados de",
    translatedFrom: "Traducido del original para la búsqueda; el texto original se muestra con cada resultado.",
  },
  de: {
    placeholder: "Beschreibe ein Problem oder eine Idee, die du hast",
    send: "Suchen",
    listening: "Hört zu… tippe auf das Mikrofon, um zu stoppen",
    tapToStop: "Aufhören zuzuhören",
    micUnsupported: "Spracheingabe wird in diesem Browser nicht unterstützt — bitte tippen.",
    micLabel: "Per Sprache diktieren",
    searchHint: "Ein Satz genügt — Patente und Forschungsarbeiten an einem Ort.",
    searching: "Patente und Artikel werden gesucht…",
    papers: "Artikel",
    patents: "Patente",
    noResults: "Noch keine Ergebnisse. Versuche andere Wörter.",
    sourceFailed: "Einige Quellen waren nicht verfügbar — die Ergebnisse sind unvollständig.",
    openSource: "Quelle öffnen ↗",
    studioToggle: "Studio — Details hinzufügen",
    studioNote: "Rahmen, Brücke, Herausforderung und Test — das vollständige evidenzbasierte Studio.",
    enterIdea: "Beschreibe zuerst deine Idee. Ein grober Satz genügt.",
    resultsFor: "Ergebnisse für",
    translatedFrom: "Für die Suche aus dem Original übersetzt; der Originaltext steht bei jedem Ergebnis.",
  },
  ru: {
    placeholder: "Опишите проблему или идею, которая у вас есть",
    send: "Найти",
    listening: "Слушаю… нажмите на микрофон, чтобы остановить",
    tapToStop: "Остановить прослушивание",
    micUnsupported: "Голосовой ввод не поддерживается в этом браузере — введите текст.",
    micLabel: "Надиктовать голосом",
    searchHint: "Достаточно одного предложения — патенты и научные статьи в одном месте.",
    searching: "Идёт поиск патентов и статей…",
    papers: "Статьи",
    patents: "Патенты",
    noResults: "Пока ничего не найдено. Попробуйте другие слова.",
    sourceFailed: "Некоторые источники недоступны — результаты ниже частичные.",
    openSource: "Открыть источник ↗",
    studioToggle: "Студия — добавить детали",
    studioNote: "Формулировка, мост, проверка и тест — полная студия, основанная на доказательствах.",
    enterIdea: "Сначала опишите идею. Достаточно одного примерного предложения.",
    resultsFor: "Результаты по запросу",
    translatedFrom: "Переведено с оригинала для поиска; оригинальный текст показан у каждого результата.",
  },
};

export function stringsFor(locale: Locale): Strings {
  return STRINGS[locale];
}
