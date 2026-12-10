import { getLocaleConfig, type Locale } from "./config";

export function formatLocaleDate(
  dateInput: Date | string | number,
  locale: Locale,
  options?: Intl.DateTimeFormatOptions
): string {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return String(dateInput);

  const { bcp47 } = getLocaleConfig(locale);
  return new Intl.DateTimeFormat(bcp47, {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...options,
  }).format(date);
}

export function formatLocaleDateTime(
  dateInput: Date | string | number,
  locale: Locale
): string {
  return formatLocaleDate(dateInput, locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatLocaleNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions
): string {
  const { bcp47 } = getLocaleConfig(locale);
  return new Intl.NumberFormat(bcp47, options).format(value);
}

export function formatLocalePercent(value: number, locale: Locale, decimals = 0): string {
  const { bcp47 } = getLocaleConfig(locale);
  return new Intl.NumberFormat(bcp47, {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatLocaleCurrency(
  amount: number,
  locale: Locale,
  currency?: string
): string {
  const config = getLocaleConfig(locale);
  return new Intl.NumberFormat(config.bcp47, {
    style: "currency",
    currency: currency || config.defaultCurrency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function compareLocaleStrings(a: string, b: string, locale: Locale): number {
  const { bcp47 } = getLocaleConfig(locale);
  return new Intl.Collator(bcp47, { sensitivity: "base", numeric: true }).compare(a, b);
}

export interface PluralForms {
  zero?: string;
  one: string;
  two?: string;
  few?: string;
  many?: string;
  other: string;
}

/**
 * CLDR-compliant plural selection supporting English, Hindi, Arabic (zero/one/two/few/many/other),
 * French, Spanish, Dutch, Irish, and Polish plural rules.
 */
export function selectPluralForm(count: number, forms: PluralForms, locale: Locale): string {
  const { bcp47 } = getLocaleConfig(locale);
  const pr = new Intl.PluralRules(bcp47);
  const category = pr.select(count) as keyof PluralForms;
  const template = forms[category] || forms.other;
  return template.replace(/\{\{count\}\}/g, formatLocaleNumber(count, locale));
}

/**
 * Wraps LTR identifiers (clause codes, numbers, URLs) inside Unicode First-Strong Isolate characters
 * so mixed-direction Arabic RTL prose displays technical tokens cleanly without character reversal.
 */
export function isolateBidiToken(token: string): string {
  return `\u2068${token}\u2069`;
}
