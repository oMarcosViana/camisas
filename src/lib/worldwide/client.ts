import { CACHE_TTL_MS, DEFAULT_COUNTRY, DEFAULT_CURRENCY } from "./config";
import { fallbackCurrencyForCountry } from "./countryLocaleMap";

type CacheValue<T> = {
  expiresAt: number;
  value: T;
};

function getCached<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);

    if (!raw) {
      return null;
    }

    const cached = JSON.parse(raw) as CacheValue<T>;
    return cached.expiresAt > Date.now() ? cached.value : null;
  } catch {
    return null;
  }
}

function setCached<T>(key: string, value: T) {
  localStorage.setItem(
    key,
    JSON.stringify({
      expiresAt: Date.now() + CACHE_TTL_MS,
      value,
    }),
  );
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchCountryByIp() {
  const cached = getCached<string>("site_loc_country_v2");

  if (cached) {
    return cached;
  }

  const ipapi = await fetchJson<{ country_code?: string }>("https://ipapi.co/json/");
  const ipapiCountry = ipapi?.country_code?.toUpperCase();

  if (ipapiCountry) {
    setCached("site_loc_country_v2", ipapiCountry);
    return ipapiCountry;
  }

  const ipwho = await fetchJson<{ country_code?: string }>("https://ipwho.is/");
  const ipwhoCountry = ipwho?.country_code?.toUpperCase();

  if (ipwhoCountry) {
    setCached("site_loc_country_v2", ipwhoCountry);
    return ipwhoCountry;
  }

  const countryIs = await fetchJson<{ country?: string }>("https://api.country.is/");
  const country = countryIs?.country?.toUpperCase() ?? DEFAULT_COUNTRY;
  setCached("site_loc_country_v2", country);
  return country;
}

export async function fetchCurrencyForCountry(country: string) {
  const key = `site_loc_currency_v2_${country}`;
  const cached = getCached<string>(key);

  if (cached) {
    return cached;
  }

  const countryData = await fetchJson<Array<{ currencies?: Record<string, unknown> }>>(
    `https://restcountries.com/v3.1/alpha/${country}?fields=currencies`,
  );
  const currency = Object.keys(countryData?.[0]?.currencies ?? {})[0] ?? fallbackCurrencyForCountry(country);
  setCached(key, currency);
  return currency;
}

export async function fetchUsdRates() {
  const cached = getCached<Record<string, number>>("site_loc_rates_v2_USD");

  if (cached) {
    return cached;
  }

  const data = await fetchJson<{ rates?: Record<string, number> }>(
    "https://open.er-api.com/v6/latest/USD",
  );
  const rates = data?.rates ?? { [DEFAULT_CURRENCY]: 1 };
  setCached("site_loc_rates_v2_USD", rates);
  return rates;
}
