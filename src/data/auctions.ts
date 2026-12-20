import type { Lot } from "@/types";

/**
 * The weekly timed session.
 *
 * Every figure here is in the base currency (AUD — see
 * `src/lib/currency/currencies.ts`), like the catalogue. A lot carries only
 * what the sale adds: a lot number, an opening bid, an estimate, a reserve and
 * a place on the closing ladder. The stone itself is the catalogue record
 * named by `productSlug`, so photography, weight, origin and certificate are
 * authored once and never drift between the shop and the sale room.
 *
 * Times are relative rather than absolute. `closesAfterMinutes` and each seed
 * bid's `atMinute` are offsets from the session opening, which
 * `sessionWindow()` resolves to the coming Sunday. That keeps the fixture
 * honest whichever week it is read in; a backend supplies real timestamps and
 * the shape is unchanged.
 */

export const auctionCopy = {
  id: "LGA-2026-W39",
  slug: "sunday-session",
  title: "The Sunday Session",
  subtitle: "Nine stones, one hour, no buyer's premium",
  timeLabel: "7:00 pm AEST · 2:30 pm IST",
  intro:
    "A short, curated session of stones from the same vaults that supply the shop — each one certified, photographed unset, and sent on approval before you pay. Lots close two minutes apart on a ladder, and a bid in the final two minutes carries the lot another two, so nothing is won on the clock alone.",
  terms: [
    "Your winning bid is the price of the lot. There is no buyer's premium.",
    "Bids are binding. A registered bid cannot be withdrawn once the lot closes.",
    "Lots close on a ladder, two minutes apart. A bid inside the last two minutes extends that lot by two minutes.",
    "A lot marked no reserve sells to the highest bid, whatever it is. Where a reserve is set, the lot is passed if bidding stops short of it.",
    "Every stone ships insured and arrives with its certificate. The 14-day assurance applies to auction lots exactly as it does to the shop.",
  ],
} as const;

