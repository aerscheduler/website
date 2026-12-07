import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, Plus } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { CodeBlock } from "@/components/api-docs";
import { AerSchedulerTile, PlatformLogo } from "@/components/platform-logo";
import { AI_PLATFORMS, KIND_LABEL, MCP_ASK, MCP_LIMITS, MCP_URL, getPlatform, platformHref, sharedFaqs } from "@/lib/ai-platforms";
import { faqJsonLd } from "@/lib/seo";
import { signupUrl, OG_DEFAULTS } from "@/lib/site";

/*
 * One page per AI app: "Use AerScheduler in Claude". The list and each app's setup steps
 * are src/content/ai-platforms/registry.mjs; the shared copy is src/lib/ai-platforms.ts.
 * Adding an app is a registry entry (and a logo in public/ai-platforms/), nothing here.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return AI_PLATFORMS.map((p) => ({ platform: p.slug }));
}

type Props = { params: Promise<{ platform: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPlatform((await params).platform);
  if (!p) return {};
  // Kept near 60 characters, where Google cuts a title off. Absolute, so the layout's
  // "| AerScheduler" suffix does not name the brand twice. It used to run to 95.
  return {
    title: { absolute: `Connect ${p.name} to AerScheduler | Flight School MCP` },
    description: `${p.summary} Connect ${p.name} to the AerScheduler MCP server in a few steps. Included in every plan.`,
    alternates: { canonical: platformHref(p.slug) },
    openGraph: { ...OG_DEFAULTS, title: `AerScheduler in ${p.name}`, description: p.summary, url: platformHref(p.slug) },
  };
}

export default async function PlatformPage({ params }: Props) {
  const p = getPlatform((await params).platform);
  if (!p) notFound();
  const faqs = [...p.faqs, ...sharedFaqs(p.name)];
  const others = AI_PLATFORMS.filter((o) => o.slug !== p.slug);

  return (
    <div className="bg-white text-[#0b0b0d]">
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="relative isolate overflow-hidden">
        <div
          className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-60 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-5xl px-4 pb-14 pt-8 sm:px-6 lg:pb-20 lg:pt-10">
          <Breadcrumbs
            items={[
              { name: "MCP server", href: "/mcp" },
              { name: p.name, href: platformHref(p.slug) },
            ]}
          />
          <div className="mt-10 flex items-center gap-3" aria-hidden>
            <AerSchedulerTile size={56} />
            <Plus className="size-4 text-black/30" />
            <PlatformLogo platform={p} size={56} />
          </div>
          <p className="mt-6 text-sm font-medium text-black/45">
            {KIND_LABEL[p.kind]} by {p.maker}
          </p>
          <h1 className="mt-2 text-balance text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem]">
            Use AerScheduler in {p.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-black/55 sm:text-xl">{p.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#connect" size="lg">
              Connect {p.name}
              <ChevronRight className="size-4 opacity-80" />
            </Button>
            <Button href={signupUrl()} size="lg" variant="secondary">
              Start free trial
            </Button>
          </div>
        </div>
      </section>

      <section id="connect" aria-labelledby="connect-h" className="scroll-mt-24 border-t border-black/[0.06]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="connect-h" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Connect {p.name} to AerScheduler
          </h2>
          <div className="mt-6 max-w-3xl">
            <CodeBlock label="Server URL" code={MCP_URL} />
          </div>
          <ol className="mt-8 max-w-3xl space-y-4">
            {p.steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-black/[0.05] text-sm font-semibold tabular-nums text-black/60">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-[16px] leading-relaxed text-black/70">{step}</p>
              </li>
            ))}
          </ol>
          {p.code?.length ? (
            <div className="mt-8 max-w-3xl space-y-4">
              {p.code.map((c) => (
                <CodeBlock key={c.label} label={c.label} code={c.text} />
              ))}
            </div>
          ) : null}
          {p.note ? <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-black/50">{p.note}</p> : null}
        </div>
      </section>

      <section aria-labelledby="ask-h" className="border-t border-black/[0.06] bg-[#fafbfc]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="ask-h" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            What you can ask {p.name}
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {MCP_ASK.map((row) => (
              <div key={row.you} className="border-t border-black/[0.08] pt-4">
                <p className="text-[15px] font-semibold">&ldquo;{row.you}&rdquo;</p>
                <p className="mt-1 text-[15px] leading-relaxed text-black/55">{row.it}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="limits-h" className="border-t border-black/[0.06]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="limits-h" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            What {p.name} can and cannot do
          </h2>
          <ul className="mt-8 max-w-3xl space-y-4 text-[16px] leading-relaxed text-black/65">
            {MCP_LIMITS.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <Check className="mt-1.5 size-3.5 shrink-0 text-primary" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq" className="border-t border-black/[0.06]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="faq" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Questions
          </h2>
          <dl className="mt-6 grid gap-x-12 lg:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q} className="border-t border-black/[0.08] py-5">
                <dt className="text-[15px] font-semibold">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-black/60">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="others-h" className="border-t border-black/[0.06] bg-[#fafbfc]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="others-h" className="text-2xl font-medium tracking-[-0.02em]">
            Use AerScheduler in another AI app
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={platformHref(o.slug)} className="flex items-center gap-3 rounded-xl border border-black/[0.08] bg-white p-3 hover:border-black/20">
                  <PlatformLogo platform={o} size={36} />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium">{o.name}</span>
                    <span className="block text-[13px] text-black/45">{KIND_LABEL[o.kind]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[15px] text-black/55">
            Using something else? Any app that speaks MCP can connect:{" "}
            <Link href="/docs/api/mcp" className="font-medium text-[#0b0b0d] underline-offset-4 hover:underline">
              setup for any MCP client
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
