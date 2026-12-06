/**
 * Piece 2 — UI languages: English, Arabic, Spanish, German, Russian,
 * Chinese (Simplified) and Hindi.
 * Front-door strings only; the studio behind "Add details" stays English
 * (its approved copy is unchanged). Translations are plain UI strings —
 * result titles/abstracts are always shown in their original language
 * beside any translation, never replaced by it.
 */

export type Locale = "en" | "ar" | "es" | "de" | "ru" | "zh" | "hi";

export const LOCALES: Array<{ code: Locale; label: string; speechLang: string; dir: "ltr" | "rtl" }> = [
  { code: "en", label: "English", speechLang: "en-US", dir: "ltr" },
  { code: "ar", label: "العربية", speechLang: "ar-EG", dir: "rtl" },
  { code: "es", label: "Español", speechLang: "es-ES", dir: "ltr" },
  { code: "de", label: "Deutsch", speechLang: "de-DE", dir: "ltr" },
  { code: "ru", label: "Русский", speechLang: "ru-RU", dir: "ltr" },
  { code: "zh", label: "中文", speechLang: "zh-CN", dir: "ltr" },
  { code: "hi", label: "हिन्दी", speechLang: "hi-IN", dir: "ltr" },
];

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "ar" || value === "es" || value === "de" || value === "ru" || value === "zh" || value === "hi";
}

export function speechLangFor(locale: Locale): string {
  return LOCALES.find((entry) => entry.code === locale)?.speechLang ?? "en-US";
}

