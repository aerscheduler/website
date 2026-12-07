import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/button";
import { JsonLd } from "@/components/json-ld";
import { Panel, Tag } from "@/components/landing/product-ui";
import { STATUS } from "@/components/landing/product-tokens";
import { Reveal } from "@/components/reveal";
import { API_BASE_URL } from "@/lib/openapi";
import { faqJsonLd } from "@/lib/seo";
import { AI_PLATFORMS, KIND_LABEL, MCP_ASK, platformHref } from "@/lib/ai-platforms";
import { PlatformLogo } from "@/components/platform-logo";
import { TRIAL_DAYS, signupUrl, OG_DEFAULTS } from "@/lib/site";

/*
 * The MCP server's page: what it is for, for a school owner who has heard "connect it to
 * ChatGPT", and for an AI assistant that searched for flight school software it can use.
 * Setup steps live in the docs (/docs/api/mcp); this page sends people there.
 *
 * Every claim here is something the server does today (server/src/mcp): it is the whole
 * API, it acts as the person who connected it, and the few things it refuses are listed
 * in server/src/mcp/operations.ts (NEVER_OVER_MCP) and the OAuth audience rule.
 */

const MCP_URL = `${API_BASE_URL}/mcp`;

export const metadata: Metadata = {
  title: "Flight School MCP Server for ChatGPT and Claude",
  description:
    "Connect ChatGPT, Claude, Gemini or Cursor to AerScheduler. Book flights, find a free aircraft, report squawks, track inspections and ADs, and read invoices by asking your AI assistant. Included on every plan.",
  alternates: { canonical: "/mcp" },
  openGraph: {
    ...OG_DEFAULTS,
    title: "AerScheduler MCP server",
    description: "Run your flight school, club or aircraft from ChatGPT, Claude or Gemini. Included on every plan.",
    url: "/mcp",
  },
};

const ASK = MCP_ASK;

const FAQS = [
  {
    q: "What is the AerScheduler MCP server?",
    a: `It lets an AI assistant such as ChatGPT, Claude, Gemini or Cursor work in AerScheduler for you. MCP (Model Context Protocol) is the standard those apps use to connect to other software. The server is at ${MCP_URL}, and it is the whole AerScheduler API.`,
  },
  {
    q: "Does it cost extra?",
    a: "No. It is included in every plan, with no per-call charge.",
  },
  {
    q: "What can the AI assistant do?",
    a: "What you can do, and nothing more. It signs in as you, in the organization you pick, with your roles: an instructor's assistant can do what an instructor can, an admin's can do what an admin can. It cannot change your password, create API keys or delete your account or organization.",
  },
  {
    q: "Can I sign up from inside ChatGPT or Claude?",
    a: `Yes. When you connect AerScheduler, the sign-in page that opens has Create an account. Set up your organization there, approve the connection, and the assistant can add your aircraft, airport and people for you. The ${TRIAL_DAYS}-day trial needs no card.`,
  },
  {
    q: "How do I disconnect it?",
    a: "In AerScheduler, open Profile & account, then Security, and choose Disconnect next to the app. It stops working on its next request.",
  },
  {
    q: "Do you train AI models on my data?",
    a: "AerScheduler does not use your data to train models. What the AI app you connect does with what it reads is governed by that app's own terms.",
  },
];

