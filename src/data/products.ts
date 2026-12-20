import type { Product } from "@/types";

/**
 * Catalogue: the stones photographed in public/gems/.
 *
 * `price` is always expressed in the base currency (AUD — see
 * `src/lib/currency/currencies.ts`). Every other currency shown on the site is
 * a live conversion of this figure, so this is the only place a price is ever
 * authored.
 *
 * This file is the fallback data source. When `API_BASE_URL` is configured the
 * catalogue is served from the backend instead (see `src/lib/api/products.ts`),
 * so the shape here intentionally matches the backend contract exactly.
 *
 * TODO(catalogue): carat, gem type, shape and colour come from the source folder
 * names and the photography. Price, clarity, origin, treatment, dimensions and
 * certificate are placeholders and must be confirmed before go-live.
 */

const TBC = "To be confirmed";

/** `/gems/<slug>/<n>.jpg` for n in 1..count, with `lead` (if given) first. */
function gallery(slug: string, count: number, lead = 1): string[] {
  const order = [lead, ...Array.from({ length: count }, (_, i) => i + 1).filter((n) => n !== lead)];
  return order.map((n) => `/gems/${slug}/${n}.jpg`);
}

const placeholder = {
  clarity: "Eye Clean", // TODO(catalogue): confirm
  origin: TBC,
  treatment: TBC,
  dimensions: TBC,
  certificate: "GIC Certified",
  availability: "available",
} as const;

