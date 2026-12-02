import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Arrow } from '@/components/SiteHeader';

/**
 * The hero: the page's one display headline in the serif, "actually" in italic,
 * one line of copy, the primary and a quiet link, then the three promises. Beside it two staggered portrait photographs on a square
 * beige plate (stacked and centred below lg), with the woven label ("Made for Chai Society",
 * linking to their Instagram) across the plate's corner. Shares the header's container so every edge lines up with the
 * logo and the button. Server component.
 */

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

const PROMISES = ['Premium Quality', 'Unlimited Customization', 'No Upcharges'] as const;

/** The hero's own photographs (not the stock manifest in lib/photos). */
const TILES = [
  {
    photo: {
      src: '/photos/hero-selfie-striped-crew.webp',
      width: 768,
      height: 1024,
      alt: 'A woman in sunglasses holds up a phone for a selfie, wearing a green-striped crewneck with an embroidered chest graphic.',
      objectPosition: '45% 50%',
    },
    wrap: '',
  },
  {
    photo: {
      src: '/photos/hero-chai-tote-door.webp',
      width: 1290,
      height: 1704,
      alt: 'A woman opens a café door with a cream canvas tote, embroidered “chai society”, over her shoulder.',
      objectPosition: '50% 50%',
    },
    wrap: 'translate-y-[12%]',
  },
] as const;

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip bg-paper text-ink">
      <div className="mx-auto w-full max-w-[1536px] px-5 pt-8 sm:px-8 sm:pt-12 lg:px-14 lg:pt-0">
        {/* lg+: fills the first screen below the 92px header, content centred; capped so very tall screens don't drift apart. */}
        <div className="lg:relative lg:grid lg:min-h-[min(calc(100svh-92px),56rem)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:pb-16 lg:pt-8 xl:gap-24">
          {/* Text. From lg the column is exactly as tall as the collage beside it (its height
              restated from the column's own width: two 40:59 photographs plus the plate's lip).
              The headline is the varsity face, three lines of condensed caps hung on the
              photographs' top edge, with the serif lede answering it; the actions sit on the
              plate's bottom edge and the promises run under them as fine print. */}
          <div className="lg:[container-type:inline-size]">
            <div className="relative lg:flex lg:min-h-[calc(68.81cqw-14.75px)] lg:flex-col lg:justify-between">
              <div>
                <h1
                  id="hero-title"
                  className="enter text-balance text-center font-[family-name:var(--font-varsity)] text-[clamp(2.75rem,12vw,5rem)] font-bold uppercase leading-[0.9] tracking-[-0.005em] lg:text-left lg:text-[12.6cqw] xl:text-[min(14cqw,6rem)] lg:leading-[0.88] lg:[text-box:trim-both_cap_alphabetic] lg:[text-wrap:wrap]"
                  style={d(40)}
                >
                  <span className="lg:block lg:whitespace-nowrap">Apparel your </span>
                  <span className="lg:block lg:whitespace-nowrap">members actually </span>
                  <span className="lg:block lg:whitespace-nowrap">want to wear.</span>
                </h1>

                <p
                  className="enter t-lead mx-auto mt-6 max-w-[24rem] text-balance text-center sm:mt-8 sm:max-w-[34rem] lg:mx-0 lg:mt-6 lg:max-w-none lg:text-left lg:text-[clamp(1.125rem,3.5cqw,1.4375rem)] lg:leading-[1.35] xl:mt-9"
                  style={d(200)}
                >
                  Made like the brands they already buy, with your name on it.
                </p>
              </div>

              <div
                className="enter relative z-10 mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 lg:mt-6 lg:justify-start"
                style={d(280)}
              >
                <Link href="/quote" className="btn-blue lg:px-7 lg:text-[15px] lg:tracking-[0.12em]">
                  Start a collection <Arrow className="h-[13px] w-[18px]" />
                </Link>
                <Link href="/catalog" className="link-arrow lg:text-[15px] lg:tracking-[0.12em]">
                  <span className="link-u">Browse the catalog</span>
                  <Arrow className="h-[11px] w-[15px]" />
                </Link>
              </div>

              {/* The promises: fine print under the actions, split by short hairlines. */}
              <ul
                aria-label="Every collection"
                className="enter t-spec fg-muted relative z-10 mt-8 flex flex-col items-center gap-y-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4 lg:absolute lg:inset-x-0 lg:top-full lg:mt-6 lg:flex-nowrap lg:justify-start"
                style={d(360)}
              >
                {PROMISES.map((t, i) => (
                  <li key={t} className="flex items-center gap-4 whitespace-nowrap">
                    {i > 0 && <span aria-hidden className="hidden h-3 w-px bg-ink/30 sm:block" />}
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Two portraits, staggered on a square beige plate. */}
          <div className="enter relative mx-auto mt-12 w-full max-w-[640px] pb-[9%] sm:mt-16 lg:mx-0 lg:mt-0 lg:max-w-none lg:pb-[7%]" style={d(380)}>
            <div aria-hidden className="absolute bottom-0 left-[14%] right-0 top-[16%] bg-beige lg:left-[10%] lg:top-[18%]" />
            <div className="relative grid grid-cols-2 gap-3 pr-[4%] sm:gap-5 lg:pr-[5%]">
              {TILES.map(({ photo, wrap }) => (
                <div key={photo.src} className={wrap}>
                  <div className="photo grade grain relative aspect-[40/59]">
                    <Image
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      priority
                      sizes="(min-width: 1536px) 22vw, (min-width: 1024px) 24vw, 46vw"
                      style={{ objectPosition: photo.objectPosition }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {/* The woven label names the club in the photos and links to their Instagram. */}
            <a
              href="https://www.instagram.com/thechaisocietyaz/"
              target="_blank"
              rel="noopener noreferrer"
              className="woven woven-lg group absolute bottom-[3%] left-[2%] max-w-[min(92%,24rem)] !whitespace-normal transition-colors hover:bg-ash focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:bottom-[4%]"
            >
              <span className="min-w-0 leading-tight [overflow-wrap:anywhere]">
                Made for <span className="underline decoration-transparent underline-offset-[3px] transition-colors group-hover:decoration-current">Chai Society</span>
                <span className="sr-only"> (opens their Instagram in a new tab)</span>
              </span>
            </a>
          </div>

        </div>

        {/* Divider: sits just below the fold on lg+, so the first screen is the hero alone. */}
        <div className="mx-auto flex max-w-[1052px] items-center gap-4 pb-0 pt-16 sm:gap-6 lg:pt-8">
          <span aria-hidden className="h-px flex-1 bg-ink/40" />
          <span className="t-eyebrow whitespace-nowrap text-ink">Try it on the signature hoodie</span>
          <span aria-hidden className="h-px flex-1 bg-ink/40" />
        </div>
      </div>
    </section>
  );
}
