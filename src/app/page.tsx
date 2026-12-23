import { JsonLd } from "@/components/json-ld";
import { softwareApplicationJsonLd } from "@/lib/seo";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  CalendarDays,
  ChevronRight,
  CreditCard,
  GraduationCap,
  PlayCircle,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/button";
import { FeatureSection } from "@/components/landing/feature-sections";
import { AUDIENCES } from "@/lib/audiences";
import {
  HOME_SECTIONS,
  PriceStatement,
  ShortQuote,
  TESTIMONIALS,
} from "@/components/landing/home-blocks";
import { SkyScrim } from "@/components/sky-scrim";
import { Reveal, RevealGroup } from "@/components/reveal";
import {
  DEMO_URL,
  PRICE_PER_AIRCRAFT,
  SIGNUP_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  TRIAL_DAYS,
  OG_DEFAULTS,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} | Flight School Management Software`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    ...OG_DEFAULTS,
    title: `${SITE_NAME} | Flight School Management Software`,
    description: SITE_DESCRIPTION,
    url: "/",
  },
};

/*
 * The home page, rebuilt 2026-09-27 in the Linear style Tony picked after we
 * studied Linear, Raycast, Vercel, Stripe and Apple. What it copies:
 *
 * 1. THE PRODUCT, DRAWN BY HAND. HTML composites of the console (`components/landing/product-composites.tsx`): two panels, one
 *    overlapping the other, fading into the page at the edges. Rejected along
 *    the way: an abstract one-shape motion loop, real screenshots ("look so
 *    cheap"), and light mocks in a pinned tour ("I don't like this style").
 *    Every name and figure in them is invented.
 * 2. LINEAR'S SECTION PATTERN, VARIED. A two-line title, a paragraph and
 *    "Learn more", the composite, then a "Features" row of links, one section
 *    per module. Five identical sections in a row read as repetitive (Tony), so
 *    each has its own layout (`feature-sections.tsx`).
 *    Headings stay plain ("Maintenance tracking").
 * 3. THINGS HAPPEN AS YOU SCROLL. The hero window grows and flattens with the
 *    page scroll and its bookings land on load; each composite's back and front
 *    panels rise at different speeds (`.rise-back`, `.rise-front`), and its
 *    rows, bars and dots play once in view (`Moment`); the price statement
 *    fills word by word. CSS scroll-driven animation plus IntersectionObserver,
 *    no animation library, and readable with motion or JavaScript off.
 * 4. LIGHT, like every other page on the site (it was dark for a day; Tony
 *    moved it back for consistency). One accent, status colours only where
 *    they mean something.
 *
 * Kept on purpose: "Five modules. One operation." (Tony's favourite; leave it
 * exactly as it is).
 */

const PAGE_BG = "bg-[#faf9f6]";

const HERO_NOUNS: { v: string; noun: string }[] = [
  { v: "default", noun: "flight school" },
  { v: "shop", noun: "maintenance shop" },
  { v: "club", noun: "flying club" },
  { v: "maintenance", noun: "fleet" },
];

/**
 * Reads `?for=` and marks <html> before anything below it paints, so the matching headline,
 * subhead and section order are there on the first frame. Allowlisted: anything else is the
 * default flight school page. Inline because a bundled script would run after first paint.
 */
const AUDIENCE_SCRIPT = `try{var f=new URLSearchParams(location.search).get("for");if(f==="shop"||f==="club"||f==="maintenance")document.documentElement.dataset.for=f;else delete document.documentElement.dataset.for}catch(e){}`;

/** Hero subhead per `?for=` audience. Every claim is true of the shipped product. */
const SUBHEADS: { v: string; text: string }[] = [
  {
    v: "default",
    text: `Scheduling, billing, aircraft expenses, training records, maintenance tracking and shop work orders in one system, with iOS and Android apps and a built-in MCP server for ChatGPT, Claude and Gemini. $${PRICE_PER_AIRCRAFT} per aircraft, with unlimited users included.`,
  },
  {
    v: "shop",
    text: "Work orders on your customers' aircraft, from the first finding to a paid invoice. Owners approve each item online, labor bills at your shop rate, parts at cost plus your markup, and the owner pays the invoice online by card.",
  },
  {
    v: "club",
    text: `Members book the aircraft themselves, dues bill every month, and each flight bills off the Hobbs to the member's card or account balance. $${PRICE_PER_AIRCRAFT} per aircraft, with every member included.`,
  },
  {
    v: "maintenance",
    text: `Every inspection counts down by tach, Hobbs or calendar month. An overdue annual or a grounding squawk grounds the aircraft, so nobody books an airplane that cannot fly. $${PRICE_PER_AIRCRAFT} per aircraft.`,
  },
];

