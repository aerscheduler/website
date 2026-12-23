import pilotTools from "@/lib/pilot-tools.json";
import type { MetadataRoute } from "next";
import { FEATURE_LIST } from "@/lib/features";
import { COMPETITOR_LIST, competitorHref } from "@/lib/competitors";
import { apiDocRoutes } from "@/lib/developers";
import { AI_PLATFORMS, platformHref } from "@/lib/ai-platforms";
import { docRoutes } from "@/lib/docs";
import { PARTS_WITH_PAGES, REG_BASE, REGS, TEXT_AS_OF, partHref, regHref } from "@/lib/regulations";
import { ALL_REGIONS, COUNTRY_LIST, FLIGHT_SCHOOL_TAX_PATH, PUBLISHED as TAX_PUBLISHED, TAX_BASE, countryHref, lastChecked, regionHref } from "@/lib/aircraft-tax";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    ...pilotTools.map(({slug}) => ({path: "/resources/"+slug, priority: 0.85, changeFrequency: "monthly" as const})),
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/pricing", priority: 0.95, changeFrequency: "monthly" },
    // High-intent: "flight school software demo / try / no signup" are shopping
    // searches. The page ranks and hands the click straight to the live sandbox.
    { path: "/demo", priority: 0.95, changeFrequency: "monthly" },
    // "book a demo" is its own shopping search, and it is the one prospects
    // migrating off another platform type. Ranks separately from /demo.
    { path: "/book-a-demo", priority: 0.9, changeFrequency: "monthly" },
    { path: "/features", priority: 0.95, changeFrequency: "monthly" },
    { path: "/product", priority: 0.9, changeFrequency: "monthly" },
    { path: "/app", priority: 0.9, changeFrequency: "monthly" },
    { path: "/integrations", priority: 0.85, changeFrequency: "monthly" },
    { path: "/mcp", priority: 0.85, changeFrequency: "monthly" },
    { path: "/login", priority: 0.85, changeFrequency: "monthly" },
    { path: "/resources", priority: 0.85, changeFrequency: "weekly" },
    {
      path: "/resources/flight-school-scheduling-software",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/aircraft-scheduling-software",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/flying-club-scheduling-software",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/aircraft-rental-software",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/free-aircraft-scheduling-software",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/quickbooks-integration",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    // Billing cluster. Split billing was live for a week without a sitemap entry, which
    // is the kind of omission nothing complains about: the page renders, the nav links to
    // it, and it simply is not submitted. A new guide belongs in FOUR places: its own
    // directory, the resources index, RESOURCE_GROUPS for the nav and footer, and here.
    // Airworthiness cluster. The AD page is the pillar; the other two link back to it.
    {
      path: "/resources/airworthiness-directive-tracking",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/calendar-months-and-inspection-due-dates",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/aircraft-maintenance-records",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/split-billing-shared-flights",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/overnight-and-multi-day-rentals",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/flying-club-dues-and-fees",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/flight-training-records",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    // Reporting cluster: the pillar carries the higher priority, the two topic
    // guides sit under it and link back to it.
    {
      path: "/resources/flight-school-reports",
      priority: 0.85,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/aircraft-utilization-report",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    {
      path: "/resources/flight-school-revenue-reporting",
      priority: 0.8,
      changeFrequency: "monthly",
    },
    { path: "/migrating/my-fbo", priority: 0.85, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/changelog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "monthly" },
    { path: "/delete-account", priority: 0.3, changeFrequency: "monthly" },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "monthly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  // Competitor comparison pages, generated from `lib/competitors.ts` rather than
  // listed by hand for the same reason the docs are: a comparison page that ranks
  // for a competitor's name is one of the few things this site ranks for at all,
  // and leaving a new one out of the sitemap is silent.
  const compareEntries: MetadataRoute.Sitemap = COMPETITOR_LIST.map((competitor) => ({
    url: `${SITE_URL}${competitorHref(competitor.slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const featureRoutes: MetadataRoute.Sitemap = FEATURE_LIST.filter(
    (f) => f.slug !== "integrations"
  ).map((f) => ({
    url: `${SITE_URL}/features/${f.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // API reference: the hub, then one page per area. Generated from the OpenAPI
  // document rather than listed by hand, so a new tag in the spec becomes an
  // indexed page without anyone remembering to add it here.
  const apiDocEntries: MetadataRoute.Sitemap = apiDocRoutes().map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    // The hub is the page worth ranking; the per-area references support it.
    priority: path === "/docs/api" ? 0.85 : 0.7,
  }));

  // One page per AI app under /mcp, from the registry, so a new app is listed by adding it there.
  const aiPlatformEntries: MetadataRoute.Sitemap = AI_PLATFORMS.map((p) => ({
    url: `${SITE_URL}${platformHref(p.slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // Help documentation: the hub, one page per section, one per article. Like the
  // API reference these are generated from the registry rather than listed by
  // hand, so a new article is submitted the moment it is routed. Listing docs
  // by hand is precisely how the split-billing guide stayed out of the sitemap
  // for a week while rendering perfectly.
  const helpDocEntries: MetadataRoute.Sitemap = docRoutes().map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    // The hub and the section landings carry the broad support queries; the
    // articles under them are long-tail and support those.
    priority: path === "/docs" ? 0.85 : path.split("/").length === 3 ? 0.75 : 0.65,
  }));

  // The regulations library, from its registry. A section's lastModified is the
  // date the rule itself was last amended, which is what a crawler should
  // re-read on; the hub and Part indexes change when the text snapshot does.
  const regulationEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}${REG_BASE}`, lastModified: new Date(TEXT_AS_OF), changeFrequency: "weekly", priority: 0.85 },
    ...PARTS_WITH_PAGES.map((p) => ({
      url: `${SITE_URL}${partHref(p.part)}`,
      lastModified: new Date(TEXT_AS_OF),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...REGS.map((r) => ({
      url: `${SITE_URL}${regHref(r.slug)}`,
      lastModified: new Date(r.official.amendedOn ?? TEXT_AS_OF),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  // Aircraft tax by state, only once published (src/content/aircraft-tax/registry.mjs).
  // lastModified is the date the state's answers were last checked.
  const taxEntries: MetadataRoute.Sitemap = TAX_PUBLISHED
    ? [
        { url: `${SITE_URL}${TAX_BASE}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${SITE_URL}${TAX_BASE}/calculator`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        { url: `${SITE_URL}${FLIGHT_SCHOOL_TAX_PATH}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
        ...COUNTRY_LIST.map((c) => ({ url: `${SITE_URL}${countryHref(c)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.75 })),
        ...ALL_REGIONS.map((r) => ({
          url: `${SITE_URL}${regionHref(r)}`,
          lastModified: new Date(lastChecked(r)),
          changeFrequency: "monthly" as const,
          priority: 0.7,
        })),
      ]
    : [];

  return [
    ...staticEntries,
    ...regulationEntries,
    ...taxEntries,
    ...featureRoutes,
    ...compareEntries,
    ...apiDocEntries,
    ...aiPlatformEntries,
    ...helpDocEntries,
  ];
}