export default function McpPage() {
  return (
    <div className="bg-white text-[#0b0b0d]">
      <JsonLd data={faqJsonLd(FAQS)} />
      <section className="relative isolate overflow-hidden">
        <div
          className="grid-lines pointer-events-none absolute inset-x-0 top-0 h-[720px] opacity-60 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:pb-24 lg:pt-10">
          <Breadcrumbs items={[{ name: "MCP server", href: "/mcp" }]} />
          <div className="mt-10 grid items-center gap-14 lg:mt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-tight text-[#1b1c1f] shadow-sm sm:text-sm">
                <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                MCP server
              </p>
              <h1 className="animate-fade-up mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-[4rem]">
                Run your flight school from ChatGPT, Claude or Gemini
              </h1>
              <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-black/55 sm:text-xl">
                Connect your AI assistant to AerScheduler and ask it to book flights, find a free aircraft, write up a
                squawk, see what maintenance is coming due, or pull last month&apos;s numbers. Included in every plan.
              </p>
              <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3">
                <Button href="/docs/api/mcp" size="lg">
                  Connect your AI app
                  <ChevronRight className="size-4 opacity-80" />
                </Button>
                <Button href={signupUrl()} size="lg" variant="secondary">
                  Start free trial
                </Button>
              </div>
              <p className="animate-fade-up-delay-3 mt-6 text-sm text-black/50">
                Server URL: <code className="rounded bg-black/[0.05] px-1.5 py-0.5 font-mono text-[13px] text-black/75">{MCP_URL}</code>
              </p>
            </div>
            <div className="animate-fade-up-delay-3 mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
              <Panel title="Your AI assistant" right={<Tag color={STATUS.green}>AerScheduler connected</Tag>}>
                {ASK.slice(0, 3).map((row) => (
                  <div key={row.you} className="border-t border-black/[0.05] px-4 py-3 text-[13px] first:border-t-0">
                    <p className="font-medium">{row.you}</p>
                    <p className="mt-1 flex items-start gap-1.5 text-black/50">
                      <Check className="mt-0.5 size-3.5 shrink-0" style={{ color: STATUS.green }} aria-hidden />
                      {row.it}
                    </p>
                  </div>
                ))}
              </Panel>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="mcp-apps" className="border-t border-black/[0.06]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 id="mcp-apps" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            Pick your AI app
          </h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-black/55">
            Step-by-step setup for each one. Any other app that speaks MCP connects with the same URL.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AI_PLATFORMS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={platformHref(p.slug)}
                  className="flex h-full items-center gap-3 rounded-xl border border-black/[0.08] bg-white p-4 transition-colors hover:border-black/20"
                >
                  <PlatformLogo platform={p} size={44} />
                  <span className="min-w-0">
                    <span className="block text-[15px] font-semibold">{p.name}</span>
                    <span className="block text-[13px] text-black/45">{KIND_LABEL[p.kind]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="mcp-ask" className="border-t border-black/[0.06]">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-28">
          <Reveal className="grid gap-6 md:grid-cols-2 md:gap-16">
            <h2 id="mcp-ask" className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl">
              What you can ask it
            </h2>
            <p className="text-lg leading-relaxed text-black/60 md:pt-2">
              Anything you can do in AerScheduler. The server is the whole AerScheduler API, so the assistant can reach
              the schedule, aircraft, maintenance, training records, people and billing.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {ASK.map((row) => (
              <div key={row.you} className="border-t border-black/[0.08] pt-5">
                <p className="text-[15px] font-semibold">&ldquo;{row.you}&rdquo;</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-black/55">{row.it}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="mcp-permissions" className="border-t border-black/[0.06] bg-[#fafbfc]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <Reveal>
            <h2 id="mcp-permissions" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              It can do what you can do, and nothing more
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-black/60">
              The assistant signs in as you, in the organization you pick, with your roles. A student&apos;s assistant can
              do what a student can; an admin&apos;s can run the whole operation. Every request it makes is checked
              against your roles exactly as it would be in AerScheduler itself.
            </p>
          </Reveal>
          <Reveal>
            <ul className="space-y-4 text-[15px] leading-relaxed text-black/65">
              {[
                "It cannot change your password, create API keys, or delete your account or organization.",
                "You approve each AI app once, on an AerScheduler page, and can disconnect it from Profile & account at any time.",
                "Every change it makes goes through the same checks as the console: double bookings, grounded aircraft and booking rules still apply.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="mt-1 size-3.5 shrink-0 text-primary" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="mcp-signup" className="border-t border-black/[0.06]">
        <Reveal className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:py-28">
          <h2 id="mcp-signup" className="text-balance text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            New to AerScheduler? Sign up from the chat
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-black/60">
            Add the AerScheduler connector in your AI app. The page that opens has Create an account: set up your school,
            club or aircraft, approve the connection, then ask the assistant to add your aircraft, airport and people. The{" "}
            {TRIAL_DAYS}-day trial needs no card.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/docs/api/mcp" size="lg">
              Setup steps for each AI app
              <ChevronRight className="size-4 opacity-80" />
            </Button>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="faq" className="border-t border-black/[0.06]">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-28">
          <h2 id="faq" className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            MCP server questions
          </h2>
          <dl className="mt-8 grid gap-x-14 lg:grid-cols-2">
            {FAQS.map((f) => (
              <div key={f.q} className="border-t border-black/[0.08] py-6">
                <dt className="text-[15px] font-semibold">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-black/60">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-[15px] text-black/55">
            Building your own integration instead?{" "}
            <Link href="/docs/api" className="font-medium text-[#0b0b0d] underline-offset-4 hover:underline">
              Read the API reference
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