export default function HomePage() {
  const heroQuote = TESTIMONIALS[0];

  return (
    <div className={`${PAGE_BG} text-[#141413]`}>
      <JsonLd data={softwareApplicationJsonLd()} />
      <script dangerouslySetInnerHTML={{ __html: AUDIENCE_SCRIPT }} />
      {/* Warm Editorial Minimalist Hero: alabaster ground, optical serif headline,
          obsidian CTA, and framed 35mm ramp photography. */}
      <section className="border-b border-black/[0.06] bg-[#f6f4ef] text-[#141413]">
        <div className="mx-auto grid max-w-[1440px] lg:min-h-[min(calc(100svh-4rem),836px)] lg:grid-cols-2">
          {/* Left editorial column */}
          <div className="flex flex-col justify-between px-5 pb-8 pt-9 sm:px-8 sm:pt-12 lg:px-16 lg:pb-12 lg:pt-20">
            <div>
              <h1 className="animate-fade-up font-editorial text-[2.75rem] font-normal leading-[1.02] tracking-[-0.025em] text-[#141413] sm:text-6xl lg:text-[4.625rem] lg:leading-[0.99] lg:tracking-[-0.028em]">
                <span className="sr-only">Flight school management software: </span>
                The command deck for your{" "}
                {HERO_NOUNS.map(({ v, noun }) => (
                  <span key={v} className="for-v" data-v={v}>
                    {noun}
                  </span>
                ))}
                .
              </h1>

              {SUBHEADS.map(({ v, text }) => (
                <p
                  key={v}
                  data-v={v}
                  className="for-v animate-fade-up-delay-1 mt-4 max-w-[30rem] text-[15.5px] leading-[1.58] text-[#57534e] sm:mt-6 sm:text-[18.5px]"
                >
                  {text}
                </p>
              ))}

              <div className="animate-fade-up-delay-2 mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
                <Button href={SIGNUP_URL} size="lg" className="px-7">
                  Start {TRIAL_DAYS}-day free trial
                </Button>
                <Button
                  href={DEMO_URL}
                  variant="ghost"
                  className="h-auto rounded-none px-0 text-[15px] font-medium text-[#141413] underline decoration-[#141413]/35 underline-offset-[5px] hover:decoration-[#141413]"
                >
                  Try the live demo
                </Button>
              </div>
              <p className="animate-fade-up-delay-2 mt-3.5 text-[12.5px] text-[#78716c] sm:text-[13px]">
                No credit card · No sales call · Native iOS &amp; Android apps
              </p>
            </div>

            {/* Quiet editorial proof anchored at foot on desktop */}
            {heroQuote && (
              <figure className="mt-10 hidden items-center gap-4 border-t border-[#141413]/10 pt-6 lg:flex">
                <Image
                  src={heroQuote.logo.src}
                  alt={`${heroQuote.school} logo`}
                  width={heroQuote.logo.width}
                  height={heroQuote.logo.height}
                  className="h-9 w-auto shrink-0 opacity-75"
                />
                <div>
                  <blockquote className="text-[13.5px] leading-[1.45] text-[#292524]">
                    &ldquo;{heroQuote.short}&rdquo;
                  </blockquote>
                  <figcaption className="mt-1 text-xs text-[#78716c]">
                    {heroQuote.school} · On AerScheduler since {heroQuote.since}
                  </figcaption>
                </div>
              </figure>
            )}
          </div>

          {/* Right / Bottom framed 35mm Leica ramp photograph */}
          <div className="px-5 pb-8 sm:px-8 lg:py-6 lg:pl-0 lg:pr-6">
            <div className="relative h-[300px] w-full overflow-hidden rounded-[6px] bg-[#d6d3cd] sm:h-[420px] lg:h-full lg:rounded-[10px]">
              <Image
                src="/photos/hero-ramp.jpg"
                alt="Two white and navy Cessna 172 training aircraft parked on the asphalt ramp outside corrugated steel hangars in early morning light"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                quality={85}
                className="object-cover object-[56%_56%]"
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.04em] text-[#78716c] lg:hidden">
              <span>Web, iOS &amp; Android</span>
              <span>${PRICE_PER_AIRCRAFT} / aircraft</span>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for. Visitors sort themselves before they read anything else,
          and "Part 141" or "flying club" is the phrase they searched. */}
      <section aria-labelledby="home-audience-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2
            id="home-audience-heading"
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-black/40"
          >
            Built for flying operations and the shops that maintain them
          </h2>
          <RevealGroup className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-0 lg:gap-y-10">
            {AUDIENCES.map((a, i) => (
              <AudiencePoint
                key={a.href}
                href={a.href}
                title={a.title}
                body={a.body}
                rule={i % 3 !== 0}
                className={i % 3 === 0 ? "lg:pl-0" : ""}
              />
            ))}
          </RevealGroup>
          {heroQuote && (
            <div className="lg:hidden">
              <ShortQuote t={heroQuote} />
            </div>
          )}
        </div>
      </section>

      {/* Five modules: the product spine. LEFT EXACTLY AS IT WAS; see rule 1 at
          the top of the file.
          A photograph scrimmed by `SkyScrim` rather than a flat navy slab. The
          scrim tints from six time-of-day phases off one clock. */}
      <section className="relative isolate overflow-hidden bg-brand-surface">
        <Image
          src="/photos/homepage-fleet.jpg"
          alt="A row of light training aircraft parked in front of the hangars at golden hour"
          fill
          sizes="100vw"
          quality={60}
          className="object-cover"
        />
        <SkyScrim />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-24">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Five modules. One operation.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                Everything a flight school runs day to day, on one data layer,
                so a reservation becomes a graded lesson, an invoice, and a
                report without a spreadsheet in between.
              </p>
            </div>
            <Button
              href="/features"
              className="border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            >
              Explore all features
              <ChevronRight className="size-4 opacity-80" />
            </Button>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <TeaserCard
              href="/features/scheduling"
              icon={<CalendarDays className="size-5" />}
              title="Scheduling"
              body="Dispatch boards, conflict-aware booking, ramp-in close-out."
            />
            <TeaserCard
              href="/features/billing"
              icon={<CreditCard className="size-5" />}
              title="Billing"
              body="Invoices or an account ledger. Cards on file when you are ready."
            />
            <TeaserCard
              href="/features/training"
              icon={<GraduationCap className="size-5" />}
              title="Training"
              body="Syllabi, graded lessons, hours, and endorsements."
            />
            <TeaserCard
              href="/features/maintenance"
              icon={<Wrench className="size-5" />}
              title="Maintenance"
              body="Squawks, inspections, and grounding that blocks the board."
            />
            <TeaserCard
              href="/features/reports"
              icon={<BarChart3 className="size-5" />}
              title="Reporting"
              body="Revenue, hours, utilization, and a dashboard you build."
            />
          </RevealGroup>
        </div>
      </section>

      {/* The five feature sections, each laid out differently so they don't
          read as one block five times (see FeatureSection). Each composite's panels rise as it scrolls in. */}
      {/* A flex column so `?for=` can move the searched-for section to the top with CSS
          `order` (globals.css), without client code or a layout shift. */}
      <div className="flex flex-col">
        {HOME_SECTIONS.map((section) => (
          <div key={section.id} data-sec={section.id}>
            <FeatureSection section={section} />
          </div>
        ))}
      </div>

      <PriceStatement id="home-price-statement">
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button href={SIGNUP_URL} size="lg">
            Start free trial
            <ChevronRight className="size-4 opacity-80" />
          </Button>
          <Button href={DEMO_URL} size="lg" variant="secondary">
            <PlayCircle className="size-4 opacity-80" />
            Try the live demo
          </Button>
        </div>
        <p className="mt-4 text-sm text-black/45">
          {TRIAL_DAYS}-day free trial · No credit card · No sales call
        </p>
      </PriceStatement>
    </div>
  );
}

