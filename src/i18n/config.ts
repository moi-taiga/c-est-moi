// Languages the site is published in. English is the default and keeps the unprefixed URLs;
// every other language lives under /<code>/ (e.g. /es/projects/).
// This file is also imported by astro.config.mjs, so keep it free of Astro-only imports.
// To add a language, see .agents/instructions/i18n.md.

export const languages = {
  en: 'English',
  es: 'Español',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

/** All language codes, in the order they appear in the language toggle. */
export const langs = Object.keys(languages) as Lang[];

/** Locale details for each language. */
export const localeInfo: Record<Lang, {
  /** BCP 47 tag for date formatting */
  tag: string;
  /** Open Graph locale (underscore form) */
  ogLocale: string;
}> = {
  en: { tag: 'en-GB', ogLocale: 'en_GB' },
  es: { tag: 'es-ES', ogLocale: 'es_ES' },
};

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && Object.hasOwn(languages, value);
}
