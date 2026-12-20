import type { Collection, Product } from "@/types";
import { products } from "./products";

/**
 * The stones in `products.ts` (photographed in public/gems/) are the only
 * source of truth: each collection's `stock` is the number of listed stones in
 * it, and its tile `image` is the lead photo of its cover stone (or, failing
 * that, of its newest stone).
 */

/** Which stone's photo fronts each collection tile, so tiles don't repeat. */
const covers: Record<string, string> = {
  "all-sapphires": "blue-sapphire-0-80ct",
  "newly-listed": "pink-sapphire-1-32ct",
  "blue-sapphires": "blue-sapphire-2-23ct",
  "pink-sapphires": "pink-sapphire-1-32ct",
  "white-sapphires": "white-sapphire-1-14ct-no-1",
  "green-zircon": "green-zircon-5-59ct",
};
function stonesIn(slug: string): Product[] {
  const inCollection =
    slug === "all-sapphires" ? products.filter((p) => p.gemType === "Sapphire")
    : slug === "newly-listed" ? products
    : products.filter((p) => p.collections.includes(slug));
  return [...inCollection].sort((a, b) => Date.parse(b.listedAt) - Date.parse(a.listedAt));
}

const authored: Omit<Collection, "image" | "stock">[] = [
  { slug: "all-sapphires", name: "All Sapphires", hue: "blue", group: "curated",
    tagline: "The complete collection",
    description: "Every natural sapphire currently in the Lumiora vault, across the full spectrum of colour, cut and origin." },
  { slug: "newly-listed", name: "Newly Listed", hue: "champagne", group: "curated",
    tagline: "Fresh from the vault",
    description: "The most recent additions — stones newly certified, photographed and released to the collection." },

  { slug: "blue-sapphires", name: "Blue Sapphires", hue: "blue", group: "sapphire",
    tagline: "The classical blue",
    description: "From the velvety cornflower of Ceylon to the deep royal blues of Madagascar — the colour that made sapphire a byword for rarity." },
  { slug: "pink-sapphires", name: "Pink Sapphires", hue: "pink", group: "sapphire",
    tagline: "Between rose and ruby",
    description: "Delicate blush to vivid hot pink — corundum in its most romantic register." },
  { slug: "white-sapphires", name: "White Sapphires", hue: "white", group: "sapphire",
    tagline: "Clarity without colour",
    description: "Bright, brilliant and entirely colourless — an enduring natural alternative to the diamond." },

  { slug: "green-zircon", name: "Green Zircon", hue: "zircon", group: "gemstone",
    tagline: "Fire without the diamond",
    description: "A natural gem, not to be confused with synthetic cubic zirconia. Zircon's high dispersion gives it a fire close to diamond's, and green is among its rarer colours." },
];

export const collections: Collection[] = authored
  .map((c) => {
    const stones = stonesIn(c.slug);
    return {
      ...c,
      image: (stones.find((p) => p.slug === covers[c.slug]) ?? stones.find((p) => p.images?.length))?.images?.[0],
      ...(c.group === "curated" ? {} : { stock: stones.length }),
    };
  })
  // A collection with no photographed stones has nothing to show.
  .filter((c) => c.image);

export const collectionsBySlug = new Map(collections.map((c) => [c.slug, c]));

export const sapphireCollections = collections.filter((c) => c.group === "sapphire");
export const gemstoneCollections = collections.filter((c) => c.group === "gemstone");
