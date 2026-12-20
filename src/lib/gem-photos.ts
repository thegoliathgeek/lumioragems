import { productsBySlug } from "@/data/products";

/**
 * Every photograph on the site comes from public/gems/, through the catalogue.
 * Pages that need a picture name a stone (and optionally which of its photos)
 * rather than a file, so the image always exists and always shows a real stone.
 */
export function gemPhoto(slug: string, index = 0): string {
  const src = productsBySlug.get(slug)?.images?.[index];
  if (!src) throw new Error(`No photo ${index} for stone "${slug}" in public/gems/`);
  return src;
}
