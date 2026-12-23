import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  PRICE_PER_AIRCRAFT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SUPPORT_EMAIL,
  TRIAL_DAYS,
} from "@/lib/site";

/** Primary nav destinations Google should treat as sitelink candidates. */
export const PRIMARY_NAV = [
  { name: "Features", href: "/features" },
  { name: "Pricing", href: "/pricing" },
  { name: "Free pilot logbook", href: "/features/logbook" },
  { name: "App", href: "/app" },
  { name: "Integrations", href: "/integrations" },
  { name: "Resources", href: "/resources" },
  // Docs earns a sitelink because "aerscheduler docs" and "aerscheduler help"
  // are navigational searches from existing customers, and the whole point of
  // the docs is that those people find an answer instead of sending an email.
  { name: "Docs", href: "/docs" },
] as const;

export type BreadcrumbItem = { name: string; href: string };

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/brand/logo-white.png"),
    email: SUPPORT_EMAIL,
    description: SITE_DESCRIPTION,
    sameAs: [
      APP_STORE_URL,
      PLAY_STORE_URL,
      "https://github.com/aerscheduler",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: SUPPORT_EMAIL,
      contactType: "customer support",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function pilotLogbookJsonLd(description: string, signup: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": absoluteUrl("/features/logbook#app"),
    name: "AerScheduler Pilot Logbook",
    url: absoluteUrl("/features/logbook"),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web, iOS, Android",
    description,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD", url: signup },
    downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Flight School Management Software",
    operatingSystem: "Web, iOS, Android",
    isAccessibleForFree: false,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    softwareHelp: {
      "@type": "CreativeWork",
      url: absoluteUrl("/docs"),
    },
    downloadUrl: [APP_STORE_URL, PLAY_STORE_URL],
    featureList: [
      "Private aircraft owner and single-aircraft rental management ($20/month for one airplane, unlimited approved renters)",
      "Aircraft operating expense tracking (fuel, hangar, insurance, repairs) with live cost per flight hour and per-tail profitability",
      "Aircraft document vault (registration, airworthiness certificate, POH, W&B, insurance) with expiry tracking",
      "Aircraft, instructor, simulator, and classroom scheduling",
      "Student and renter self-booking with currency and checkout enforcement",
      "Ramp-out and ramp-in close-out with automatic Hobbs and tach invoicing",
      "Split billing, account ledgers, autopay, Stripe payments, and QuickBooks Online sync",
      "Part 61 and Part 141 training syllabi, offline lesson grading, and endorsements",
      "Squawk tracking, inspection intervals, AD compliance, AC 120-78B SHA-256 maintenance compliance export, and maintenance work orders",
      "Native iOS and Android apps included",
      "REST API and MCP server for ChatGPT, Claude, Gemini, and AI agents",
    ],
    offers: {
      "@type": "Offer",
      price: String(PRICE_PER_AIRCRAFT),
      priceCurrency: "USD",
      description: `Per aircraft, per month. Simulators and classrooms free, unlimited users, ${TRIAL_DAYS}-day free trial with no credit card required.`,
    },
    slogan: SITE_TAGLINE,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function siteNavigationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: PRIMARY_NAV.map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.href),
    })),
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export const PRICING_FAQS = [
  {
    q: "How much does flight school management software cost?",
    a: `Most flight school platforms price either per aircraft ($10 to $30 per aircraft a month), by custom modular quote per hub (like Flight Schedule Pro), or per active student and flight. AerScheduler is $${PRICE_PER_AIRCRAFT} per aircraft per month with every module, unlimited instructors and students, simulators and classrooms free, native iOS and Android apps, and no setup fees. A 5-aircraft school is $${PRICE_PER_AIRCRAFT * 5}/month flat after a ${TRIAL_DAYS}-day free trial.`,
  },
  {
    q: "Can I use AerScheduler if I only own one airplane?",
    a: `Yes. Choose "I own an airplane" during signup and AerScheduler sets up a private-owner schedule instead of a flight school. You can approve renters or co-owners, set wet or dry hourly rates (or $0 for shared owners), track inspections and FAA ADs, and collect payments automatically for $${PRICE_PER_AIRCRAFT}/month with unlimited users after a ${TRIAL_DAYS}-day free trial.`,
  },
  {
    q: "When does billing start?",
    a: `After your ${TRIAL_DAYS}-day trial. We'll remind you before it ends. No card is required to start.`,
  },
  {
    q: "Do simulators count toward the bill?",
    a: "No. Only aircraft are billed. Simulators and ground-school rooms are free.",
  },
  {
    q: "What if I add or remove an aircraft mid-month?",
    a: "Quantity is prorated. Your subscription follows the size of your flying fleet.",
  },
  {
    q: "Is there a per-user fee?",
    a: "No. Instructors, students, renters, and dispatchers are unlimited.",
  },
  {
    q: "Is the mobile app included?",
    a: "Yes. The native iOS and Android apps are included with every plan. Same price, no mobile surcharge.",
  },
  {
    q: "What is on the Enterprise plan?",
    a: "Enterprise adds custom integrations we build for you, live training for your team, and dedicated support. Single sign-on is coming. It is priced per account rather than per aircraft, so get in touch and we will quote it.",
  },
  {
    q: "Can I use the API on the standard plan?",
    a: "Yes. The REST API and the MCP server, which lets ChatGPT, Claude, Gemini or Cursor work in AerScheduler for you, are included in every plan with no per-call charge.",
  },
  {
    q: "What about Google Calendar or QuickBooks?",
    a: "Google Calendar sync, Stripe payments, and QuickBooks Online are available today. Paid invoices sync to QuickBooks as Sales Receipts. See Integrations and the QuickBooks integration guide for details.",
  },
];

export const MYFBO_MIGRATION_FAQS = [
  {
    q: "Has MyFBO shut down?",
    a: "Yes. MyFBO closed at the end of August 2026, and myfbo.com now redirects to another company's site. Logins and exports went with it, so whatever you downloaded before then is the copy you have.",
  },
  {
    q: "I never downloaded my MyFBO data. Can I still switch?",
    a: "Yes. Start from your aircraft list and your members' email addresses: add each aircraft with its rates, then paste the emails into one bulk invite. Most schools are booking the same day.",
  },
  {
    q: "Do I need a demo to start AerScheduler?",
    a: "No. Create an account, pick your persona (school, club, FBO, or solo instructor), and follow the in-app setup. You can be booking in minutes.",
  },
  {
    q: "Can you import my MyFBO .bak automatically?",
    a: "There is no one-click importer. Send us the .bak or CSV exports and we will help map your aircraft and members into AerScheduler.",
  },
  {
    q: "How much does AerScheduler cost?",
    a: `$${PRICE_PER_AIRCRAFT} per aircraft per month after a ${TRIAL_DAYS}-day free trial. Simulators and rooms are free. Unlimited users.`,
  },
  // Absorbed from /resources/myfbo-alternative when that page was merged into
  // the migration guide. These answer the "what should I replace it with"
  // half of the search, which the migration steps alone did not.
  {
    q: "What should I look for in a MyFBO alternative?",
    a: "Dispatch scheduling your front desk can run, pricing you can predict, billing that closes a flight into an invoice, a mobile app your instructors will actually open, and a way to start without waiting on a sales team.",
  },
  {
    q: "Is AerScheduler a full MyFBO replacement?",
    a: "It covers scheduling, fleet, people, billing, maintenance, training records and compliance, on web and native iOS and Android apps. Run both systems in parallel for a week before you cut over, so dispatch and billing are proven on your own operation first.",
  },
];