/** Script-based language detection for a typed query (best-effort). */
export function detectQueryLanguage(text: string): Locale | "other" {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/[\u0400-\u04FF]/.test(text)) return "ru";
  if (/[\u4E00-\u9FFF]/.test(text)) return "zh";
  if (/[\u0900-\u097F]/.test(text)) return "hi";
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
  greeting: string;
  newChat: string;
  searchChats: string;
  searchChatsPlaceholder: string;
  previousChats: string;
  noChatsYet: string;
  projects: string;
  studio: string;
  pluginsSkills: string;
  settings: string;
  account: string;
  signIn: string;
  signOut: string;
  voiceDictation: string;
  researchLab: string;
  aiDemo: string;
  clearWork: string;
  noProjectYet: string;
  language: string;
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
    greeting: "What will you invent today?",
    newChat: "New chat",
    searchChats: "Search chats",
    searchChatsPlaceholder: "Search chats…",
    previousChats: "Previous chats",
    noChatsYet: "No previous chats yet.",
    projects: "Projects",
    studio: "Innovator Studio",
    pluginsSkills: "Plugins & Skills",
    settings: "Settings",
    account: "Account",
    signIn: "Sign in",
    signOut: "Sign out",
    voiceDictation: "Voice dictation",
    researchLab: "Research lab",
    aiDemo: "AI demo",
    clearWork: "Clear unsaved work",
    noProjectYet: "No saved project yet",
    language: "Language",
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
    greeting: "ماذا ستبتكر اليوم؟",
    newChat: "محادثة جديدة",
    searchChats: "بحث في المحادثات",
    searchChatsPlaceholder: "ابحث في المحادثات…",
    previousChats: "المحادثات السابقة",
    noChatsYet: "لا توجد محادثات سابقة بعد.",
    projects: "المشاريع",
    studio: "استوديو Innovator",
    pluginsSkills: "الإضافات والمهارات",
    settings: "الإعدادات",
    account: "الحساب",
    signIn: "تسجيل الدخول",
    signOut: "تسجيل الخروج",
    voiceDictation: "الإملاء الصوتي",
    researchLab: "مختبر البحث",
    aiDemo: "عرض الذكاء الاصطناعي",
    clearWork: "مسح العمل غير المحفوظ",
    noProjectYet: "لا يوجد مشروع محفوظ بعد",
    language: "اللغة",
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
    greeting: "¿Qué inventarás hoy?",
    newChat: "Nuevo chat",
    searchChats: "Buscar chats",
    searchChatsPlaceholder: "Buscar chats…",
    previousChats: "Chats anteriores",
    noChatsYet: "Aún no hay chats anteriores.",
    projects: "Proyectos",
    studio: "Estudio Innovator",
    pluginsSkills: "Complementos y habilidades",
    settings: "Ajustes",
    account: "Cuenta",
    signIn: "Iniciar sesión",
    signOut: "Cerrar sesión",
    voiceDictation: "Dictado por voz",
    researchLab: "Laboratorio de investigación",
    aiDemo: "Demo de IA",
    clearWork: "Borrar trabajo sin guardar",
    noProjectYet: "Aún no hay proyecto guardado",
    language: "Idioma",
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
    greeting: "Was wirst du heute erfinden?",
    newChat: "Neuer Chat",
    searchChats: "Chats durchsuchen",
    searchChatsPlaceholder: "Chats durchsuchen…",
    previousChats: "Frühere Chats",
    noChatsYet: "Noch keine früheren Chats.",
    projects: "Projekte",
    studio: "Innovator Studio",
    pluginsSkills: "Plugins & Skills",
    settings: "Einstellungen",
    account: "Konto",
    signIn: "Anmelden",
    signOut: "Abmelden",
    voiceDictation: "Sprachdiktat",
    researchLab: "Forschungslabor",
    aiDemo: "KI-Demo",
    clearWork: "Ungespeicherte Arbeit löschen",
    noProjectYet: "Noch kein Projekt gespeichert",
    language: "Sprache",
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
    greeting: "Что вы изобретёте сегодня?",
    newChat: "Новый чат",
    searchChats: "Поиск по чатам",
    searchChatsPlaceholder: "Поиск по чатам…",
    previousChats: "Предыдущие чаты",
    noChatsYet: "Предыдущих чатов пока нет.",
    projects: "Проекты",
    studio: "Студия Innovator",
    pluginsSkills: "Плагины и навыки",
    settings: "Настройки",
    account: "Аккаунт",
    signIn: "Войти",
    signOut: "Выйти",
    voiceDictation: "Голосовой ввод",
    researchLab: "Исследовательская лаборатория",
    aiDemo: "Демо ИИ",
    clearWork: "Очистить несохранённую работу",
    noProjectYet: "Сохранённых проектов пока нет",
    language: "Язык",
  },
  zh: {
    placeholder: "描述一个你遇到的问题或想法",
    send: "搜索",
    listening: "正在聆听…点按麦克风停止",
    tapToStop: "停止聆听",
    micUnsupported: "此浏览器不支持语音输入——请直接输入。",
    micLabel: "语音输入",
    searchHint: "一句话就够了——专利和研究论文，都在这里。",
    searching: "正在搜索专利和论文…",
    papers: "论文",
    patents: "专利",
    noResults: "暂未找到记录。换个词试试。",
    sourceFailed: "部分来源不可用——以下结果不完整。",
    openSource: "打开来源 ↗",
    studioToggle: "工作室——添加详情",
    studioNote: "构思、连接、挑战与测试——完整的循证工作室。",
    enterIdea: "请先描述你的想法。一句粗略的话就够了。",
    resultsFor: "搜索结果：",
    translatedFrom: "为搜索而由原文翻译；每条结果均附原文。",
    greeting: "今天你要发明什么？",
    newChat: "新建对话",
    searchChats: "搜索对话",
    searchChatsPlaceholder: "搜索对话…",
    previousChats: "历史对话",
    noChatsYet: "暂无历史对话。",
    projects: "项目",
    studio: "Innovator 工作室",
    pluginsSkills: "插件与技能",
    settings: "设置",
    account: "账户",
    signIn: "登录",
    signOut: "退出登录",
    voiceDictation: "语音输入",
    researchLab: "研究实验室",
    aiDemo: "AI 演示",
    clearWork: "清除未保存的工作",
    noProjectYet: "暂无已保存的项目",
    language: "语言",
  },
  hi: {
    placeholder: "अपनी कोई समस्या या विचार बताइए",
    send: "खोजें",
    listening: "सुन रहा हूँ… रोकने के लिए माइक पर टैप करें",
    tapToStop: "सुनना बंद करें",
    micUnsupported: "इस ब्राउज़र में वॉइस इनपुट समर्थित नहीं है — टाइप करके लिखें।",
    micLabel: "आवाज़ से लिखें",
    searchHint: "एक वाक्य ही काफी है — पेटेंट और शोध पत्र, एक ही जगह।",
    searching: "पेटेंट और शोध पत्र खोजे जा रहे हैं…",
    papers: "शोध पत्र",
    patents: "पेटेंट",
    noResults: "अभी कोई परिणाम नहीं मिला। अलग शब्द आज़माएँ।",
    sourceFailed: "कुछ स्रोत उपलब्ध नहीं थे — नीचे दिए परिणाम आंशिक हैं।",
    openSource: "स्रोत खोलें ↗",
    studioToggle: "स्टूडियो — विवरण जोड़ें",
    studioNote: "रूपरेखा, सेतु, चुनौती और परीक्षण — पूर्ण साक्ष्य-आधारित स्टूडियो।",
    enterIdea: "पहले अपना विचार बताइए। एक मोटा-सा वाक्य भी काफी है।",
    resultsFor: "परिणाम:",
    translatedFrom: "खोज के लिए मूल पाठ से अनुवाद किया गया है; हर परिणाम के साथ मूल पाठ दिखाया जाता है।",
    greeting: "आज आप क्या आविष्कार करेंगे?",
    newChat: "नई चैट",
    searchChats: "चैट खोजें",
    searchChatsPlaceholder: "चैट खोजें…",
    previousChats: "पिछली चैट",
    noChatsYet: "अभी कोई पिछली चैट नहीं है।",
    projects: "प्रोजेक्ट",
    studio: "Innovator स्टूडियो",
    pluginsSkills: "प्लगइन और कौशल",
    settings: "सेटिंग्स",
    account: "खाता",
    signIn: "साइन इन करें",
    signOut: "साइन आउट करें",
    voiceDictation: "वॉइस डिक्टेशन",
    researchLab: "शोध प्रयोगशाला",
    aiDemo: "AI डेमो",
    clearWork: "असहेजा काम हटाएँ",
    noProjectYet: "अभी कोई प्रोजेक्ट सहेजा नहीं गया",
    language: "भाषा",
  },
};

