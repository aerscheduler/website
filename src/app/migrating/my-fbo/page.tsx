import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Download, Layers, Rocket, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { contactHref } from "@/lib/contact";
import { faqJsonLd, MYFBO_MIGRATION_FAQS } from "@/lib/seo";
import { PRICE_PER_AIRCRAFT, SIGNUP_URL, TRIAL_DAYS, OG_DEFAULTS } from "@/lib/site";

export const metadata: Metadata = {
  // Absorbs the old /resources/myfbo-alternative page, which redirects here.
  // MyFBO closed at the end of August 2026 (myfbo.com now redirects to another
  // company's site). The page speaks to schools that still have not replaced it,
  // so it is written in the past tense: "shutting down" read as stale once the
  // date passed, and the searches it ranks for are "myfbo replacement" ones.
  title: "MyFBO Replacement for Flight Schools and Clubs",
  description: `MyFBO closed in August 2026. AerScheduler replaces it: scheduling, billing, maintenance and native iOS and Android apps, $${PRICE_PER_AIRCRAFT} per aircraft, ${TRIAL_DAYS} days free. Send us your MyFBO export and we will help load it.`,
  alternates: { canonical: "/migrating/my-fbo" },
  openGraph: {
    ...OG_DEFAULTS,
    title: "MyFBO Replacement for Flight Schools and Clubs",
    description:
      "MyFBO closed in August 2026. A self-serve replacement for flight schools and clubs, with help loading your export.",
    url: "/migrating/my-fbo",
  },
};

const STEPS = [
  {
    n: "1",
    title: "Find your MyFBO export",
    body: "If you downloaded MyFBO’s database backup (.bak) or any CSV exports before it closed, keep them somewhere you control. They are your records. If you have none, you start from your aircraft list and member emails.",
  },
  {
    n: "2",
    title: "Create your AerScheduler account",
    body: `Self-serve signup takes minutes. ${TRIAL_DAYS}-day trial, no credit card, no demo call.`,
  },
  {
    n: "3",
    title: "Load your fleet and members",
    body: "Add each aircraft with its rates, then paste your member emails into one bulk invite. Send us your export instead and we will help map it.",
  },
  {
    n: "4",
    title: "Book the first flight",
    body: "Put a real flight on the schedule, ramp it out and in, and let it bill. Once one flight runs end to end, the rest of the school follows.",
  },
];

const MAP = [
  ["Online scheduling", "Lane dispatch, week views, student self-booking"],
  ["Aircraft & instructors", "Fleet, rates, grounding, instructor availability"],
  ["Members & students", "Roster, invite codes, roles, documents"],
  ["Invoicing & balances", "Flight → invoice or ledger, cards on file, online payments"],
  ["Web-only access", "Web console plus native iOS and Android apps"],
];

export default function MigratingMyFboPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(MYFBO_MIGRATION_FAQS)} />
      <section className="relative overflow-hidden border-b border-border">
        <div className="hero-mesh pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:pt-16">
          <Breadcrumbs
            items={[
              { name: "Resources", href: "/resources" },
              { name: "MyFBO replacement", href: "/migrating/my-fbo" },
            ]}
          />
          <p className="mt-6 text-sm font-semibold text-primary">
            MyFBO closed in August 2026
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-brand-surface sm:text-5xl">
            A MyFBO replacement you can set up today
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            MyFBO is gone, and myfbo.com now points somewhere else. If your school
            or club is back on paper, a spreadsheet or a shared calendar,
            AerScheduler gets you scheduling and billing again without a demo
            queue or a sales call. Bring your MyFBO export if you have one.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={SIGNUP_URL} size="lg">
              Start free trial
              <ChevronRight className="size-4 opacity-80" />
            </Button>
            <Button href="/demo" variant="secondary" size="lg">
              See the live demo
            </Button>
            <Button href="#playbook" variant="secondary" size="lg">
              Migration playbook
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            ${PRICE_PER_AIRCRAFT}/aircraft/mo · Unlimited users · Simulators and
            classrooms free · {TRIAL_DAYS}-day trial · No credit card
          </p>
        </div>
      </section>

      {/* Do this first */}
      <section className="bg-[#fafbfc] border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex items-start gap-3">
            <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Download className="size-5" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-brand-surface">
                Have a MyFBO export? We will help you load it
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                If you saved MyFBO’s{" "}
                <span className="font-medium text-foreground">.bak</span> database
                backup or CSV exports before it closed,{" "}
                <Link href={contactHref("migration")} className="font-medium text-primary hover:underline">
                  send us the files
                </Link>{" "}
                and we will help map your aircraft and members into
                AerScheduler. No export? Your aircraft list and a column of member
                emails are enough to start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Playbook */}
      <section id="playbook" className="scroll-mt-24 border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight text-brand-surface">
            A simple migration playbook
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Four steps. Self-serve the whole way. AerScheduler is built so you
            can stand up a working schedule in one sitting.
          </p>
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {STEPS.map((step) => (
              <li
                key={step.n}
                className="rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {step.n}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why AerScheduler */}
      <section className="border-b border-border bg-[#fafbfc]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight text-brand-surface">
            Why schools pick AerScheduler
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: <Rocket className="size-5" />,
                title: "Live in minutes",
                body: "Competitors often gate setup behind a demo. AerScheduler is fully self-serve. Add a plane and book it today.",
              },
              {
                icon: <Layers className="size-5" />,
                title: "One connected platform",
                body: "Schedule, roster, billing, and maintenance share the same data. A reservation becomes an invoice without exports.",
              },
              {
                icon: <Users className="size-5" />,
                title: "Pay for aircraft, not seats",
                body: `$${PRICE_PER_AIRCRAFT}/mo per aircraft. Unlimited users. Sims and classrooms free.`,
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <div className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capability map */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight text-brand-surface">
            What you ran in MyFBO → AerScheduler
          </h2>
          <div className="mt-10 overflow-hidden rounded-xl border border-border">
            <div className="grid grid-cols-[1fr_1fr] border-b border-border bg-muted/60 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:px-6">
              <span>In MyFBO</span>
              <span>In AerScheduler</span>
            </div>
            {MAP.map(([from, to]) => (
              <div
                key={from}
                className="grid grid-cols-[1fr_1fr] gap-4 border-b border-border px-4 py-4 text-sm last:border-b-0 sm:px-6"
              >
                <span className="text-muted-foreground">{from}</span>
                <span className="font-medium text-foreground">{to}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Need help mapping a CSV export?{" "}
            <Link href={contactHref("migration")} className="font-medium text-primary hover:underline">
              Send us the details
            </Link>{" "}
            and we&apos;ll walk through it. We still keep signup self-serve.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-brand-surface">
            Migration questions
          </h2>
          <dl className="mt-10 divide-y divide-border">
            {MYFBO_MIGRATION_FAQS.map((faq) => (
              <div key={faq.q} className="py-5">
                <dt className="font-semibold text-foreground">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 rounded-xl border border-border bg-[#fafbfc] p-6 text-center">
            <p className="font-semibold text-foreground">Ready when you are</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {TRIAL_DAYS}-day trial · ${PRICE_PER_AIRCRAFT}/aircraft/mo · No sales call
            </p>
            <Button href={SIGNUP_URL} size="lg" className="mt-5">
              Get started
              <ChevronRight className="size-4 opacity-80" />
            </Button>
            <p className="mt-4 text-xs text-muted-foreground">
              <Link href="/pricing" className="text-primary hover:underline">
                See pricing
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
