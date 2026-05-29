"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { PublicSiteConfig, SiteProductConfig } from "@/lib/site-config/types";
import { DEFAULT_COUNTRY, DEFAULT_CURRENCY, DEFAULT_LOCALE, isSupportedLocale } from "@/lib/worldwide/config";
import { fetchCountryByIp, fetchCurrencyForCountry, fetchUsdRates } from "@/lib/worldwide/client";
import { copyByLocale } from "@/lib/worldwide/copy";
import { fallbackCurrencyForCountry, localeForCountry } from "@/lib/worldwide/countryLocaleMap";
import { formatPrice } from "@/lib/worldwide/formatPrice";

type WorldwideState = {
  config: PublicSiteConfig | null;
  country: string;
  currency: string;
  locale: string;
  rates: Record<string, number>;
  ready: boolean;
};

function appendTrackingParams(url: string) {
  if (typeof window === "undefined" || !url || url.startsWith("#")) {
    return url || "#offer";
  }

  try {
    const destination = url.startsWith("/")
      ? new URL(url, window.location.origin)
      : new URL(url);
    const current = new URLSearchParams(window.location.search);

    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "gclid"]) {
      const value = current.get(key);

      if (value && !destination.searchParams.has(key)) {
        destination.searchParams.set(key, value);
      }
    }

    return destination.toString();
  } catch {
    return url;
  }
}

export function useWorldwide() {
  const [state, setState] = useState<WorldwideState>({
    config: null,
    country: DEFAULT_COUNTRY,
    currency: DEFAULT_CURRENCY,
    locale: DEFAULT_LOCALE,
    rates: { USD: 1 },
    ready: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const params = new URLSearchParams(window.location.search);
      const queryCountry = params.get("country")?.toUpperCase();
      const queryLocale = params.get("lang");
      const queryCurrency = params.get("currency")?.toUpperCase();

      const country = queryCountry || (await fetchCountryByIp());
      const locale = isSupportedLocale(queryLocale) ? queryLocale : localeForCountry(country);
      const currency = queryCurrency || (await fetchCurrencyForCountry(country)) || fallbackCurrencyForCountry(country);
      const [configResponse, rates] = await Promise.all([
        fetch("/api/config", { cache: "no-store" }),
        fetchUsdRates(),
      ]);
      const config = (await configResponse.json()) as PublicSiteConfig;

      if (!cancelled) {
        setState({
          config,
          country,
          currency,
          locale,
          rates,
          ready: true,
        });
      }
    }

    load().catch(() => {
      if (!cancelled) {
        setState((current) => ({
          ...current,
          currency: fallbackCurrencyForCountry(current.country),
          ready: true,
        }));
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const products = useMemo(() => state.config?.products ?? [], [state.config]);

  const rate = state.rates[state.currency] ?? 1;

  const getProduct = useCallback(
    (productId: string): SiteProductConfig | undefined => products.find((product) => product.id === productId),
    [products],
  );

  const formatUsd = useCallback(
    (amountUsd: number) => formatPrice(amountUsd * rate, state.currency, state.locale),
    [rate, state.currency, state.locale],
  );

  const productPrice = useCallback(
    (productId: string, fallbackUsd = 0) => formatUsd(getProduct(productId)?.priceUsd ?? fallbackUsd),
    [formatUsd, getProduct],
  );

  const productOldPrice = useCallback(
    (productId: string, fallbackUsd = 0) => formatUsd(getProduct(productId)?.oldPriceUsd ?? fallbackUsd),
    [formatUsd, getProduct],
  );

  const getCheckoutUrl = useCallback(
    (productId?: string) => {
      const config = state.config;

      if (!config) {
        return "#offer";
      }

      if (config.products.length <= 1) {
        const active = config.checkoutLinks.find((link) => link.id === config.activeCheckoutLinkId);
        return appendTrackingParams(active?.url ?? "#offer");
      }

      const activeGroup = config.checkoutGroups.find((group) => group.id === config.activeCheckoutGroupId);
      return appendTrackingParams(activeGroup?.productLinks[productId ?? ""] ?? "#offer");
    },
    [state.config],
  );

  const copy = copyByLocale[state.locale as keyof typeof copyByLocale] ?? copyByLocale.en;

  return {
    locale: state.locale,
    country: state.country,
    currency: state.currency,
    ready: state.ready,
    price: products[0] ? productPrice(products[0].id) : formatUsd(0),
    oldPrice: products[0] ? productOldPrice(products[0].id) : formatUsd(0),
    savings: products[0]
      ? formatUsd(Math.max(0, products[0].oldPriceUsd - products[0].priceUsd))
      : formatUsd(0),
    checkoutUrl: getCheckoutUrl(products[0]?.id),
    checkoutLinks: state.config?.checkoutLinks ?? [],
    activeCheckoutLink: state.config?.checkoutLinks.find((link) => link.id === state.config?.activeCheckoutLinkId),
    activeCheckoutGroup: state.config?.checkoutGroups.find(
      (group) => group.id === state.config?.activeCheckoutGroupId,
    ),
    copy,
    t: (key: keyof typeof copy) => copy[key],
    formatUsd,
    products,
    productPrice,
    productOldPrice,
    getCheckoutUrl,
  };
}

export function WorldwideLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <div className="flex flex-col items-center gap-4 text-center">
        <img alt="FIFA World Cup 2026" className="h-14 w-auto" src="/logofifa.svg" />
        <div className="h-1.5 w-48 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
        </div>
        <p className="text-sm font-semibold text-muted-foreground">Preparing your local offer</p>
      </div>
    </main>
  );
}
