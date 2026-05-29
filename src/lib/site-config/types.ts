export type SiteProductConfig = {
  id: string;
  name: string;
  priceUsd: number;
  oldPriceUsd: number;
};

export type CheckoutLink = {
  id: string;
  label: string;
  url: string;
};

export type CheckoutGroup = {
  id: string;
  label: string;
  productLinks: Record<string, string>;
};

export type SiteConfig = {
  products: SiteProductConfig[];
  checkoutLinks: CheckoutLink[];
  activeCheckoutLinkId: string;
  checkoutGroups: CheckoutGroup[];
  activeCheckoutGroupId: string;
  globalScripts: string[];
};

export type PublicSiteConfig = SiteConfig;
