/**
 * Marketing site constants.
 *
 * APP_URL is where Google OAuth and signup/login CTAs land. Points at app;
 * once console is cut over onto that host, the handoff just works. Override
 * with NEXT_PUBLIC_APP_URL for local/staging against console if needed.
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://app.aerscheduler.com";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api.aerscheduler.com";

export const SIGNUP_URL = `${APP_URL}/signup`;
export const LOGIN_URL = `${APP_URL}/login`;

/**
 * The live, no-signup demo. Lands in the real web console on a seeded sample
 * flight school (see the app's /demo route). This is the lowest-friction way into
 * the product. A prospect who isn't ready to create an account can look first,
 * so it sits beside, not instead of, the signup CTAs.
 */
export const DEMO_URL = `${APP_URL}/demo`;

/**
 * The sales calendar: a real person, on a call, at a time the visitor picks.
 *
 * Most of the site pushes self-serve, and most schools never need this. Migrations
 * are the exception: someone leaving another platform is carrying years of aircraft,
 * people, and money, and what they want before they move is a name and a promise that
 * somebody will be there. That is what this link is for, so it sits BESIDE the live
 * demo and the trial rather than in front of them.
 *
 * This is the short share link from Google Calendar appointment scheduling. It opens
 * Google's own booking page. If we ever want the picker embedded in an iframe on
 * /book-a-demo instead, that needs the LONG scheduling URL with `?gv=true`; the short
 * link refuses to frame.
 */
export const SALES_CALENDAR_URL = "https://calendar.app.google/EXydLEGKos1bPbdW8";

/** The marketing page that wraps the calendar in context. Every in-site CTA points
 *  here, not straight at Google, so the click is measurable and the page can set
 *  expectations about what the call actually is. */
export const BOOK_DEMO_PATH = "/book-a-demo";

/**
 * Campaign slugs a page can hand to the app.
 *
 * The app maps these to a setup-checklist ordering (`web/src/lib/onboarding-tracks.ts`),
 * so someone who signs up from the QuickBooks page opens on billing → QuickBooks →
 * first invoice instead of a generic list. Keep the two in step: an unknown slug is
 * harmless (the app falls back to the default order) but it also does nothing.
 */
export type CampaignSource =
  | "quickbooks"
  | "billing"
  | "maintenance"
  | "clubs"
  | "scheduling"
  | "training"
  | "logbook"
  | "reports"
  /** Maintenance shops (work orders, customer aircraft): opens on the shop's own setup. */
  | "shop";

/**
 * A signup link that tells the app which conversation this visitor was already
 * having. Sits alongside any `utm_*` the ad platform appends: the app keeps both.
 */
export const signupUrl = (source?: CampaignSource) =>
  source ? `${SIGNUP_URL}?src=${source}` : SIGNUP_URL;

/**
 * The published version of the legal documents, matching the "Last updated" date
 * rendered on /privacy and /terms-and-conditions.
 *
 * Duplicated in web/src/lib/legal.ts and in the Flutter app, because the three
 * surfaces share no package. Change all of them in the same commit as the wording,
 * and see the note in web/src/lib/legal.ts about the 30 day notice obligation.
 */
export const TERMS_VERSION = "2026-12-13";

/**
 * Full-page Google OAuth via the API (no popup). Lands on APP_URL after Google
 * signs the user in: swapping APP_URL is all it takes to retarget console→app.
 *
 * Carries the Terms version because this flow CREATES an account when the Google
 * address is new, which makes any page linking here a point of acceptance: it
 * needs the sign-in-wrap notice next to the button.
 */
export const GOOGLE_SIGNIN_URL = `${API_URL}/auth/google/start?return_to=${encodeURIComponent(APP_URL)}&terms_version=${TERMS_VERSION}`;

export const APP_STORE_URL =
  "https://apps.apple.com/us/app/aerscheduler/id6444074155";

/** Live listing. The old `com.aerscheduler.app` package is tombstoned and 404s. */
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.aerscheduler.aerscheduler";

export const PRICE_PER_AIRCRAFT = 20;
/** Every new signup since 2026-12-06 (was 14). Must match the server's TRIAL_DAYS. */
export const TRIAL_DAYS = 90;

export const SITE_NAME = "AerScheduler";
export const SITE_TAGLINE = "The command deck for your flight school.";
export const SITE_URL = "https://www.aerscheduler.com";
export const SUPPORT_EMAIL = "support@aerscheduler.com";

/**
 * Enterprise. The one plan with no number on it.
 *
 * Standard is self-serve and priced per aircraft; Enterprise is quoted per account,
 * so every Enterprise CTA on this site is a conversation rather than a checkout. The
 * flag that turns it on lives on the organization row in the database and is set by
 * hand when an account signs, there is no signup URL to point at, deliberately.
 *
 * Keep this list in step with the console's `web/src/lib/entitlements.ts`. The API is not
 * on it: since 2026-12-05 the REST API and the MCP server are included in every plan.
 */
export const ENTERPRISE_FEATURES: { title: string; body: string; soon?: boolean }[] = [
  {
    title: "Custom integrations",
    body: "We build the connection into the systems you already run, instead of handing you a spec.",
  },
  {
    title: "Training for your team",
    body: "Live onboarding for your instructors, dispatchers, and office staff, not a help article.",
  },
  {
    title: "Dedicated support",
    body: "A named contact and a direct channel, not a shared inbox and a queue position.",
  },
  { title: "Single sign-on", body: "SAML and SCIM provisioning.", soon: true },
];

/** Longer default meta description for SEO. */
export const SITE_DESCRIPTION = `Flight school management software for scheduling, billing, training records, maintenance, and reporting. Native iOS and Android apps. Self-serve from $${PRICE_PER_AIRCRAFT}/mo per aircraft.`;

/**
 * What every page's `openGraph` starts from: `...OG_DEFAULTS` first, then the page's own
 * title, description and url.
 *
 * Next.js REPLACES the whole openGraph object when a page sets one, so a page that wrote
 * only a title lost the share image, the site name and the type. Every page but the home
 * page had shipped with no preview image on Slack, LinkedIn, iMessage and X (found
 * 2026-12-07). The image is app/opengraph-image.tsx. Twitter/X tags are NOT set per page:
 * Next fills them from openGraph wherever the twitter block leaves a field out, which is why
 * the layout's twitter block holds only the card type.
 */
export const OG_DEFAULTS = {
  type: "website" as const,
  locale: "en_US",
  siteName: SITE_NAME,
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} - flight school management software` }],
};
