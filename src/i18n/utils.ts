import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, langs, localeInfo, type Lang } from './config';
import { ui, type UiKey } from './ui';

/** Look up shared strings from ui.ts for one language. */
export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

/**
 * Site URL for a path in the given language, including `base` and the trailing slash.
 * `localeUrl('es', 'projects/')` gives e.g. `/c-est-moi/es/projects/`.
 */
export function localeUrl(lang: Lang, path = '') {
  return getRelativeLocaleUrl(lang, path);
}

/**
 * The language-neutral part of a URL path: `base` and any language prefix removed.
 * `/c-est-moi/es/projects/` and `/c-est-moi/projects/` both give `projects/`.
 */
export function pathWithoutLocale(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  let path = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  const [first, ...rest] = path.split('/');
  if (first !== defaultLang && langs.includes(first as Lang)) {
    path = rest.join('/');
  }
  return path;
}

/** URLs for a language-neutral path (see `pathWithoutLocale`) in every language, keyed by code. */
export function alternateUrls(path: string): Record<Lang, string> {
  return Object.fromEntries(langs.map((lang) => [lang, localeUrl(lang, path)])) as Record<Lang, string>;
}

/**
 * Format a month or a range of months for the given language, e.g. 'January 2023 – present'.
 * Months are written as 'YYYY-MM'; pass 'present' as the end of an ongoing range.
 */
export function formatMonths(lang: Lang, start: string, end?: string) {
  const formatter = new Intl.DateTimeFormat(localeInfo[lang].tag, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const month = (value: string) =>
    value === 'present' ? ui[lang]['date.present'] : formatter.format(new Date(`${value}-01T00:00:00Z`));
  return end ? `${month(start)} – ${month(end)}` : month(start);
}

/** Format a full date for the given language, e.g. '23 November 2026'. */
export function formatDate(lang: Lang, date: Date) {
  // Front matter dates are midnight UTC, so format in UTC to avoid showing the day before
  return date.toLocaleDateString(localeInfo[lang].tag, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
