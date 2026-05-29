export type JerseyProduct = {
  accent: string;
  brand: "adidas" | "Nike";
  description: string;
  federation: string;
  image: string;
  kit: "Home" | "Away";
  name: string;
  originalPrice: number;
  price: number;
  slug: string;
  sourceUrl: string;
  story: string;
};

export const jerseySizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];
export const jerseyFits = ["Men", "Women"];

const discount = 0.7;
const replicaPrice = 100;
const salePrice = Math.round(replicaPrice * (1 - discount));

export const jerseys: JerseyProduct[] = [
  {
    accent: "#213CFF",
    brand: "Nike",
    description: "France's classic blue home shirt, clean, sharp, and built for matchday comfort.",
    federation: "France",
    image:
      "https://store.fifa.com/cdn/shop/files/image_97c7b304-c8ac-48bb-b2a2-d6349ac9c33a.jpg?v=1775564062",
    kit: "Home",
    name: "France 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "france-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/france-2026-home-jersey-mens",
    story:
      "A streamlined home look with deep blue colour, refined trim, and a supporter fit made for stadium days and everyday wear.",
  },
  {
    accent: "#F4F4F1",
    brand: "Nike",
    description: "France's away shirt uses a light base with national detailing for a polished tournament look.",
    federation: "France",
    image:
      "https://store.fifa.com/cdn/shop/files/image_f7f029ac-d57c-4aab-ab4e-45d5d056ac29.jpg?v=1775564083",
    kit: "Away",
    name: "France 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "france-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/france-2026-away-jersey-mens",
    story:
      "Light, crisp, and easy to style, this away kit keeps France's identity subtle while still feeling unmistakably tournament-ready.",
  },
  {
    accent: "#D71920",
    brand: "adidas",
    description: "Spain's home shirt brings a red base with restrained national colour detailing.",
    federation: "Spain",
    image:
      "https://store.fifa.com/cdn/shop/files/image_8b6f5358-fe86-4ed5-96dc-051e62e3e943.png?v=1774372373",
    kit: "Home",
    name: "Spain 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "spain-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-spain-2026-home-jersey-mens",
    story:
      "A clean La Roja home shirt with a modern adidas cut, made for supporters who want bold national colour without visual noise.",
  },
  {
    accent: "#EEE8D8",
    brand: "adidas",
    description: "Spain's away jersey swaps red for a softer light base with refined accent details.",
    federation: "Spain",
    image:
      "https://store.fifa.com/cdn/shop/files/image_9010dbcf-a2b4-40d0-a818-43835ebd6047.jpg?v=1775564047",
    kit: "Away",
    name: "Spain 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "spain-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-spain-2026-away-jersey-mens",
    story:
      "A softer away option with a premium feel, balancing warm tones and clean football-shirt structure.",
  },
  {
    accent: "#75C7F2",
    brand: "adidas",
    description: "Argentina's home shirt keeps the sky-blue stripes and championship energy.",
    federation: "Argentina",
    image:
      "https://store.fifa.com/cdn/shop/files/image_ab8f6ea2-c16a-4882-822e-aa52e9506054.png?v=1774372572",
    kit: "Home",
    name: "Argentina 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "argentina-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-argentina-2026-home-jersey-mens",
    story:
      "Light blue vertical bands, crisp adidas details, and a supporter fit make this one of the most recognisable shirts in the collection.",
  },
  {
    accent: "#132B85",
    brand: "adidas",
    description: "Argentina's away shirt uses bold hues and swirling lines inspired by Argentine culture.",
    federation: "Argentina",
    image:
      "https://store.fifa.com/cdn/shop/files/image_34bb69f4-73f6-4267-8f24-1f652c62db4e.jpg?v=1775564042",
    kit: "Away",
    name: "Argentina 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "argentina-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-argentina-2026-away-jersey-mens",
    story:
      "A vivid away kit with movement in the graphic pattern, built for a sharper, more expressive Argentina look.",
  },
  {
    accent: "#F3D83E",
    brand: "Nike",
    description: "Brazil's yellow home shirt is minimal, confident, and finished with green trim.",
    federation: "Brazil",
    image:
      "https://store.fifa.com/cdn/shop/files/image_02047e33-3b4e-41f2-869b-ac361dd4b283.jpg?v=1775563958",
    kit: "Home",
    name: "Brazil 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "brazil-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/brazil-2026-home-jersey-mens",
    story:
      "The classic Brazil colour story stays bright and direct, with clean trims that make the shirt easy to wear beyond matchday.",
  },
  {
    accent: "#0E47B8",
    brand: "Nike",
    description: "Brazil's blue away jersey gives the collection a cooler, sharper second look.",
    federation: "Brazil",
    image:
      "https://store.fifa.com/cdn/shop/files/image_5a01cfb2-988b-42a3-95a4-39da4fb8791d.jpg?v=1775563937",
    kit: "Away",
    name: "Brazil 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "brazil-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/brazil-2026-away-jersey-mens",
    story:
      "A blue Brazil shirt with a stadium-ready feel, made for fans who want the alternate colourway with the same national impact.",
  },
  {
    accent: "#F1F3F7",
    brand: "Nike",
    description: "England's home jersey keeps the white base calm with navy-red trim.",
    federation: "England",
    image:
      "https://store.fifa.com/cdn/shop/files/image_53693450-69ae-4939-b97e-4dea991953c1.jpg?v=1775563972",
    kit: "Home",
    name: "England 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "england-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/england-2026-home-jersey-mens",
    story:
      "White, disciplined, and precise, with compact contrast details that keep the shirt polished and easy to style.",
  },
  {
    accent: "#0B1833",
    brand: "Nike",
    description: "England's away jersey moves into a darker, stronger tournament colour story.",
    federation: "England",
    image:
      "https://store.fifa.com/cdn/shop/files/image_80255efb-0ad1-4b46-aafd-9ed0fa63706d.jpg?v=1775564089",
    kit: "Away",
    name: "England 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "england-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/england-2026-away-jersey-mens",
    story:
      "A deeper away look with contrast trims, built for fans who prefer England in a more compact, evening-match palette.",
  },
  {
    accent: "#111111",
    brand: "adidas",
    description: "Germany's home jersey uses a white base with black, red, and gold geometry.",
    federation: "Germany",
    image:
      "https://store.fifa.com/cdn/shop/files/KD8363_1_APPAREL_Photography_FrontCenterView_white.jpg?v=1774372475",
    kit: "Home",
    name: "Germany 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "germany-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-germany-2026-home-jersey-mens",
    story:
      "A clean white Germany shirt with a strong chest motif, turning national colours into a precise graphic statement.",
  },
  {
    accent: "#28413A",
    brand: "adidas",
    description: "Germany's away jersey brings a darker green tone with clean adidas detailing.",
    federation: "Germany",
    image:
      "https://store.fifa.com/cdn/shop/files/image_5fe1b402-ce80-4dc7-94af-ebe68b7edd76.jpg?v=1775563947",
    kit: "Away",
    name: "Germany 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "germany-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-germany-2026-away-jersey-mens",
    story:
      "A restrained away kit that trades high contrast for a darker, more lifestyle-ready Germany look.",
  },
  {
    accent: "#E92A34",
    brand: "Nike",
    description: "The USA home jersey uses sweeping red stripes over white with navy details.",
    federation: "United States",
    image:
      "https://store.fifa.com/cdn/shop/files/image_761374ad-2a69-46d2-a956-8b5518aa5365.jpg?v=1775564053",
    kit: "Home",
    name: "USA 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "usa-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/usa-2026-home-jersey-mens",
    story:
      "Bold red wave stripes give this host-nation shirt instant motion, while navy trims keep the overall read sharp.",
  },
  {
    accent: "#142B62",
    brand: "Nike",
    description: "The USA away jersey switches into a darker base with strong national contrast.",
    federation: "United States",
    image:
      "https://store.fifa.com/cdn/shop/files/image_c78fa204-51ce-440a-a410-c8b8a4258deb.jpg?v=1775564013",
    kit: "Away",
    name: "USA 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "usa-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/usa-2026-away-jersey-mens",
    story:
      "A more compact away look for the host nation, pairing dark tones with crisp details for an easy matchday shirt.",
  },
  {
    accent: "#00843D",
    brand: "adidas",
    description: "Mexico's green home jersey carries a tonal pattern inspired by national heritage.",
    federation: "Mexico",
    image:
      "https://store.fifa.com/cdn/shop/files/image_09d4d8ad-c993-4e39-af1c-caed11623a11.png?v=1774372423",
    kit: "Home",
    name: "Mexico 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "mexico-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-mexico-2026-home-jersey-mens",
    story:
      "A rich green shirt with layered tonal artwork and red-white trims, made to feel unmistakably Mexico at first glance.",
  },
  {
    accent: "#FFF4D8",
    brand: "adidas",
    description: "Mexico's away jersey uses a lighter base with bold graphic detail and national colour accents.",
    federation: "Mexico",
    image:
      "https://store.fifa.com/cdn/shop/files/image_8c109ac7-6e21-4d48-b300-b77698d533cd.jpg?v=1775564098",
    kit: "Away",
    name: "Mexico 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "mexico-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/adidas-mexico-2026-away-jersey-mens",
    story:
      "A brighter alternate kit with heritage-inspired visual energy, made for a high-impact Mexico away look.",
  },
  {
    accent: "#E31B23",
    brand: "Nike",
    description: "Canada's red home jersey is built around a tonal maple-leaf composition.",
    federation: "Canada",
    image:
      "https://store.fifa.com/cdn/shop/files/image_caef3fca-e5d6-41a6-9c13-08ace1fb29ff.jpg?v=1775564006",
    kit: "Home",
    name: "Canada 2026 Home",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "canada-2026-home-jersey",
    sourceUrl: "https://store.fifa.com/products/canada-2026-home-jersey-mens",
    story:
      "A confident host-country shirt with a red-on-red maple-leaf structure that feels direct, clean, and highly wearable.",
  },
  {
    accent: "#F7F7F2",
    brand: "Nike",
    description: "Canada's away jersey brings the host-country look into a clean light colourway.",
    federation: "Canada",
    image:
      "https://store.fifa.com/cdn/shop/files/image_dfd7543f-1429-4599-b78e-905208d3363b.jpg?v=1775564087",
    kit: "Away",
    name: "Canada 2026 Away",
    originalPrice: replicaPrice,
    price: salePrice,
    slug: "canada-2026-away-jersey",
    sourceUrl: "https://store.fifa.com/products/canada-2026-away-jersey-mens",
    story:
      "A crisp alternate shirt for Canada, designed around a light base with red identity details and easy matchday wearability.",
  },
];

export function getJersey(slug: string) {
  return jerseys.find((jersey) => jersey.slug === slug);
}