function AudiencePoint({
  href,
  title,
  body,
  rule,
  className = "",
}: {
  href: string;
  title: string;
  body: string;
  rule?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block lg:px-6 lg:first:pl-0 ${
        rule
          ? "lg:before:absolute lg:before:inset-y-1 lg:before:left-0 lg:before:w-px lg:before:bg-black/10"
          : ""
      } ${className}`}
    >
      <h3 className="flex items-center gap-1 text-lg font-semibold tracking-tight text-[#0b0b0d] transition-colors duration-150 group-hover:text-primary">
        {title}
        <ChevronRight className="size-4 text-primary opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
      </h3>
      <p className="mt-1.5 max-w-[17rem] text-sm leading-relaxed text-black/50">{body}</p>
    </Link>
  );
}

/**
 * Sits on the photographic band, so it is styled for a dark ground: a
 * translucent card with a blur behind it rather than white, which would punch
 * five bright holes in the photograph and undo the reason for having it.
 */
function TeaserCard({
  href,
  icon,
  title,
  body,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  body: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm transition-colors hover:border-white/35 hover:bg-white/[0.12]"
    >
      <div className="inline-flex size-10 items-center justify-center rounded-lg bg-white/10 text-white">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold tracking-tight text-white">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/65">{body}</p>
    </Link>
  );
}
