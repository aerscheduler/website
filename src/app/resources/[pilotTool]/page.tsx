import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { PilotWorksheet } from "@/components/pilot-worksheet";
import { faqJsonLd } from "@/lib/seo";
import { OG_DEFAULTS, signupUrl } from "@/lib/site";
import tools from "@/lib/pilot-tools.json";

export const dynamicParams = false;
export const generateStaticParams = () =>
  tools.map(({ slug }) => ({ pilotTool: slug }));
type Props = { params: Promise<{ pilotTool: string }> };
async function current({ params }: Props) {
  const { pilotTool } = await params;
  return tools.find((t) => t.slug === pilotTool) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, description, slug } = await current(props);
  const url = "/resources/" + slug;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...OG_DEFAULTS, title, description, url },
  };
}
export default async function Page(props: Props) {
  const tool = await current(props);
  const file = !["paper", "time", "night"].includes(tool.mode);
  return (
    <article className="border-b border-border">
      <JsonLd data={faqJsonLd(tool.faqs)} />
      <div className="relative isolate overflow-hidden">
        <div
          className="hero-mesh pointer-events-none absolute inset-0 -z-10 opacity-50"
          aria-hidden
        />
        <div className="mx-auto max-w-4xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
          <Breadcrumbs
            items={[
              { name: "Resources", href: "/resources" },
              { name: tool.label, href: "/resources/" + tool.slug },
            ]}
          />
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Free{" "}
            {["totals", "converter"].includes(tool.mode)
              ? tool.label
              : tool.label.toLowerCase()}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {tool.description}
          </p>
          <p className="my-5 flex items-center gap-2 text-sm font-medium text-success">
            <LockKeyhole size={16} aria-hidden />
            {file
              ? "Your file stays on this device."
              : "Runs in your browser."}{" "}
            No account required.
          </p>
          <PilotWorksheet key={tool.slug} mode={tool.mode} title={tool.label} />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="max-w-md">
              <h2 className="font-semibold">
                Keep your flights in a free pilot logbook
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {file
                  ? "After signup, open Flight log → Import CSV and select your original file again. Nothing transfers automatically."
                  : "Record your flights on web, iOS or Android. No school or credit card required."}
              </p>
            </div>
            <Button href={signupUrl("logbook")}>
              Start my free logbook <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <section className="border-y border-border py-9">
          <h2 className="text-2xl font-semibold tracking-tight">
            {tool.heading}
          </h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 leading-relaxed text-muted-foreground marker:text-brand">
            {tool.steps.map((step) => (
              <li key={step} className="pl-2">
                {step}
              </li>
            ))}
          </ol>
          {tool.reference && (
            <a
              className="mt-4 inline-block text-brand underline"
              href={tool.reference}
            >
              {tool.referenceLabel}
            </a>
          )}
          {tool.mode === "night" && (
            <a
              className="ml-3 inline-block text-brand underline"
              href="https://www.law.cornell.edu/cfr/text/14/61.57"
            >
              Passenger recency rule
            </a>
          )}
        </section>
        <section id="faq" className="py-9">
          <h2 className="text-2xl font-semibold tracking-tight">
            Common questions
          </h2>
          {tool.faqs.map(({ q, a }) => (
            <div key={q} className="mt-6">
              <h3 className="font-semibold">{q}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{a}</p>
            </div>
          ))}
          <div className="mt-5 flex flex-wrap gap-4 text-brand underline">
            <Link href="/features/logbook">Free pilot logbook</Link>
            <Link href="/docs/scheduling/personal-flight-log-and-foreflight-export">
              How to import flights
            </Link>
          </div>
        </section>
        <h2 className="text-2xl font-semibold tracking-tight">
          More free pilot tools
        </h2>
        <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
          {tools
            .filter((t) => t.slug !== tool.slug)
            .map((t) => (
              <Link
                key={t.slug}
                href={"/resources/" + t.slug}
                className="flex items-center justify-between gap-2 border-b border-border py-4 hover:text-brand"
              >
                {t.label}
                <ArrowRight size={16} />
              </Link>
            ))}
        </div>
      </div>
    </article>
  );
}