export function stringsFor(locale: Locale): Strings {
  return STRINGS[locale];
}

export const designCopy = {
  en: { idea: "Describe a problem or an idea", dictate: "Dictate", evidence: "Add to evidence", designs: "View designs", gallery: "Designs", details: "Build details", edit: "Edit this design", previous: "Previous version", export: "Export invention file", preview: "Export preview", retry: "Retry", unavailable: "This source is unavailable. Try again.", back: "Back to results" },
  ar: { idea: "صِف مشكلة أو فكرة", dictate: "إملاء", evidence: "أضف للأدلة", designs: "اعرض التصاميم", gallery: "التصاميم", details: "تفاصيل البناء", edit: "عدّل التصميم", previous: "الإصدار السابق", export: "صدّر ملف الاختراع", preview: "معاينة التصدير", retry: "أعد المحاولة", unavailable: "هذا المصدر غير متاح. أعد المحاولة.", back: "العودة إلى النتائج" },
  es: { idea: "Describe un problema o una idea", dictate: "Dictar", evidence: "Añadir a las pruebas", designs: "Ver diseños", gallery: "Diseños", details: "Detalles de montaje", edit: "Editar este diseño", previous: "Versión anterior", export: "Exportar archivo de invención", preview: "Vista previa de exportación", retry: "Reintentar", unavailable: "Esta fuente no está disponible. Inténtalo de nuevo.", back: "Volver a los resultados" },
  de: { idea: "Beschreibe ein Problem oder eine Idee", dictate: "Diktieren", evidence: "Als Beleg hinzufügen", designs: "Entwürfe ansehen", gallery: "Entwürfe", details: "Montagedetails", edit: "Diesen Entwurf bearbeiten", previous: "Vorherige Version", export: "Erfindungsdatei exportieren", preview: "Exportvorschau", retry: "Erneut versuchen", unavailable: "Diese Quelle ist nicht verfügbar. Versuche es erneut.", back: "Zurück zu den Ergebnissen" },
  ru: { idea: "Опишите проблему или идею", dictate: "Диктовать", evidence: "Добавить к доказательствам", designs: "Смотреть проекты", gallery: "Проекты", details: "Детали сборки", edit: "Изменить проект", previous: "Предыдущая версия", export: "Экспорт файла изобретения", preview: "Предпросмотр экспорта", retry: "Повторить", unavailable: "Источник недоступен. Попробуйте ещё раз.", back: "Вернуться к результатам" },
  zh: { idea: "描述一个问题或想法", dictate: "语音输入", evidence: "加入证据", designs: "查看设计", gallery: "设计", details: "组装详情", edit: "编辑此设计", previous: "上一版本", export: "导出发明文件", preview: "导出预览", retry: "重试", unavailable: "此来源暂不可用。请重试。", back: "返回结果" },
  hi: { idea: "किसी समस्या या विचार का वर्णन करें", dictate: "बोलकर लिखें", evidence: "साक्ष्य में जोड़ें", designs: "डिज़ाइन देखें", gallery: "डिज़ाइन", details: "निर्माण का विवरण", edit: "इस डिज़ाइन को संपादित करें", previous: "पिछला संस्करण", export: "आविष्कार फ़ाइल निर्यात करें", preview: "निर्यात पूर्वावलोकन", retry: "फिर कोशिश करें", unavailable: "यह स्रोत उपलब्ध नहीं है। फिर कोशिश करें।", back: "परिणामों पर लौटें" },
} satisfies Record<Locale, Record<"idea" | "dictate" | "evidence" | "designs" | "gallery" | "details" | "edit" | "previous" | "export" | "preview" | "retry" | "unavailable" | "back", string>>;

