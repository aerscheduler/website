import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd } from "@/lib/seo";
import { PRICE_PER_AIRCRAFT, TRIAL_DAYS } from "@/lib/site";

/**
 * The shell for the buying-intent guides under /resources (2026-12-09): the
 * scheduling buyer's guide and the four pages written for one search phrase each
 * ("aircraft scheduling software", "flying club scheduling software", "free
 * aircraft scheduling software", "aircraft rental software").
 *
 * Each page owns ONE phrase: it is in the title, the H1 and the first paragraph,
 * and no other page on the site uses it as a title. The pages pass their
 * sections as data so the five read as one series and the FAQ markup is emitted
 * the same way on all of them. Breadcrumbs already emits the BreadcrumbList, so
 * this adds only FAQPage.
 */

export type GuideSection = {
  id: string;
  title: string;
  body: ReactNode;
};

export type GuideFaq = { q: string; a: string };

export function GuideLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-primary hover:underline">
      {children}
    </Link>
  );
}

/** A plain two-or-more column table for prices and comparisons. */
export function GuideTable({
  head,
  rows,
  caption,
}: {
  head: string[];
  rows: ReactNode[][];
  caption?: ReactNode;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border text-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="py-2 pr-4 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-muted-foreground">
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-0 align-top">
              {row.map((cell, j) => (
                <td key={j} className={j === 0 ? "py-3 pr-4 font-medium text-foreground" : "py-3 pr-4"}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <p className="mt-3 text-xs text-muted-foreground">{caption}</p>}
    </div>
  );
}

export function BuyerGuide({
  path,
  crumb,
  title,
  lede,
  cta,
  secondary,
  sections,
  faqs,
}: {
  path: string;
  crumb: string;
  title: string;
  lede: ReactNode;
  cta: { href: string; label: string };
  secondary?: { href: string; label: string };
  sections: GuideSection[];
  faqs: GuideFaq[];
}) {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <article className="border-b border-border">
        <div className="relative overflow-hidden border-b border-border">
          <div className="hero-mesh pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
            <Breadcrumbs
              items={[
                { name: "Resources", href: "/resources" },
                { name: crumb, href: path },
              ]}
            />
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-brand-surface sm:text-5xl">
              {title}
            </h1>
            <div className="mt-5 text-lg leading-relaxed text-muted-foreground">{lede}</div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={cta.href} size="lg">
                {cta.label}
                <ChevronRight className="size-4 opacity-80" />
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="secondary" size="lg">
                  {secondary.label}
                </Button>
              )}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              ${PRICE_PER_AIRCRAFT}/aircraft/mo · Unlimited users · {TRIAL_DAYS}-day trial · No
              credit card
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <nav aria-label="On this page" className="rounded-xl border border-border bg-[#fafbfc] p-5">
            <p className="text-sm font-semibold text-foreground">On this page</p>
            <ol className="mt-3 space-y-1.5 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-primary hover:underline">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="text-primary hover:underline">
                  Questions
                </a>
              </li>
            </ol>
          </nav>

          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="mt-14 text-2xl font-semibold tracking-tight text-brand-surface">
                {s.title}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                {s.body}
              </div>
            </section>
          ))}

          <section id="faq" className="scroll-mt-24">
            <h2 className="mt-14 text-2xl font-semibold tracking-tight text-brand-surface">
              Questions
            </h2>
            <dl className="mt-6 divide-y divide-border">
              {faqs.map((faq) => (
                <div key={faq.q} className="py-5">
                  <dt className="font-semibold text-foreground">{faq.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="mt-12 rounded-xl border border-border bg-[#fafbfc] p-6 text-center">
            <p className="font-semibold text-foreground">Try it on your own fleet</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {TRIAL_DAYS} days free · ${PRICE_PER_AIRCRAFT} per aircraft a month after · No sales
              call
            </p>
            <Button href={cta.href} size="lg" className="mt-5">
              {cta.label}
              <ChevronRight className="size-4 opacity-80" />
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              <Link href="/demo" className="text-primary hover:underline">
                Open the live demo
              </Link>{" "}
              ·{" "}
              <Link href="/pricing" className="text-primary hover:underline">
                See pricing
              </Link>
            </p>
          </div>
        </div>
      </article>
    </>
  );
}
