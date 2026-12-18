import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  Download,
  X,
} from 'lucide-react';
import { Button } from '@waveso/ui/button';
import { PageHero } from '@/components/page-hero';
import { AnimateOnView } from '@/components/animate';
import { Logomark } from '@/components/logomark';
import {
  Card,
  CardContent,
} from '@/components/card';
import { discordUrl } from '@/lib/shared';
import { cn } from '@/lib/cn';
import { ColorSwatch, CopyButton } from './brand-kit';

const DESCRIPTION =
  'Brand assets from Intuition Box: logos, colors, typography, and guidelines. Download the kit, or read the guidelines below.';

const BRAND_KIT_URL = '/brand/intuition-box-brand-assets.zip';

export const metadata: Metadata = {
  title: 'Brand',
  description: DESCRIPTION,
};

const CORE_COLORS = [
  {
    name: 'Mint',
    token: '--color-ib-brand',
    hex: '#8DF1C9',
    rgb: '141, 241, 201',
  },
  {
    name: 'Deep green',
    token: '--color-ib-brand-dark',
    hex: '#101D18',
    rgb: '16, 29, 24',
  },
  {
    name: 'Black',
    token: '--color-ib-black',
    hex: '#0B1013',
    rgb: '11, 16, 19',
  },
  {
    name: 'Off-white',
    token: '--color-ib-white',
    hex: '#F6F6F6',
    rgb: '246, 246, 246',
  },
  {
    name: 'Gray',
    token: '--color-ib-gray',
    hex: '#454545',
    rgb: '69, 69, 69',
  },
] as const;

const ACCENT_COLORS = [
  {
    name: 'Teal',
    token: '--color-ib-teal',
    hex: '#68DBF1',
    rgb: '104, 219, 241',
  },
  {
    name: 'Lilac',
    token: '--color-ib-lilac',
    hex: '#D1AEF1',
    rgb: '209, 174, 241',
  },
  {
    name: 'Purple',
    token: '--color-ib-purple',
    hex: '#9F9FFE',
    rgb: '159, 159, 254',
  },
  {
    name: 'Yellow',
    token: '--color-ib-yellow',
    hex: '#FEF42C',
    rgb: '254, 244, 44',
  },
  {
    name: 'Orange',
    token: '--color-ib-orange',
    hex: '#FC7840',
    rgb: '252, 120, 64',
  },
  {
    name: 'Red',
    token: '--color-ib-red',
    hex: '#FB3372',
    rgb: '251, 51, 114',
  },
] as const;

const DOWNLOAD_LINK_CLASS =
  'inline-flex items-center rounded-lg border border-fd-border px-2.5 py-1.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:border-ib-brand/40 hover:text-fd-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ib-brand/50';

interface AssetCardProps {
  title: string;
  note?: string;
  previewSrc: string;
  previewAlt: string;
  previewClassName?: string;
  svgSrc?: string;
  pngSrc?: string;
}

