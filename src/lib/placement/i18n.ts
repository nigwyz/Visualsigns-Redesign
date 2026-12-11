import rawI18n from "@/data/i18n.json";
import type { UiLanguage } from "@/types/placement";

type Dict = Record<string, string>;

const I18N = rawI18n as unknown as Record<UiLanguage, Dict>;

export const UI_LANGS: UiLanguage[] = ["ar", "fr", "en"];

export function isRtl(lang: UiLanguage): boolean {
  return lang === "ar";
}

export function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}

/**
 * Mirrors the source resolver: formal variants (`key~f`) win when the school
 * uses the formal edition, then the selected language, then Arabic, then the key.
 */
export function translate(
  lang: UiLanguage,
  formal: boolean,
  key: string,
  vars?: Record<string, string | number>,
): string {
  const selected = I18N[lang] ?? {};
  const arabic = I18N.ar ?? {};
  let value: string | undefined;
  if (formal) value = selected[`${key}~f`];
  if (value == null) value = selected[key];
  if (value == null && formal) value = arabic[`${key}~f`];
  if (value == null) value = arabic[key];
  if (value == null) value = key;
  return interpolate(value, vars);
}

export function hasTranslation(lang: UiLanguage, key: string): boolean {
  return (I18N[lang] ?? {})[key] != null || (I18N.ar ?? {})[key] != null;
}

export function pct(value: number, lang: UiLanguage): string {
  const n = Math.round(value);
  if (lang === "ar") return `${n}٪`;
  if (lang === "fr") return `${n} %`;
  return `${n}%`;
}
