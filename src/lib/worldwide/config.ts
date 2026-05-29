export const SUPPORTED_LOCALES = [
  "en",
  "es",
  "fr",
  "de",
  "it",
  "nl",
  "pt-BR",
  "pt-PT",
  "pl",
  "sv",
  "tr",
  "ar",
  "he",
  "ru",
  "ja",
  "ko",
  "zh-Hans",
  "zh-Hant",
  "hi",
  "id",
] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = "en";
export const DEFAULT_COUNTRY = "US";
export const DEFAULT_CURRENCY = "USD";
export const BASE_CURRENCY = "USD";
export const CACHE_TTL_MS = 1000 * 60 * 60 * 12;
export const ZERO_DECIMAL_CURRENCIES = ["JPY", "KRW", "CLP", "VND", "XOF", "XAF", "PYG"];
export const RTL_LOCALES: SupportedLocale[] = ["ar", "he"];

export function isSupportedLocale(value: string | null): value is SupportedLocale {
  return SUPPORTED_LOCALES.includes(value as SupportedLocale);
}