function AssetCard({
  title,
  note,
  previewSrc,
  previewAlt,
  previewClassName,
  svgSrc,
  pngSrc,
}: AssetCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
      <div
        className={cn(
          'flex h-44 items-center justify-center p-8',
          previewClassName,
        )}
      >
        <img
          src={previewSrc}
          alt={previewAlt}
          className="max-h-24 w-auto object-contain"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-fd-border p-4">
        <div>
          <p className="m-0 text-sm font-medium text-fd-foreground">{title}</p>
          {note && (
            <p className="m-0 mt-0.5 text-xs text-fd-muted-foreground">
              {note}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {svgSrc && <CopyButton label="Copy SVG" src={svgSrc} />}
          {svgSrc && (
            <a href={svgSrc} download className={DOWNLOAD_LINK_CLASS}>
              SVG
            </a>
          )}
          {pngSrc && (
            <a href={pngSrc} download className={DOWNLOAD_LINK_CLASS}>
              PNG
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-ib-brand">
      {children}
    </p>
  );
}

export default function BrandPage() {
  return (
    <main>
      <PageHero
        tone="mint"
        before={<Logomark size={56} />}
        title="Intuition Box brand."
        description={DESCRIPTION}
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            className="bg-ib-brand text-ib-brand-dark hover:bg-ib-brand hover:opacity-80"
            render={<a href="#brand-assets" />}
          >
            Brand assets
          </Button>
        </div>
      </PageHero>

      {/* Brand assets intro */}
      <AnimateOnView>
        <section
          id="brand-assets"
          className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-16 md:px-8"
        >
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div className="max-w-2xl">
              <SectionLabel>Brand assets</SectionLabel>
              <h2 className="m-0 text-3xl font-semibold sm:text-4xl">
                Brand assets.
              </h2>
              <p className="mb-0 mt-4 text-fd-muted-foreground">
                Download our logos and follow the guidelines below. You can use
                them to write about Intuition Box without asking first.
              </p>
            </div>
            <Button
              className="bg-ib-brand text-ib-brand-dark hover:bg-ib-brand hover:opacity-80"
              render={<a href={BRAND_KIT_URL} download />}
            >
              Download all brand assets
              <Download aria-hidden className="size-4" />
            </Button>
          </div>
        </section>
      </AnimateOnView>

      {/* Naming */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
          <div className="grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div>
              <SectionLabel>Naming</SectionLabel>
              <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
                What the brand stands for, and how to write it.
              </h2>
              <p className="mb-0 mt-4 text-fd-muted-foreground">
                Intuition Box is the coordination layer for the Intuition
                ecosystem. We fund work, govern decisions, and grow the builder
                community.
              </p>
            </div>
            <div className="grid gap-4">
              <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
                <h3 className="m-0 text-base font-semibold text-fd-foreground">
                  The name
                </h3>
                <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                  “Intuition Box” is always written as two words, with a
                  capital “I” and a capital “B”. Keep it as one name. Don&apos;t
                  shorten it to “IB” in running text.
                </p>
              </div>
              <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
                <h3 className="m-0 text-base font-semibold text-fd-foreground">
                  Intuition vs. Intuition Box
                </h3>
                <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                  “Intuition” refers to the underlying protocol and ecosystem.
                  “Intuition Box” refers to the organization and community that
                  funds work, governs decisions, and grows that ecosystem.
                </p>
              </div>
              <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
                <h3 className="m-0 text-base font-semibold text-fd-foreground">
                  Product names
                </h3>
                <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                  Use the official names and capitalization for sections of the
                  site: “Missions,” “Spotlights,” “Learn,” “Ecosystem,” and
                  “Docs.” “Intuition Box DAO” is used when specifically
                  referring to on-chain governance.
                </p>
              </div>
            </div>
          </div>
        </section>
      </AnimateOnView>

      {/* Symbol */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
          <div className="mb-8 max-w-2xl">
            <SectionLabel>Symbol</SectionLabel>
            <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
              The logomark.
            </h2>
            <p className="mb-0 mt-4 text-fd-muted-foreground">
              The logomark is a six-piece box arranged around a single circular
              node. It is built from simple rounded polygons and stays legible
              from app icons to large-format artwork.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <AssetCard
              title="White logomark on dark"
              note="For dark surfaces"
              previewSrc="/brand/logomark-dark.svg"
              previewAlt="White Intuition Box logomark on a deep green background"
              previewClassName="bg-ib-brand-dark"
              svgSrc="/brand/logomark-dark.svg"
              pngSrc="/brand/logomark-dark.png"
            />
            <AssetCard
              title="Black logomark on light"
              note="For light surfaces"
              previewSrc="/brand/logomark-light.svg"
              previewAlt="Black Intuition Box logomark on a white background"
              previewClassName="bg-ib-white"
              svgSrc="/brand/logomark-light.svg"
              pngSrc="/brand/logomark-light.png"
            />
          </div>

          {/* Wordmark & lockup guidance */}
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col">
              <SectionLabel>Wordmark</SectionLabel>
              <h3 className="m-0 text-xl font-semibold">Intuition Box</h3>
              <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                The name is set in Google Sans Flex SemiBold with tight
                tracking. Use it on its own where the logomark already appears
                nearby, and don&apos;t retype it in another font.
              </p>
              <div className="mt-6 flex h-40 flex-1 items-center justify-center rounded-2xl border border-fd-border bg-fd-card p-8">
                <span className="text-3xl font-semibold tracking-tight text-fd-foreground">
                  Intuition Box
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <SectionLabel>Lockup</SectionLabel>
              <h3 className="m-0 text-xl font-semibold">Logomark + wordmark</h3>
              <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                Pair the logomark to the left of the wordmark with clear space
                between them. Scale both together and keep their proportions
                intact.
              </p>
              <div className="mt-6 flex h-40 flex-1 items-center justify-center gap-4 rounded-2xl border border-fd-border bg-fd-card p-8">
                <Logomark size={32} />
                <span className="text-2xl font-semibold tracking-tight text-fd-foreground">
                  Intuition Box
                </span>
              </div>
            </div>
          </div>

          {/* App icon */}
          <div className="mt-16">
            <div className="mb-8 max-w-2xl">
              <SectionLabel>App icon</SectionLabel>
              <h3 className="m-0 text-xl font-semibold">Rounded-square icon.</h3>
              <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                Use the app icon for favicons, social avatars, and app
                listings. Keep the rounded-square container intact.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <AssetCard
                title="App icon — black mark"
                note="White tile, black mark"
                previewSrc="/brand/icon-dark.svg"
                previewAlt="Intuition Box app icon with a black mark on a white rounded square"
                previewClassName="bg-[radial-gradient(circle_at_center,#1d332b_0%,#101d18_70%)]"
                svgSrc="/brand/icon-dark.svg"
                pngSrc="/brand/icon-dark.png"
              />
              <AssetCard
                title="App icon — white mark"
                note="Black tile, white mark"
                previewSrc="/brand/icon-light.svg"
                previewAlt="Intuition Box app icon with a white mark on a black rounded square"
                previewClassName="bg-[radial-gradient(circle_at_center,#1d332b_0%,#101d18_70%)]"
                svgSrc="/brand/icon-light.svg"
                pngSrc="/brand/icon-light.png"
              />
            </div>
          </div>
        </section>
      </AnimateOnView>

      {/* Logo usage */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
          <div className="mb-8 max-w-2xl">
            <SectionLabel>Logo usage</SectionLabel>
            <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
              Give it room, keep it legible.
            </h2>
            <p className="mb-0 mt-4 text-fd-muted-foreground">
              These rules apply to the logomark and app icon. Leave them as
              they are, scale them proportionally, and keep them clear of other
              elements.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-fd-border bg-fd-card p-6">
              <div className="flex h-48 items-center justify-center">
                <div className="flex size-40 items-center justify-center rounded-2xl border border-dashed border-ib-brand/60">
                  <Logomark size={64} />
                </div>
              </div>
              <h3 className="m-0 mt-5 text-base font-semibold text-fd-foreground">
                Clear space
              </h3>
              <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                Leave a margin of one-third of the logomark&apos;s width (x) on
                every side.
              </p>
            </div>
            <div className="rounded-2xl border border-fd-border bg-fd-card p-6">
              <div className="flex h-48 flex-col items-center justify-center gap-6">
                <div className="flex items-end gap-8">
                  <div className="flex flex-col items-center gap-2">
                    <Logomark size={32} />
                    <span className="text-[11px] text-fd-muted-foreground">
                      32px
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <Logomark size={16} />
                    <span className="text-[11px] text-fd-muted-foreground">
                      16px min
                    </span>
                  </div>
                </div>
              </div>
              <h3 className="m-0 mt-5 text-base font-semibold text-fd-foreground">
                Minimum size
              </h3>
              <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                Keep the logomark and app icon at least 16px tall. Scale them
                only in proportion.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
              <div className="flex h-28 items-center justify-center">
                <Logomark size={48} className="scale-x-[1.6]" />
              </div>
              <p className="m-0 mt-4 flex items-center gap-2 text-sm text-fd-muted-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ib-red/15 text-ib-red">
                  <X aria-hidden className="size-3" />
                </span>
                Don&apos;t stretch it
              </p>
            </div>
            <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
              <div className="flex h-28 items-center justify-center">
                <Logomark size={48} className="fill-ib-red" />
              </div>
              <p className="m-0 mt-4 flex items-center gap-2 text-sm text-fd-muted-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ib-red/15 text-ib-red">
                  <X aria-hidden className="size-3" />
                </span>
                Don&apos;t recolor it
              </p>
            </div>
            <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
              <div className="flex h-28 items-center justify-center">
                <Logomark size={48} className="rotate-45" />
              </div>
              <p className="m-0 mt-4 flex items-center gap-2 text-sm text-fd-muted-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ib-red/15 text-ib-red">
                  <X aria-hidden className="size-3" />
                </span>
                Don&apos;t rotate it
              </p>
            </div>
            <div className="rounded-2xl border border-fd-border bg-fd-card p-5">
              <div className="flex h-28 items-center justify-center">
                <Logomark
                  size={48}
                  className="blur-[1.5px] drop-shadow-[0_0_14px_rgba(141,241,201,0.9)]"
                />
              </div>
              <p className="m-0 mt-4 flex items-center gap-2 text-sm text-fd-muted-foreground">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ib-red/15 text-ib-red">
                  <X aria-hidden className="size-3" />
                </span>
                Don&apos;t add effects
              </p>
            </div>
          </div>
        </section>
      </AnimateOnView>

      {/* Colors */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
          <div className="mb-8 max-w-2xl">
            <SectionLabel>Colors</SectionLabel>
            <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
              Mint, deep green, and off-white.
            </h2>
            <p className="mb-0 mt-4 text-fd-muted-foreground">
              Mint is the primary brand color. Use deep green and off-white for
              surfaces and text, and keep the accents for categories, tags, and
              highlights. Click any swatch to copy its hex value.
            </p>
          </div>

          <h3 className="m-0 mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-fd-muted-foreground">
            Core
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_COLORS.map((color) => (
              <ColorSwatch key={color.name} {...color} />
            ))}
          </div>

          <h3 className="m-0 mb-4 mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-fd-muted-foreground">
            Accents
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACCENT_COLORS.map((color) => (
              <ColorSwatch key={color.name} {...color} />
            ))}
          </div>
        </section>
      </AnimateOnView>

      {/* Typography */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
          <div className="mb-8 max-w-2xl">
            <SectionLabel>Typography</SectionLabel>
            <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
              One typeface, clear hierarchy.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-fd-border bg-fd-card p-8">
              <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-ib-brand">
                Google Sans Flex
              </p>
              <p className="mb-0 mt-6 text-6xl font-semibold tracking-tight text-fd-foreground">
                Aa
              </p>
              <p className="mb-0 mt-4 text-2xl font-semibold tracking-tight text-fd-foreground">
                Intuition Box
              </p>
              <p className="mb-0 mt-3 text-sm leading-relaxed text-fd-muted-foreground">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz
                <br />
                0123456789
              </p>
            </div>

            <div className="flex flex-col gap-6 rounded-2xl border border-fd-border bg-fd-card p-8">
              <div>
                <h3 className="m-0 text-lg font-semibold text-fd-foreground">
                  Google Sans Flex
                </h3>
                <p className="mb-0 mt-2 text-sm text-fd-muted-foreground">
                  Sets everything from headlines to buttons. Hierarchy comes
                  from size, weight, and color — not from a second typeface.
                </p>
              </div>

              <ul className="m-0 flex list-none flex-col gap-4 p-0 text-sm">
                <li className="flex items-baseline justify-between gap-4 border-t border-fd-border pt-4">
                  <span className="text-fd-muted-foreground">
                    Display &amp; headings
                  </span>
                  <span className="font-semibold text-fd-foreground">
                    Semibold · tight tracking
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4 border-t border-fd-border pt-4">
                  <span className="text-fd-muted-foreground">Body &amp; UI</span>
                  <span className="font-medium text-fd-foreground">
                    Regular · Medium
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4 border-t border-fd-border pt-4">
                  <span className="text-fd-muted-foreground">Labels</span>
                  <span className="font-semibold text-fd-foreground">
                    Semibold · uppercase
                  </span>
                </li>
              </ul>

              <Button
                variant="outline"
                className="mt-auto self-start"
                render={
                  <a
                    href="https://fonts.google.com/specimen/Google+Sans+Flex"
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                Get Google Sans Flex
                <ArrowUpRight aria-hidden className="size-4" />
              </Button>
            </div>
          </div>
        </section>
      </AnimateOnView>

      {/* Artwork and profile */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
          <div className="mb-8 max-w-2xl">
            <SectionLabel>Artwork</SectionLabel>
            <h2 className="m-0 text-2xl font-semibold sm:text-3xl">
              Social and artwork.
            </h2>
            <p className="mb-0 mt-4 text-fd-muted-foreground">
              Use these in articles, community posts, and presentations to show
              Intuition Box in context.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-[0.75fr_1.25fr]">
            <article className="flex flex-col overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
              <div className="relative flex aspect-square items-center justify-center p-8">
                <Image
                  src="/brand/profile.png"
                  alt="Intuition Box profile mark: black logomark on white"
                  width={1024}
                  height={1024}
                  className="h-full w-full rounded-2xl object-contain"
                />
              </div>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-fd-border p-4">
                <div>
                  <p className="m-0 text-sm font-medium text-fd-foreground">
                    Profile mark
                  </p>
                  <p className="m-0 mt-0.5 text-xs text-fd-muted-foreground">
                    1024 × 1024 PNG
                  </p>
                </div>
                <a
                  href="/brand/profile.png"
                  download
                  className={DOWNLOAD_LINK_CLASS}
                >
                  PNG
                </a>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
              <div className="relative aspect-video w-full bg-black">
                <Image
                  src="/brand/world-of-assets.png"
                  alt="World of Assets artwork: constellation lines, circles, and mint and lilac nodes on black"
                  fill
                  sizes="(max-width: 768px) 100vw, 700px"
                  className="object-cover"
                />
              </div>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-fd-border p-4">
                <div>
                  <p className="m-0 text-sm font-medium text-fd-foreground">
                    World of Assets
                  </p>
                  <p className="m-0 mt-0.5 text-xs text-fd-muted-foreground">
                    3200 × 1800 PNG
                  </p>
                </div>
                <a
                  href="/brand/world-of-assets.png"
                  download
                  className={DOWNLOAD_LINK_CLASS}
                >
                  PNG
                </a>
              </div>
            </article>
          </div>
        </section>
      </AnimateOnView>

      {/* CTA */}
      <AnimateOnView>
        <section className="mx-auto max-w-5xl px-6 pb-24 md:px-8">
          <Card
            variant="interactive"
            className="w-full rounded-3xl border-ib-brand-dark bg-linear-to-b from-fd-card from-50% to-ib-brand-dark text-center ring-ib-brand-dark"
          >
            <CardContent className="relative flex flex-col items-center gap-4 overflow-hidden px-8 py-12 sm:px-16">
              <SectionLabel>Get involved</SectionLabel>
              <h2 className="m-0 text-3xl font-semibold">
                Build with Intuition Box.
              </h2>
              <p className="m-0 max-w-xl text-fd-muted-foreground">
                Fund work, govern decisions, and shape the Intuition ecosystem
                with a coordination protocol for everyone.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4 max-sm:w-full max-sm:flex-col">
                <Button
                  className="bg-ib-brand text-ib-brand-dark hover:bg-ib-brand hover:opacity-60"
                  size="lg"
                  render={<Link href="/missions" />}
                >
                  Explore missions
                </Button>
                <Button
                  className="bg-ib-white text-ib-brand-dark hover:bg-ib-white hover:opacity-60"
                  size="lg"
                  render={
                    <a
                      href={discordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Join the community
                </Button>
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full bg-assets-art bg-cover bg-center bg-no-repeat opacity-10"
              />
            </CardContent>
          </Card>
        </section>
      </AnimateOnView>
    </main>
  );
}