export const auctionLots: Lot[] = [
  {
    id: "LGA-L01",
    slug: "lot-1-green-zircon-2-11ct",
    lotNumber: 1,
    productSlug: "green-zircon-2-11ct",
    openingBid: 400,
    estimate: [600, 800],
    closesAfterMinutes: 8,
    seedBids: [
      { paddle: "Paddle 2184", amount: 400, atMinute: 1 },
      { paddle: "Paddle 3071", amount: 450, atMinute: 2 },
      { paddle: "Paddle 2184", amount: 500, atMinute: 4, auto: true },
      { paddle: "Paddle 5920", amount: 550, atMinute: 6 },
    ],
  },
  {
    id: "LGA-L02",
    slug: "lot-2-green-zircon-3-37ct",
    lotNumber: 2,
    productSlug: "green-zircon-3-37ct",
    openingBid: 550,
    estimate: [850, 1_100],
    closesAfterMinutes: 14,
    seedBids: [
      { paddle: "Paddle 1466", amount: 550, atMinute: 2 },
      { paddle: "Paddle 4432", amount: 600, atMinute: 5 },
      { paddle: "Paddle 1466", amount: 650, atMinute: 8, auto: true },
      { paddle: "Paddle 7318", amount: 700, atMinute: 11 },
      { paddle: "Paddle 1466", amount: 750, atMinute: 13, auto: true },
    ],
  },
  {
    id: "LGA-L03",
    slug: "lot-3-white-sapphire-1-14ct-no-1",
    lotNumber: 3,
    productSlug: "white-sapphire-1-14ct-no-1",
    openingBid: 550,
    estimate: [900, 1_150],
    reserve: 800,
    closesAfterMinutes: 20,
    seedBids: [
      { paddle: "Paddle 5920", amount: 550, atMinute: 3 },
      { paddle: "Paddle 3071", amount: 600, atMinute: 6 },
      { paddle: "Paddle 5920", amount: 700, atMinute: 9, auto: true },
      { paddle: "Paddle 2184", amount: 750, atMinute: 12 },
      { paddle: "Paddle 5920", amount: 800, atMinute: 15, auto: true },
      { paddle: "Paddle 2184", amount: 850, atMinute: 18 },
    ],
  },
  {
    id: "LGA-L04",
    slug: "lot-4-blue-sapphire-pair-0-64ctw",
    lotNumber: 4,
    productSlug: "blue-sapphire-pair-0-64ctw",
    openingBid: 700,
    estimate: [1_100, 1_400],
    reserve: 1_050,
    closesAfterMinutes: 26,
    seedBids: [
      { paddle: "Paddle 7318", amount: 700, atMinute: 4 },
      { paddle: "Paddle 1466", amount: 750, atMinute: 9 },
      { paddle: "Paddle 7318", amount: 800, atMinute: 13, auto: true },
      { paddle: "Paddle 4432", amount: 850, atMinute: 17 },
      { paddle: "Paddle 7318", amount: 950, atMinute: 20, auto: true },
      { paddle: "Paddle 4432", amount: 1_000, atMinute: 22 },
      { paddle: "Paddle 7318", amount: 1_100, atMinute: 24, auto: true },
    ],
  },
  {
    id: "LGA-L05",
    slug: "lot-5-blue-sapphire-0-75ct",
    lotNumber: 5,
    productSlug: "blue-sapphire-0-75ct",
    openingBid: 800,
    estimate: [1_250, 1_550],
    reserve: 1_150,
    closesAfterMinutes: 32,
    seedBids: [
      { paddle: "Paddle 3071", amount: 800, atMinute: 6 },
      { paddle: "Paddle 2184", amount: 850, atMinute: 11 },
      { paddle: "Paddle 3071", amount: 900, atMinute: 16, auto: true },
      { paddle: "Paddle 5920", amount: 1_000, atMinute: 20 },
      { paddle: "Paddle 3071", amount: 1_050, atMinute: 24, auto: true },
      { paddle: "Paddle 5920", amount: 1_100, atMinute: 27 },
      { paddle: "Paddle 3071", amount: 1_200, atMinute: 30, auto: true },
    ],
  },
  {
    id: "LGA-L06",
    slug: "lot-6-green-zircon-6-42ct",
    lotNumber: 6,
    productSlug: "green-zircon-6-42ct",
    openingBid: 950,
    estimate: [1_500, 1_900],
    reserve: 1_450,
    closesAfterMinutes: 38,
    seedBids: [
      { paddle: "Paddle 4432", amount: 950, atMinute: 8 },
      { paddle: "Paddle 1466", amount: 1_050, atMinute: 14 },
      { paddle: "Paddle 4432", amount: 1_100, atMinute: 19, auto: true },
      { paddle: "Paddle 7318", amount: 1_200, atMinute: 24 },
      { paddle: "Paddle 4432", amount: 1_300, atMinute: 28, auto: true },
      { paddle: "Paddle 7318", amount: 1_350, atMinute: 32 },
      { paddle: "Paddle 4432", amount: 1_400, atMinute: 35, auto: true },
    ],
  },
  {
    id: "LGA-L07",
    slug: "lot-7-deep-blue-sapphire-1-14ct",
    lotNumber: 7,
    productSlug: "deep-blue-sapphire-1-14ct",
    openingBid: 1_150,
    estimate: [1_750, 2_200],
    reserve: 1_650,
    closesAfterMinutes: 44,
    seedBids: [
      { paddle: "Paddle 2184", amount: 1_150, atMinute: 10 },
      { paddle: "Paddle 5920", amount: 1_200, atMinute: 16 },
      { paddle: "Paddle 2184", amount: 1_300, atMinute: 22, auto: true },
      { paddle: "Paddle 3071", amount: 1_400, atMinute: 27 },
      { paddle: "Paddle 2184", amount: 1_500, atMinute: 31, auto: true },
      { paddle: "Paddle 3071", amount: 1_600, atMinute: 36 },
      { paddle: "Paddle 2184", amount: 1_650, atMinute: 40, auto: true },
      { paddle: "Paddle 3071", amount: 1_750, atMinute: 43 },
    ],
  },
  {
    id: "LGA-L08",
    slug: "lot-8-pink-sapphire-1-32ct",
    lotNumber: 8,
    productSlug: "pink-sapphire-1-32ct",
    openingBid: 1_450,
    estimate: [2_300, 2_950],
    reserve: 2_200,
    closesAfterMinutes: 50,
    seedBids: [
      { paddle: "Paddle 1466", amount: 1_450, atMinute: 12 },
      { paddle: "Paddle 7318", amount: 1_500, atMinute: 20 },
      { paddle: "Paddle 1466", amount: 1_650, atMinute: 26, auto: true },
      { paddle: "Paddle 4432", amount: 1_800, atMinute: 32 },
      { paddle: "Paddle 1466", amount: 1_950, atMinute: 38, auto: true },
      { paddle: "Paddle 4432", amount: 2_100, atMinute: 43 },
      { paddle: "Paddle 1466", amount: 2_250, atMinute: 47, auto: true },
      { paddle: "Paddle 4432", amount: 2_300, atMinute: 49 },
    ],
  },
  {
    id: "LGA-L09",
    slug: "lot-9-blue-sapphire-2-23ct",
    lotNumber: 9,
    productSlug: "blue-sapphire-2-23ct",
    openingBid: 2_950,
    estimate: [4_700, 5_900],
    reserve: 4_300,
    closesAfterMinutes: 56,
    seedBids: [
      { paddle: "Paddle 5920", amount: 2_950, atMinute: 15 },
      { paddle: "Paddle 2184", amount: 3_050, atMinute: 24 },
      { paddle: "Paddle 5920", amount: 3_250, atMinute: 31, auto: true },
      { paddle: "Paddle 3071", amount: 3_450, atMinute: 37 },
      { paddle: "Paddle 5920", amount: 3_650, atMinute: 42, auto: true },
      { paddle: "Paddle 3071", amount: 3_800, atMinute: 46 },
      { paddle: "Paddle 5920", amount: 4_000, atMinute: 50, auto: true },
      { paddle: "Paddle 3071", amount: 4_200, atMinute: 53 },
      { paddle: "Paddle 5920", amount: 4_400, atMinute: 55, auto: true },
    ],
  },
];

export const lotsBySlug = new Map(auctionLots.map((lot) => [lot.slug, lot]));
