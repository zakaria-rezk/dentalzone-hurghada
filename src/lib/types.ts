import { ru } from "./i18n/ru";
import { de } from "./i18n/de";

export type Lang = "ar" | "en" | "ru" | "de";
export type L = { ar: string; en: string };
export type LArr = { ar: string[]; en: string[] };

export const LANGS: Lang[] = ["ar", "en", "ru", "de"];

/** path prefix for each language: Arabic is the default at "/" */
export const langPath = (lang: Lang) => (lang === "ar" ? "" : `/${lang}`);

export const langLabel: Record<Lang, string> = {
  ar: "العربية",
  en: "English",
  ru: "Русский",
  de: "Deutsch",
};

export const langShort: Record<Lang, string> = { ar: "ع", en: "EN", ru: "RU", de: "DE" };

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

const dicts: Record<"ru" | "de", Record<string, string>> = { ru, de };

/** Translate a bilingual string into any of the four languages. */
export function t(v: L, lang: Lang): string {
  if (lang === "ar") return v.ar;
  if (lang === "en") return v.en;
  return dicts[lang][v.en] ?? v.en;
}

/** Translate a bilingual list. */
export function ta(v: LArr, lang: Lang): string[] {
  if (lang === "ar") return v.ar;
  if (lang === "en") return v.en;
  return v.en.map((s) => dicts[lang][s] ?? s);
}

/** Translate a raw English string (used for inline copy). */
export function tx(en: string, lang: Lang): string {
  if (lang === "ar" || lang === "en") return en;
  return dicts[lang][en] ?? en;
}
