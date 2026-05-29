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

const pt: Copy = {
  searchPlaceholder: "Buscar camisas",
  jerseys: "camisas",
  noResultsTitle: "Nenhuma camisa encontrada.",
  noResultsBody: "Tente buscar por país, marca ou modelo.",
  view: "Ver",
  sale: "70% off",
  size: "Tamanho",
  sizing: "Modelagem padrão de camisa de futebol",
  fit: "Modelo",
  quantity: "Quantidade",
  licensed: "Visual licenciado",
  dispatch: "Envio rápido",
  easySizing: "Tamanhos fáceis",
  buyNow: "Comprar agora",
  loading: "Preparando sua oferta local",
};

const es: Copy = {
  ...en,
  searchPlaceholder: "Buscar camisetas",
  jerseys: "camisetas",
  noResultsTitle: "No se encontraron camisetas.",
  noResultsBody: "Busca por país, marca o modelo.",
  view: "Ver",
  size: "Talla",
  fit: "Corte",
  quantity: "Cantidad",
  buyNow: "Comprar ahora",
  loading: "Preparando tu oferta local",
};

export const copyByLocale: Record<SupportedLocale, Copy> = {
  en,
  es,
  fr: en,
  de: en,
  it: en,
  nl: en,
  "pt-BR": pt,
  "pt-PT": pt,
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
