import { NextResponse, type NextRequest } from "next/server";

import { COUNTRY_COOKIE } from "@/lib/geo";

/**
 * Next 16 renamed the `middleware` file convention to `proxy`; using the old name logs a
 * deprecation warning and, in this project, silently did not run. Keep this file named
 * `proxy.ts` with a default export.
 *
 * Stamp the visitor's country on a first-party cookie so the consent banner can decide
 * whether it needs to block, without an extra round trip or a third-party geo lookup.
 *
 * Mirrors `web/middleware.ts` in the console, which does the same thing for
 * app.aerscheduler.com. The cookie is host-only on each surface, so both need their own.
 *
 * Vercel sets `x-vercel-ip-country` (ISO 3166-1 alpha-2). Anything missing or malformed
 * leaves the cookie unset, and `isConsentImpliedRegion` treats unknown as "ask", so a
 * failure here degrades to the old behaviour rather than to silent tracking.
 */
export default function proxy(request: NextRequest) {
  // Next's own trailing-slash redirect is off (next.config.ts, for the PostHog
  // proxy at /ingest), so it is done here: one URL per page, as before.
  const { pathname } = request.nextUrl;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    // A plain URL: NextURL remembers the trailing slash it was parsed with and
    // puts it back when serialised, which made this redirect point at itself.
    const url = new URL(request.url);
    url.pathname = pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const response = NextResponse.next();

  const raw = request.headers.get("x-vercel-ip-country");
  const country = raw && /^[A-Za-z]{2}$/.test(raw) ? raw.toUpperCase() : null;
  if (!country) return response;

  response.cookies.set(COUNTRY_COOKIE, country, {
    path: "/",
    // Short: it is a hint for one visit, not a profile. Re-stamped on the next request.
    maxAge: 3600,
    sameSite: "lax",
    secure: request.nextUrl.protocol === "https:",
    // Deliberately NOT httpOnly. The banner reads it from client JavaScript.
    httpOnly: false,
  });

  return response;
}

export const config = {
  /**
   * Every real page, and nothing else. Skipping `_next`, the API routes and anything
   * with a file extension keeps this off the hot path for hashed assets, images and
   * the sitemap, which have no consent banner to inform.
   *
   * And only for a visitor it can still tell something. Vercel bills every request
   * this runs on, and it used to run on every page view by every crawler: about
   * 240,000 a day in November 2026, almost all of it bots reading the AD library.
   * The `missing` conditions are evaluated by Vercel's router BEFORE the function is
   * invoked, so a request that already carries the country cookie, or that comes from
   * a crawler, never starts it at all.
   *
   * What a skipped request loses is the trailing-slash redirect above. A crawler or a
   * returning visitor on `/pricing/` gets the page rather than a 308; every page names
   * its canonical URL, so search engines still index one address.
   */
  matcher: [
    {
      source: "/((?!api|ingest|_next/static|_next/image|.*\\.[\\w]+$).*)",
      missing: [
        // COUNTRY_COOKIE, spelled out: Next reads this config at build time and ignores
        // anything that is not a literal.
        { type: "cookie", key: "aer_country" },
        // Crawlers and link unfurlers, which never run the consent banner. Character
        // classes because a JS regex string has no case-insensitive flag here. "bot"
        // covers GPTBot, ClaudeBot, Googlebot, bingbot, OAI-SearchBot, Amazonbot, CCBot,
        // Applebot; the rest name the ones that do not say bot.
        {
          type: "header",
          key: "user-agent",
          value: ".*([Bb]ot|[Cc]rawl|[Ss]pider|[Ss]lurp|meta-external|meta-webindexer|facebookexternalhit|[Pp]erplexity|ChatGPT-User|Claude-User|[Hh]eadless).*",
        },
      ],
    },
  ],
};
