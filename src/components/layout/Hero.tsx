import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { gemPhoto } from "@/lib/gem-photos";

const heroStones = [
  gemPhoto("blue-sapphire-2-23ct"),
  gemPhoto("pink-sapphire-1-32ct"),
  gemPhoto("white-sapphire-1-14ct-no-1"),
  gemPhoto("green-zircon-5-59ct"),
];

/**
 * The hero reproduces the brand deck's title lockup: a gold copperplate word
 * riding across a wide-tracked serif wordmark.
 *
 * A full-bleed photograph runs behind both the lockup and the supporting copy,
 * down to the bottom of the banner, with the brand rose laid over
 * it as a tint rather than under it. The banner is deliberately held to about a
 * quarter of the viewport: the type is sized off `vh` as well as `vw` so a
 * short laptop screen shrinks the wordmark instead of pushing the copy below
 * the fold.
 *
 * The panel stays light on purpose. The script word is gold-500, which is a
 * low-contrast decorative accent by design — it disappears entirely on
 * anything as deep as rose-300 (1.6:1).
 */

export function Hero() {
  return (
    <section className="relative pt-(--spacing-header)">
      {/* ---- The panel: photograph + rose tint, running behind the lockup
           and the supporting copy, ending at the divider. ------------------ */}
      <div className="relative overflow-hidden">
        {/* 1. Base rose. Only ever seen where no photograph covers it, and
              while one is still loading. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-rose-100 via-rose-50 to-rose-100"
        />

        {/* 2. THE IMAGE PANEL — a row of stones from the catalogue on the
              right. The photographs are shot on white, so `mix-blend-multiply`
              drops the white out and the stones sit directly on the rose. */}
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 hidden w-[58%] items-center justify-end gap-2 pr-[4vw] md:flex"
        >
          {heroStones.map((src, index) => (
            <div key={src} className="relative aspect-square h-[78%] max-h-72">
              <Image
                src={src}
                alt=""
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 15vw, 18rem"
                className="object-contain mix-blend-multiply"
              />
            </div>
          ))}
        </div>

        {/* ---- Banner: the lockup, over the panel ------------------------ */}
        <div className="relative flex min-h-[20vh] items-end">
          <Container
            width="wide"
            className="relative z-10 pb-5 pt-6 lg:pt-8"
          >
            <div className="animate-(--animate-rise)">
              <p className="eyebrow mb-3">Lumiora Gemstones</p>

              <h1 className="relative">
                {/* The script word is decorative — repeated in an sr-only span
                    so the phrase reads as one line to a screen reader. */}
                <span
                  aria-hidden
                  className="script-accent block -mb-[0.28em] translate-x-1 text-[clamp(1.4rem,min(3.4vw,4.2vh),2.75rem)]"
                >
                  Crafted by
                </span>
                <span className="sr-only">Crafted by </span>
                <span className="block font-wordmark text-[clamp(1.9rem,min(7.4vw,8vh),5.5rem)] font-medium leading-[0.9] tracking-[0.04em] [font-variation-settings:'opsz'_96]">
                  NATURE
                </span>
              </h1>
            </div>
          </Container>
        </div>

        {/* ---- Supporting copy, still on the panel ----------------------- */}
        <Container width="wide" className="relative z-10 pb-7 pt-7 lg:pb-8 lg:pt-8">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
            <p className="max-w-2xl font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug text-ink-700">
              Rare by nature. Timeless by design.
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
              <Link
                href="/shop/all-sapphires"
                className="rounded-[2px] bg-ink-800 px-9 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-ivory-50 transition-all duration-500 hover:-translate-y-px hover:bg-gold-500"
              >
                Explore loose sapphires
              </Link>
              <Link
                href="/custom"
                className="rounded-[2px] border border-gold-400/60 px-9 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-ink-800 transition-all duration-500 hover:bg-gold-500 hover:text-ivory-50"
              >
                Create with Lumiora
              </Link>
            </div>
          </div>
        </Container>

        {/* 3. Legibility gradient, left only. Neutral rather than rose so the
              photograph keeps its own colour — it exists purely to lift the
              lockup and the paragraph off whatever the shot is doing behind
              them. Fully transparent by 65%, so the stones on the right are
              untouched. Sits above the image and below the type; the two
              Containers carry z-10. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ivory-50/90 from-0% via-ivory-50/50 via-30% to-transparent to-65%"
        />

        {/* 4. Bottom landing. Short on purpose — the photo now runs to the
              divider, so this only softens the last inch rather than
              dissolving the bottom third of the shot. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-b from-transparent to-ivory-100"
        />
      </div>
    </section>
  );
}