export const buildCopy = {
  en: ["Working principle", "Parts and proposed materials", "Assembly", "Assumptions and tests", "Selected references inform the research context. The geometry and dimensions are proposed.", "Check access and flow with clean water before relying on the concept.", "Settling chamber", "Removable screen", "First-flush diverter", "Tank", "Screen housing", "Diverter pipe", "Cleanout", "Screen", "Cleanout cap", "Plastic", "Metal mesh", "Fit part 2 to part 1."],
  ar: ["مبدأ العمل", "الأجزاء والمواد المقترحة", "التجميع", "الافتراضات والاختبارات", "المراجع المختارة توفر سياق البحث. الشكل والأبعاد مقترحة.", "اختبر سهولة الوصول والتدفق بمياه نظيفة قبل الاعتماد على التصور.", "حجرة ترسيب", "مصفاة قابلة للإزالة", "محوّل الدفعة الأولى", "خزان", "حاوية المصفاة", "أنبوب التحويل", "فتحة التنظيف", "مصفاة", "غطاء التنظيف", "بلاستيك", "شبكة معدنية", "ركّب الجزء ٢ على الجزء ١."],
  es: ["Principio de funcionamiento", "Piezas y materiales propuestos", "Montaje", "Supuestos y pruebas", "Las referencias aportan contexto. La geometría y las dimensiones son propuestas.", "Comprueba el acceso y el caudal con agua limpia.", "Cámara de decantación", "Filtro extraíble", "Desviador de primera descarga", "Depósito", "Carcasa", "Tubo desviador", "Registro de limpieza", "Filtro", "Tapa de limpieza", "Plástico", "Malla metálica", "Monta la pieza 2 sobre la pieza 1."],
  de: ["Funktionsprinzip", "Bauteile und vorgeschlagene Materialien", "Montage", "Annahmen und Tests", "Die Quellen liefern Forschungskontext. Geometrie und Maße sind Vorschläge.", "Zugang und Durchfluss mit sauberem Wasser prüfen.", "Absetzkammer", "Herausnehmbares Sieb", "Erstwasserabscheider", "Behälter", "Siebgehäuse", "Abscheiderrohr", "Reinigungsöffnung", "Sieb", "Reinigungsdeckel", "Kunststoff", "Metallgewebe", "Teil 2 an Teil 1 montieren."],
  ru: ["Принцип работы", "Детали и предлагаемые материалы", "Сборка", "Допущения и испытания", "Источники дают контекст исследования. Геометрия и размеры предложены.", "Проверьте доступ и поток на чистой воде.", "Камера отстаивания", "Съёмная сетка", "Отвод первого стока", "Бак", "Корпус фильтра", "Отводная труба", "Отверстие для очистки", "Сетка", "Крышка для очистки", "Пластик", "Металлическая сетка", "Установите деталь 2 на деталь 1."],
  zh: ["工作原理", "零件与建议材料", "组装", "假设与测试", "所选资料提供研究背景。几何形状和尺寸均为建议。", "使用清水检查可达性和流量。", "沉降室", "可拆卸滤网", "初期雨水分流器", "水箱", "滤网外壳", "分流管", "清洁口", "滤网", "清洁盖", "塑料", "金属网", "将零件 2 安装到零件 1。"],
  hi: ["कार्य सिद्धांत", "भाग और प्रस्तावित सामग्री", "संयोजन", "मान्यताएँ और परीक्षण", "चुने हुए संदर्भ शोध का संदर्भ देते हैं। आकार और माप प्रस्तावित हैं।", "साफ़ पानी से पहुँच और बहाव जाँचें।", "अवसादन कक्ष", "निकालने योग्य छलनी", "पहले बहाव का डायवर्टर", "टंकी", "छलनी का आवरण", "डायवर्टर पाइप", "सफाई का छेद", "छलनी", "सफाई का ढक्कन", "प्लास्टिक", "धातु की जाली", "भाग 2 को भाग 1 पर लगाएँ।"],
} as const satisfies Record<Locale, readonly string[]>;

