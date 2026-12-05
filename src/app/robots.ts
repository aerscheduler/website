import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Internal search results are thin pages that duplicate the ones they link to, and every
 * `?q=` is a distinct URL, so left alone they become an unbounded set of near-duplicates
 * competing with the real pages. The route also carries a noindex header; this stops the
 * crawl earlier. The AD library's search results are the same thin, unbounded set. So are
 * its N-number checks (/check/N172SP): noindex already, one per registered aircraft, and
 * every crawl of one was a server render. The /check form itself stays.
 */
const DISALLOW_ALL = ["/search", "/airworthiness-directives/search", "/airworthiness-directives/follow", "/airworthiness-directives/check/", "/api/"];

/**
 * Crawlers that collect pages to TRAIN models, kept out of the AD library's long tail.
 *
 * The library is about 15,000 AD pages plus a Markdown twin of each, and in November 2026
 * these crawlers re-read it end to end every few days: GPTBot alone was 146k of 243k
 * requests in one day, and that traffic is most of the Vercel bill. A training crawl of
 * 30,000 near-identical pages earns nothing a crawl of the hub does not.
 *
 * Everything else stays open to them, on purpose: the marketing pages, the docs, the MCP
 * and API pages and llms.txt are how a model learns AerScheduler exists, which is the
 * point of being recommended by one. The hub `/airworthiness-directives` (no trailing
 * slash) is still allowed; only the pages under it are not.
 *
 * NOT on this list, deliberately:
 *  - Search and live-fetch agents (OAI-SearchBot, ChatGPT-User, Claude-SearchBot,
 *    Claude-User, PerplexityBot, Perplexity-User). These are how ChatGPT or Claude answers
 *    "which ADs apply to a 172S" with a link to us, a page at a time.
 *  - Googlebot, Bingbot and Google-Extended. Search is what the library was built for,
 *    and Google-Extended also governs Gemini's grounding, one of the agents we want to
 *    recommend us.
 *
 * A crawler matching one of these names reads ONLY its own group (robots.txt groups do not
 * combine), so the site-wide disallows are repeated here.
 */
const TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "meta-webindexer",
  "Amazonbot",
  "cohere-ai",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "Timpibot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW_ALL },
      { userAgent: TRAINING_CRAWLERS, allow: "/", disallow: [...DISALLOW_ALL, "/airworthiness-directives/"] },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/airworthiness-directives/sitemap.xml`, `${SITE_URL}/aircraft/sitemap.xml`],
    host: SITE_URL,
  };
}
