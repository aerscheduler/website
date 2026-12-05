import { AI_PLATFORMS, MCP_URL, platformHref } from "@/content/ai-platforms/registry.mjs";

/**
 * The AI apps with a page of their own under /mcp, and the copy those pages share.
 * The list itself is src/content/ai-platforms/registry.mjs (the search builder reads it too).
 */
export { AI_PLATFORMS, MCP_URL, platformHref };
export type AiPlatform = (typeof AI_PLATFORMS)[number];

export const getPlatform = (slug: string): AiPlatform | undefined => AI_PLATFORMS.find((p) => p.slug === slug);

export const KIND_LABEL: Record<AiPlatform["kind"], string> = {
  chat: "AI assistant",
  agent: "Personal agent",
  coding: "Coding agent",
};

/**
 * What you can ask, written for a school's owner or member rather than a developer. Each
 * line is something the MCP server does today through a named tool (server/src/mcp/server.ts).
 */
export const MCP_ASK: { you: string; it: string }[] = [
  { you: "Book N172SP for Saturday 9 to 11 with Sam.", it: "Checks the aircraft and Sam are free, then makes the booking." },
  { you: "Which aircraft are free tomorrow afternoon?", it: "Reads availability across the fleet." },
  { you: "The left mag on N4521K is rough. Write it up.", it: "Reports a squawk on that aircraft." },
  { you: "What inspections and ADs are coming due?", it: "Lists maintenance reminders and open airworthiness directives." },
  { you: "What do I owe, and is my medical current?", it: "Reads your balance, invoices and currencies." },
  { you: "How many hours did the fleet fly last month?", it: "Runs the utilization report." },
];

/** What it cannot do, in the order a cautious owner asks. */
export const MCP_LIMITS = [
  "It acts as you, in the organization you pick, with your roles. A student's assistant can do what a student can; an admin's can run the operation.",
  "It cannot change your password, create API keys, or delete your account or organization.",
  "Every change goes through the same checks as AerScheduler itself: double bookings, grounded aircraft and booking rules still apply.",
  "Disconnect it any time from Profile & account, Security. It stops working on its next request.",
];

/** Questions every platform page answers, with the platform's name in them. */
export const sharedFaqs = (name: string) => [
  {
    q: `Is the AerScheduler connector for ${name} free?`,
    a: "It is included in every AerScheduler plan, with no per-call charge.",
  },
  {
    q: "Do I need an AerScheduler account first?",
    a: `No. When ${name} connects, the AerScheduler page that opens has Create an account. Set up your school, club or aircraft there, approve the connection, and come back to ${name}.`,
  },
  {
    q: `What can ${name} see?`,
    a: "What you can see in AerScheduler, in the organization you picked, and nothing more. AerScheduler does not use your data to train models; what the AI app does with what it reads is governed by its own terms.",
  },
];