export const rainwaterCopy = {
  en: ["Public rainwater example · simulated designs", "Hold runoff in a chamber so sediment can settle.", "Pass runoff through a removable screen to catch debris.", "Divert the first runoff into a separate vertical chamber."],
  ar: ["مثال عام لحصاد مياه الأمطار · تصاميم محاكاة", "احتفظ بالمياه في حجرة حتى تترسب الشوائب.", "مرّر المياه عبر مصفاة قابلة للإزالة لحجز الشوائب.", "حوّل الدفعة الأولى إلى حجرة رأسية منفصلة."],
  es: ["Ejemplo público de agua de lluvia · diseños simulados", "Retén el agua en una cámara para que se depositen los sedimentos.", "Pasa el agua por un filtro extraíble para retener residuos.", "Desvía el primer flujo a una cámara vertical separada."],
  de: ["Öffentliches Regenwasserbeispiel · simulierte Entwürfe", "Wasser in einer Kammer sammeln, damit Sedimente absinken.", "Wasser zum Abfangen von Schmutz durch ein herausnehmbares Sieb leiten.", "Den ersten Abfluss in eine separate vertikale Kammer leiten."],
  ru: ["Публичный пример сбора дождевой воды · имитация проектов", "Удерживайте воду в камере, чтобы осадок опустился.", "Пропускайте воду через съёмную сетку для сбора мусора.", "Направьте первый сток в отдельную вертикальную камеру."],
  zh: ["公开雨水收集示例 · 模拟设计", "将雨水暂存在沉降室，让泥沙沉淀。", "让雨水流过可拆卸滤网以拦截杂物。", "把初期雨水导入独立的竖直腔室。"],
  hi: ["वर्षा जल का सार्वजनिक उदाहरण · सिम्युलेटेड डिज़ाइन", "पानी को एक कक्ष में रोकें ताकि तलछट बैठ सके।", "मलबा रोकने के लिए पानी को निकालने योग्य छलनी से गुज़ारें।", "पहले बहाव को अलग ऊर्ध्वाधर कक्ष में मोड़ें।"],
} as const satisfies Record<Locale, readonly [string, string, string, string]>;