export const products: Product[] = [
  // ── Blue sapphires ────────────────────────────────────────────────────────
  {
    ...placeholder,
    id: "LG-BS-01", slug: "blue-sapphire-2-23ct", name: "Heart Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires", "newly-listed"],
    carat: 2.23, shape: "Heart", colour: "Royal Blue",
    price: 4900, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-2-23ct", 11),
    description:
      "A heart-shaped blue sapphire with rich, even royal blue colour. A romantic centre stone with real presence at over two carats.",
  },
  {
    ...placeholder,
    id: "LG-BS-02", slug: "blue-sapphire-1-22ct", name: "Teal Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires", "newly-listed"],
    carat: 1.22, shape: "Oval", colour: "Deep Teal Blue",
    price: 2200, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-1-22ct", 11),
    description:
      "A deep oval sapphire whose blue leans gently toward teal, shifting between steel and ocean tones as it moves through the light.",
  },
  {
    ...placeholder,
    id: "LG-BS-03", slug: "blue-sapphire-0-86ct", name: "Cornflower Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 0.86, shape: "Oval", colour: "Cornflower Blue",
    price: 1500, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-0-86ct", 13),
    description:
      "A bright, lively oval in a classic cornflower blue. An easy stone to set and to wear every day.",
  },
  {
    ...placeholder,
    id: "LG-BS-05", slug: "blue-sapphire-0-80ct", name: "Violet Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 0.8, shape: "Oval", colour: "Violetish Blue",
    price: 1400, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-0-80ct", 16),
    description:
      "A saturated oval sapphire with a soft violet undertone that deepens indoors and brightens in daylight.",
  },
  {
    ...placeholder,
    id: "LG-BS-06", slug: "blue-sapphire-pair-0-60ctw", name: "Round Blue Sapphire Pair",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 0.6, shape: "Round", colour: "Deep Blue",
    price: 1100, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-pair-0-60ctw", 10, 8),
    description:
      "A matched pair of small round blue sapphires, aligned for tone and size — made for earrings. Total weight across the two stones.",
  },
  {
    ...placeholder,
    id: "LG-BS-08", slug: "blue-sapphire-pair-0-64ctw", name: "Blue Sapphire Pair",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 0.64, shape: "Round", colour: "Royal Blue",
    price: 1150, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-pair-0-64ctw", 9, 6),
    description:
      "A matched pair of vivid royal blue sapphires, cut from similar rough and paired for colour. Total weight across the two stones.",
  },
  {
    ...placeholder,
    id: "LG-BS-10", slug: "blue-sapphire-0-75ct", name: "Light Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 0.75, shape: "Oval", colour: "Medium Blue",
    price: 1300, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-0-75ct", 17),
    description:
      "A brilliant oval sapphire in a bright medium blue, with lively facets that throw plenty of light.",
  },
  {
    ...placeholder,
    id: "LG-BS-11", slug: "blue-sapphire-0-66ct", name: "Elongated Oval Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 0.66, shape: "Oval", colour: "Royal Blue",
    price: 1200, listedAt: "2026-12-20",
    images: gallery("blue-sapphire-0-66ct", 8),
    description:
      "A slender oval in deep royal blue. The elongated outline makes it look larger than its weight, ideal for a fine ring or pendant.",
  },
  {
    ...placeholder,
    id: "LG-DBS-12", slug: "deep-blue-sapphire-1-14ct", name: "Deep Blue Sapphire",
    hue: "blue", gemType: "Sapphire", collections: ["all-sapphires", "blue-sapphires"],
    carat: 1.14, shape: "Oval", colour: "Deep Navy Blue",
    price: 1900, listedAt: "2026-12-20",
    images: gallery("deep-blue-sapphire-1-14ct", 9),
    description:
      "A dark, inky navy sapphire for those who prefer depth over brightness. Understated and classic.",
  },

  // ── Pink & white sapphires ────────────────────────────────────────────────
  {
    ...placeholder,
    id: "LG-PS-01", slug: "pink-sapphire-1-32ct", name: "Magenta Pink Sapphire",
    hue: "pink", gemType: "Sapphire", collections: ["all-sapphires", "pink-sapphires", "newly-listed"],
    carat: 1.32, shape: "Oval", colour: "Magenta Pink",
    price: 2400, listedAt: "2026-12-20",
    images: gallery("pink-sapphire-1-32ct", 9),
    description:
      "A vivid magenta-pink oval that moves between pink and violet in different light. Bright, saturated and full of life.",
  },
  {
    ...placeholder,
    // TODO(catalogue): source folder is "WA 1.14 CT NO 1"; confirm what WA means.
    id: "LG-WS-01", slug: "white-sapphire-1-14ct-no-1", name: "White Sapphire",
    hue: "white", gemType: "Sapphire", collections: ["all-sapphires", "white-sapphires"],
    carat: 1.14, shape: "Oval", colour: "Colourless",
    price: 950, listedAt: "2026-12-20",
    images: gallery("white-sapphire-1-14ct-no-1", 7),
    description:
      "A crisp, colourless oval sapphire. A natural, traceable alternative to a diamond.",
  },
  {
    ...placeholder,
    id: "LG-WS-02", slug: "white-sapphire-1-14ct-no-2", name: "Icy White Sapphire",
    hue: "white", gemType: "Sapphire", collections: ["all-sapphires", "white-sapphires"],
    carat: 1.14, shape: "Oval", colour: "Colourless",
    price: 950, listedAt: "2026-12-20",
    images: gallery("white-sapphire-1-14ct-no-2", 8),
    description:
      "An icy, colourless oval sapphire with bright, clean facets. Pairs well with the matching 1.14 ct white sapphire.",
  },

  // ── Green zircon ──────────────────────────────────────────────────────────
  {
    ...placeholder,
    id: "LG-GZ-01", slug: "green-zircon-2-11ct", name: "Olive Green Zircon",
    hue: "zircon", gemType: "Zircon", collections: ["green-zircon"],
    carat: 2.11, shape: "Oval", colour: "Olive Green",
    price: 650, listedAt: "2026-12-20",
    images: gallery("green-zircon-2-11ct", 7, 2),
    description:
      "An olive-green oval zircon. Zircon has more fire than almost any other natural gem, and it shows here.",
  },
  {
    ...placeholder,
    id: "LG-GZ-03", slug: "green-zircon-3-37ct", name: "Forest Green Zircon",
    hue: "zircon", gemType: "Zircon", collections: ["green-zircon", "newly-listed"],
    carat: 3.37, shape: "Oval", colour: "Dark Olive Green",
    price: 900, listedAt: "2026-12-20",
    images: gallery("green-zircon-3-37ct", 7),
    description:
      "A deep olive-to-forest green oval zircon with a warm golden flash.",
  },
  {
    ...placeholder,
    id: "LG-GZ-04", slug: "green-zircon-5-59ct", name: "Green Zircon",
    hue: "zircon", gemType: "Zircon", collections: ["green-zircon"],
    carat: 5.59, shape: "Oval", colour: "Mint to Forest Green",
    price: 1400, listedAt: "2026-12-20",
    images: gallery("green-zircon-5-59ct", 6),
    description:
      "A generous oval green zircon with a soft, cool green body colour and a checkerboard sparkle.",
  },
  {
    ...placeholder,
    id: "LG-GZ-05", slug: "green-zircon-6-42ct", name: "Large Olive Green Zircon",
    hue: "zircon", gemType: "Zircon", collections: ["green-zircon"],
    carat: 6.42, shape: "Oval", colour: "Olive Green",
    price: 1600, listedAt: "2026-12-20",
    images: gallery("green-zircon-6-42ct", 3),
    description:
      "A large olive-green oval zircon with bright golden-green flashes. A real statement stone at well over six carats.",
  },
];

export const productsBySlug = new Map(products.map((p) => [p.slug, p]));
