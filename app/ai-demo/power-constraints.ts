/** A deliberately narrow brief-vs-candidate check. It is not a general validator. */
export type PowerConstraint = "no_electricity" | "no_battery" | "no_electronics";

const BRIEF: Record<PowerConstraint, RegExp> = {
  no_electricity: /\b(?:no|without|zero)\s+(?:any\s+)?(?:electricity|electrical power|electric power)\b|\b(?:no|without)\s+(?:a power source|any power source)\b|(?:من غير|بدون|بلا|مفيش)\s+(?:كهرباء|كهربا)/iu,
  no_battery: /\b(?:no|without)\s+(?:any\s+|a\s+)?batter(?:y|ies)\b|\bbattery[- ]free\b|(?:من غير|بدون|بلا|مفيش)\s+بطار(?:يه|يات)/iu,
  no_electronics: /\b(?:no|without|zero)\s+(?:any\s+)?(?:electronics|electronic components)\b|(?:من غير|بدون|بلا|مفيش)\s+الكترونيات/iu,
};

const BATTERY = /\bbatter(?:y|ies)\b|بطار(?:يه|يات)/giu;
const ELECTRONICS = /\b(?:electronic(?:s)?|microcontrollers?|arduino|leds?|electronic sensors?|usb|piezoelectric|reed switches?)\b|الكتروني(?:ه|ات)?|ليد|اردوينو/giu;
const POWER = /\b(?:electric(?:al)?\s+(?:motor|actuator|current|circuit|power)|electricity|electric(?:ally)?[- ]powered|servo(?:motor)?s?|solenoids?|solar[- ](?:powered|panels?|cells?)|photovoltaic(?:s)?|mains(?:[- ]powered)?|grid[- ]power|wall outlet|electric generators?)\b|(?:كهرباء|كهربا|كهربائي(?:ه)?|الواح شمسيه|لوح شمسي)/giu;

function normalize(s: string) {
  return s.normalize("NFKC").toLowerCase().replace(/[\u0640\u064b-\u065f]/gu, "").replace(/[أإآ]/gu,"ا").replace(/ة/gu,"ه");
}

/** Only an explicit exclusion tied directly to this occurrence is accepted. */
function explicitlyExcluded(text: string, start: number, end: number) {
  const before = text.slice(Math.max(0,start-70),start);
  const after = text.slice(end,end+45);
  if (/^[- ]free\b|^\s+(?:is|are)\s+(?:not required|not needed|unnecessary)\b/u.test(after)) return true;
  return /(?:\b(?:no|without|without using|no need for|does not (?:use|need|require)|do not (?:use|include)|instead of)\s+(?:(?:any|the|a|an)\s+)?|(?:من غير|بدون|بلا|مفيش)\s+)$/iu.test(before);
}

function positiveMention(s: string, pattern: RegExp) {
  return [...s.matchAll(pattern)].some(m => !explicitlyExcluded(s,m.index,m.index+m[0].length));
}

export function unmetPowerConstraints(brief: string, candidate: string): PowerConstraint[] {
  const input = normalize(brief), output = normalize(candidate);
  return (Object.keys(BRIEF) as PowerConstraint[]).filter(key => {
    if (!BRIEF[key].test(input)) return false;
    if (key === "no_battery") return positiveMention(output,BATTERY);
    if (key === "no_electronics") return positiveMention(output,ELECTRONICS) || positiveMention(output,BATTERY);
    return positiveMention(output,POWER) || positiveMention(output,BATTERY) || positiveMention(output,ELECTRONICS);
  });
}

export const POWER_CONSTRAINT_LABEL: Record<PowerConstraint,string> = {
  no_electricity: "no electricity",
  no_battery: "no battery",
  no_electronics: "no electronics",
};
