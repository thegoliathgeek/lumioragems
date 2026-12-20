import { gemPhoto } from "@/lib/gem-photos";

export interface GalleryPiece {
  title: string;
  brief: string;
  image: string;
  year: string;
}

/** Past bespoke commissions, newest first. */
export const galleryPieces: GalleryPiece[] = [
  { title: "The Kolar Solitaire", brief: "A 3.2 ct unheated Ceylon blue in an East–West setting, 18k white gold, knife-edge band.", image: gemPhoto("blue-sapphire-1-22ct"), year: "2026" },
  { title: "Padma Three-Stone", brief: "Padparadscha centre flanked by peach sapphires, rose gold, hand-engraved gallery.", image: gemPhoto("pink-sapphire-1-32ct"), year: "2026" },
  { title: "The Teal Hexagon", brief: "A parti-coloured Australian teal in a bezel with a hidden halo, yellow gold.", image: gemPhoto("blue-sapphire-1-22ct", 2), year: "2025" },
  { title: "Grandmother's Reset", brief: "An inherited 2.4 ct yellow sapphire reset into a low-profile daily band.", image: gemPhoto("white-sapphire-1-14ct-no-1", 2), year: "2025" },
  { title: "Violet Pendant", brief: "Pear-cut violet sapphire, diamond-set bail, on a fine platinum chain.", image: gemPhoto("blue-sapphire-0-80ct", 5), year: "2025" },
  { title: "The Matched Drops", brief: "A matched pair of Ceylon blues as detachable drops on diamond studs.", image: gemPhoto("blue-sapphire-pair-0-64ctw"), year: "2024" },
];
