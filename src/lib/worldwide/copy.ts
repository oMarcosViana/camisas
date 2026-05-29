import type { SupportedLocale } from "./config";

type Copy = {
  searchPlaceholder: string;
  jerseys: string;
  noResultsTitle: string;
  noResultsBody: string;
  view: string;
  sale: string;
  size: string;
  sizing: string;
  fit: string;
  quantity: string;
  licensed: string;
  dispatch: string;
  easySizing: string;
  buyNow: string;
  loading: string;
};

const en: Copy = {
  searchPlaceholder: "Search jerseys",
  jerseys: "jerseys",
  noResultsTitle: "No jerseys found.",
  noResultsBody: "Try searching by country, brand, or kit.",
  view: "View",
  sale: "70% off",
  size: "Size",
  sizing: "Standard football shirt sizing",
  fit: "Fit",
  quantity: "Quantity",
  licensed: "Licensed look",
  dispatch: "Fast dispatch",
  easySizing: "Easy sizing",
  buyNow: "Buy now",
  loading: "Preparing your local offer",
};

export const copyByLocale: Record<SupportedLocale, Copy> = {
  en,
  es: en,
  fr: en,
  de: en,
  it: en,
  nl: en,
  "pt-BR": en,
  "pt-PT": en,
  pl: en,
  sv: en,
  tr: en,
  ar: en,
  he: en,
  ru: en,
  ja: en,
  ko: en,
  "zh-Hans": en,
  "zh-Hant": en,
  hi: en,
  id: en,
};
