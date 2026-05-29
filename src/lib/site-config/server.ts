import { promises as fs } from "node:fs";
import path from "node:path";
import { jerseys } from "@/data/jerseys";
import type { CheckoutGroup, SiteConfig } from "./types";

const CONFIG_PATH = path.join(process.cwd(), "data", "site-config.json");

const toProductConfig = () =>
  jerseys.map((jersey) => ({
    id: jersey.slug,
    name: jersey.name,
    priceUsd: jersey.price,
    oldPriceUsd: jersey.originalPrice,
  }));

const defaultProductLinks = () =>
  Object.fromEntries(jerseys.map((jersey) => [jersey.slug, `${jersey.sourceUrl}:1`]));

export function createDefaultSiteConfig(): SiteConfig {
  const productLinks = defaultProductLinks();

  return {
    products: toProductConfig(),
    checkoutLinks: [
      {
        id: "link-1",
        label: "Checkout 1",
        url: jerseys[0] ? `${jerseys[0].sourceUrl}:1` : "https://example.com",
      },
    ],
    activeCheckoutLinkId: "link-1",
    checkoutGroups: [
      {
        id: "grupo-1",
        label: "Grupo 1",
        productLinks,
      },
    ],
    activeCheckoutGroupId: "grupo-1",
    globalScripts: [],
  };
}

function mergeWithRealProducts(config: SiteConfig): SiteConfig {
  const productById = new Map(config.products.map((product) => [product.id, product]));
  const products = jerseys.map((jersey) => {
    const saved = productById.get(jersey.slug);

    return {
      id: jersey.slug,
      name: jersey.name,
      priceUsd: saved?.priceUsd ?? jersey.price,
      oldPriceUsd: saved?.oldPriceUsd ?? jersey.originalPrice,
    };
  });

  const productLinks = defaultProductLinks();
  const checkoutGroups =
    config.checkoutGroups.length > 0
      ? config.checkoutGroups.map((group) => ({
          ...group,
          productLinks: {
            ...productLinks,
            ...group.productLinks,
          },
        }))
      : createDefaultSiteConfig().checkoutGroups;

  const activeCheckoutGroupId = checkoutGroups.some(
    (group) => group.id === config.activeCheckoutGroupId,
  )
    ? config.activeCheckoutGroupId
    : checkoutGroups[0]?.id ?? "grupo-1";

  const checkoutLinks =
    config.checkoutLinks.length > 0 ? config.checkoutLinks : createDefaultSiteConfig().checkoutLinks;
  const activeCheckoutLinkId = checkoutLinks.some((link) => link.id === config.activeCheckoutLinkId)
    ? config.activeCheckoutLinkId
    : checkoutLinks[0]?.id ?? "link-1";

  return {
    products,
    checkoutLinks,
    activeCheckoutLinkId,
    checkoutGroups,
    activeCheckoutGroupId,
    globalScripts: Array.isArray(config.globalScripts) ? config.globalScripts : [],
  };
}

export async function readSiteConfig(): Promise<SiteConfig> {
  await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });

  try {
    const raw = await fs.readFile(CONFIG_PATH, "utf8");
    const parsed = JSON.parse(raw) as SiteConfig;
    const merged = mergeWithRealProducts(parsed);

    if (JSON.stringify(parsed) !== JSON.stringify(merged)) {
      await writeSiteConfig(merged);
    }

    return merged;
  } catch {
    const defaults = createDefaultSiteConfig();
    await writeSiteConfig(defaults);
    return defaults;
  }
}

export async function writeSiteConfig(config: SiteConfig) {
  await fs.mkdir(path.dirname(CONFIG_PATH), { recursive: true });
  await fs.writeFile(CONFIG_PATH, `${JSON.stringify(config, null, 2)}\n`, "utf8");
}

function isValidUrlOrPath(value: string) {
  if (!value.trim()) {
    return false;
  }

  if (value.startsWith("#") || value.startsWith("/")) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateSiteConfig(config: SiteConfig): string[] {
  const errors: string[] = [];
  const realIds = new Set(jerseys.map((jersey) => jersey.slug));

  if (!Array.isArray(config.products) || config.products.length !== jerseys.length) {
    errors.push("A quantidade de produtos precisa bater com a landing.");
  }

  for (const jersey of jerseys) {
    const product = config.products.find((item) => item.id === jersey.slug);

    if (!product) {
      errors.push(`Produto ausente: ${jersey.name}.`);
      continue;
    }

    if (product.name !== jersey.name) {
      errors.push(`Nome do produto ${jersey.slug} precisa ser ${jersey.name}.`);
    }

    if (product.priceUsd < 0 || product.oldPriceUsd < 0) {
      errors.push(`Preços inválidos em ${jersey.name}.`);
    }
  }

  const hasMultipleProducts = jerseys.length > 1;

  if (hasMultipleProducts) {
    if (!config.checkoutGroups.some((group) => group.id === config.activeCheckoutGroupId)) {
      errors.push("Selecione um grupo de checkout ativo.");
    }

    config.checkoutGroups.forEach((group: CheckoutGroup) => {
      if (!group.id.trim() || !group.label.trim()) {
        errors.push("Todo grupo de checkout precisa ter id e label.");
      }

      realIds.forEach((productId) => {
        const value = group.productLinks[productId];

        if (!value || !isValidUrlOrPath(value)) {
          errors.push(`Checkout inválido para ${productId} em ${group.label}.`);
        }
      });
    });
  } else {
    if (!config.checkoutLinks.some((link) => link.id === config.activeCheckoutLinkId)) {
      errors.push("Selecione um link de checkout ativo.");
    }

    config.checkoutLinks.forEach((link) => {
      if (!link.id.trim() || !link.label.trim() || !isValidUrlOrPath(link.url)) {
        errors.push("Todo link de checkout precisa ter id, label e URL válida.");
      }
    });
  }

  return errors;
}

export function getAdminPassword() {
  return process.env.CONFIG_ADMIN_PASSWORD ?? "aglomerado";
}
