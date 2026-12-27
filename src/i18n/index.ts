import en, { type Dictionary } from './en';
import id from './id';

export type Locale = 'en' | 'id';

export const dictionaries: Record<Locale, Dictionary> = { en, id };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'id' : 'en';
}

export function localePath(locale: Locale): string {
  return locale === 'en' ? '/' : '/id/';
}

export function formatMonthYear(value: string, locale: Locale): string {
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function formatMonthRange(start: string, end: string, locale: Locale): string {
  return `${formatMonthYear(start, locale)} – ${formatMonthYear(end, locale)}`;
}
