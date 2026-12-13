import { PRICE_PER_AIRCRAFT, TRIAL_DAYS } from "@/lib/site";

/**
 * Competitor comparison pages.
 *
 * These are paid landing pages before they are anything else. Somebody clicks an
 * ad while searching a competitor by name, so the offer and the CTA sit above the
 * fold, and the page shows the product working rather than describing it.
 *
 * Three rules, all of them learned the expensive way:
 *
 * 1. **Every third-column claim has to be defensible from that company's own
 *    public pages.** "Not published" means we could not confirm it, not that it is
 *    missing. Each entry records where its facts came from and when.
 * 2. **Do not argue on ground we are weakest.** Training is the newest module and
 *    no school is running it in anger yet, so it is off these pages entirely. It
 *    is compared on /features/training for anyone who goes looking. We neither
 *    claim it here nor concede it.
 * 3. **A page with no losing rows is not believed.** `notFit` is real, and on the
 *    free competitor it is very real.
 *
 * Adding one: add the entry here and it routes, renders, enters the sitemap and
 * the search index automatically. Nothing else to register.
 */

export type CompetitorSlug =
  | "flight-schedule-pro"
  | "flight-circle"
  | "coflyt"
  | "aviatize"
  | "aircraftmx"
  | "wingbase"
  | "schedule-pointe"
  | "flightlogger"
  | "talon-systems"
  | "airplane-manager"
  | "bookourplane"
  | "foreflight-logbook"
  | "logten-pro"
  | "myflightbook";

/**
 * One row of the side-by-side. The optional fourth value is a group heading; the
 * page starts a new group whenever it changes, so rows of a group sit together.
 */
export type CompareRow = [topic: string, ours: string, theirs: string, group?: string];

/** The home page sections a comparison page can re-angle (see `angles`). */
export type CompareSectionId = "scheduling" | "billing" | "maintenance" | "work-orders" | "reporting";

/**
 * A comparison page's take on one of the shared feature sections. Every field is
 * optional; whatever is left out keeps the home page's wording. `title` takes a
 * "\n" for its line break. `note` is one sentence set against the other product,
 * and has to meet rule 1 like any table row.
 */
export type SectionAngle = {
  title?: string;
  body?: string;
  note?: string;
};

export type CompareProof = {
  title: string;
  body: string;
  href: string;
  label: string;
};

export type Competitor = {
  slug: CompetitorSlug;
  /** "school" (default) for flight school operations software, "logbook" for standalone pilot logbook comparisons. */
  kind?: "school" | "logbook";
  /** How the other product refers to itself. Used in headings and table columns. */
  name: string;
  /** Short label for nav, breadcrumbs and search results. */
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  ogDescription: string;
  /**
   * The H1. Names the visitor's intent ("a modern alternative to X") rather than
   * opening with a table, because somebody who typed a competitor's name has
   * already decided they want software and is now deciding whether to move.
   * The "AerScheduler vs X" phrasing survives as the eyebrow above it and in the
   * title tag, so the comparison query is not given up to win the alternative one.
   */
  heroHeadline: string;
  /**
   * Hero paragraph. Sells the outcome and takes the switching risk off the table.
   * The objection on these pages is never "is this different", it is "is this
   * worth the disruption", so this paragraph has to answer the second one.
   */
  intro: string;
  /**
   * The hero's paragraph, when the page has its own. Without one the page uses a
   * plain description of the product.
   */
  heroSubhead?: string;
  /**
   * What the other product sells, one line each, for the back panel of the hero's
   * price card (Flight Schedule Pro's hubs, say). The price itself is always the
   * "Pricing" row's third column, so the hero and the table cannot disagree.
   */
  priceLines?: (string | [label: string, note: string])[];
  /**
   * Which picture the hero shows. "price" (the default) is the live price card;
   * use it only where our price wins. "app" sets our app against what the other
   * product publishes about its phone experience (`phoneLines`).
   */
  heroVisual?: "price" | "app";
  phoneLines?: [label: string, value: string][];
  /** The "app" picture's panel title and tag. Default "{name} on a phone", no tag. */
  phoneTitle?: string;
  phoneTag?: string;
  /** Per-section copy for the shared feature sections. */
  angles?: Partial<Record<CompareSectionId, SectionAngle>>;
  reasons: string[];
  rows: CompareRow[];
  /** Trailing note under the table. Trademark line plus the "not published" caveat. */
  disclaimer: string;
  proofsTitle: string;
  proofs: CompareProof[];
  notFitTitle: string;
  notFit: string[];
};

const PRICE_ROW_OURS = `$${PRICE_PER_AIRCRAFT}/mo per aircraft. Unlimited users. Simulators and classrooms free.`;

/** Reused verbatim so one wording change cannot drift across seven pages. */
const disclaimerFor = (name: string) =>
  `${name} is a trademark of its owner. Rows describe what each product publishes; "not published" means we could not confirm it, not that it is absent.`;

/** Proof cards that are true on every page, drawn from what schools run daily. */
const PROOF_CLOSE_OUT: CompareProof = {
  title: "The flight closes itself out into an invoice",
  body: "Ramp in with Hobbs, tach and fuel, and the invoice drafts from the rates already on the tail. No export, no second system, no evening spent reconciling the day's flying against the schedule.",
  href: "/features/billing",
  label: "Billing",
};

const PROOF_SIMS_FREE: CompareProof = {
  title: "Simulators and classrooms cost nothing",
  body: `They are first-class resources on the dispatch board, bookable like any tail, and they never appear on your bill. You pay $${PRICE_PER_AIRCRAFT} per aircraft and nothing else, however many people you invite.`,
  href: "/pricing",
  label: "Pricing",
};

const PROOF_SPLIT: CompareProof = {
  title: "One reservation can hold several people, and several invoices",
  body: "A ground-school class, two pilots sharing a cross-country, a checkride with an examiner. Split the cost per head, by logged time, or in shares you set, and everyone gets their own invoice.",
  href: "/resources/split-billing-shared-flights",
  label: "Split billing",
};

const PROOF_MULTI_DAY: CompareProof = {
  title: "The tail goes out on Friday and comes back Sunday",
  body: "Multi-day trips are one reservation across nights, with an overnight minimum you set per aircraft or school-wide, so a weekend rental does not need a manual invoice and a mental note.",
  href: "/resources/overnight-and-multi-day-rentals",
  label: "Multi-day rentals",
};

/**
 * Realtime is genuinely deployed (POST /realtime/ticket authenticates in prod, and
 * the server publishes on the schedule, notifications and billing channels), so
 * this is a claim we can make. Written as the consequence rather than the
 * mechanism: nobody buys software because it uses WebSockets.
 */
const PROOF_REALTIME: CompareProof = {
  title: "The whole school sees the same schedule, immediately",
  body: "A booking change reaches every browser and phone in the school as it happens, so the front desk, the instructor walking to the ramp and the student at home are never looking at three different versions of today.",
  href: "/features/scheduling",
  label: "Scheduling & Dispatch",
};


/**
 * The switching offer, shared by every comparison page.
 *
 * This is the single biggest lever on these pages: the objection is not "is
 * AerScheduler different", it is "is moving worth the disruption". Nothing here
 * is a product feature, and the wording is careful about that.
 *
 * What each line is standing on, so nobody has to re-derive it:
 *
 * - **Moving data is a PERSON, not an importer.** There is no import pipeline in
 *   the codebase and the copy must never imply one. Confirmed with Tony on
 *   2026-08-19: no code for it, but the team will do it by hand when a school
 *   asks. Written as "a person", deliberately, so nobody arrives expecting a
 *   one-click migration from a competitor's export.
 * - **Onboarding help is offered, never required.** Self-serve signup is the
 *   whole advantage over the demo-led incumbents, so help is framed as available
 *   rather than as a gate. "Never as a condition of signing up" earns its place.
 * - **Running in parallel** needs nothing from us: two systems, no integration.
 * - **CSV export** is real. The report engine serialises to CSV for ordinary
 *   users (`server/src/routes/reports/engine.routes.ts`). Note it says reports,
 *   not "all your data". (The public API was Enterprise-only until 2026-12-05.)
 *
 * `{name}` is substituted with the competitor's own name by `compare-page.tsx`.
 */
export const SWITCH_OFFER = {
  title: "Moving from {name}",
  items: [
    {
      title: "A person moves your data, not an importer",
      body: "Export what you can out of {name} and we get it into AerScheduler with you. Odd formats and missing fields become a conversation rather than a dead end, because a human is doing it.",
    },
    {
      title: "We set the school up with you",
      body: "Aircraft, rates, instructors, permissions and booking rules, configured with the team that builds the product. On a call if you want one, and never as a condition of signing up.",
    },
    {
      title: "Keep both running until you are ready",
      body: "Nothing forces a cutover date. Run {name} alongside AerScheduler and stop using it when the front desk stops opening it, which is usually the moment you know.",
    },
    {
      title: "Nothing to sign, nothing locked in",
      body: `${TRIAL_DAYS} days free and no card to start. Every report exports to CSV, so the answer to "what if we change our mind" is a download rather than a support ticket.`,
    },
  ],
};

export const COMPETITORS: Record<CompetitorSlug, Competitor> = {
  /* ---------------------------------------------------------------- */
  /* Flight Schedule Pro                                               */
  /* Facts from flightschedulepro.com, checked 2026-08-18, rechecked   */
  /* 2026-10-16 page by page:                                          */
  /* - /plans-and-pricing: a Scheduling Hub with Billing, Training,    */
  /*   Maintenance and Reporting Hubs added, or a Suite; "simple per   */
  /*   aircraft pricing" by custom quote, no figure.                   */
  /* - /ios-app: "iPhone or iPad"; offline grading, self-dispatch.     */
  /*   A Google Play search returns no app of theirs.                  */
  /* - /maintenance-hub: work orders with clock-in and clock-out,      */
  /*   serialized parts inventory with low-stock alerts, logbook       */
  /*   entries from the work, recurring reminders. No word of outside  */
  /*   owners, owner approvals or ADs.                                 */
  /* - /automated-billing: their own merchant account, QuickBooks      */
  /*   Online sync, minimum balance before dispatch, packages.         */
  /* - /in-app-api-access: a custom API, "case-by-case".               */
  /* The AD row describes the AD library (server adLibrary.service.ts, */
  /* built 2026-10-16); Tony asked for it to be written as shipped.    */
  /* ---------------------------------------------------------------- */
  "flight-schedule-pro": {
    slug: "flight-schedule-pro",
    name: "Flight Schedule Pro",
    navLabel: "vs Flight Schedule Pro",
    seoTitle: "Flight Schedule Pro Alternative and Pricing",
    seoDescription: `Flight Schedule Pro does not publish its price. AerScheduler is $${PRICE_PER_AIRCRAFT} per aircraft a month with every module and user included, native iOS and Android apps, and a ${TRIAL_DAYS}-day trial with no card and no demo call.`,
    ogDescription:
      "A published price instead of a quote, every module in one plan, iOS and Android apps, and work orders on customers' aircraft.",
    heroHeadline: "The Flight Schedule Pro alternative with every module included",
    heroSubhead: `Flight Schedule Pro sells scheduling, billing, training, maintenance and reporting as separate hubs, priced by quote. AerScheduler puts all of it in one plan at $${PRICE_PER_AIRCRAFT} per aircraft a month, with iOS and Android apps and every user included, and you can start today.`,
    priceLines: ["Scheduling Hub", "Billing Hub", "Training Hub", "Maintenance Hub", "Reporting Hub"],
    intro: "Flight Schedule Pro works, and your school has years of history inside it. That is exactly why moving feels like a project, and it is the part we take off you: we move your data with you, set the school up with you, and you keep Flight Schedule Pro running until your staff stop reaching for it. What is on the other side is one system for the schedule, the invoice and the maintenance record, and a price you can read on this page.",
    angles: {
      scheduling: {
        note: "Its app is for iPhone and iPad. AerScheduler's runs on iOS and Android, so the renter with an Android phone books from the app too.",
      },
      billing: {
        title: "Billing\nin every plan",
        note: "Billing is Flight Schedule Pro's Billing Hub, added to a plan. Here it is part of the price, with an invoice each when several people share a flight.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
        note: "Flight Schedule Pro sells maintenance as its Maintenance Hub and does not publish AD tracking. Here inspections, squawks and ADs come with every plan.",
      },
      "work-orders": {
        note: "Flight Schedule Pro's Maintenance Hub runs work orders with mechanic time clocks. It does not publish owner approvals or billing an aircraft's owner.",
      },
      reporting: {
        title: "Reporting\non the same plan",
        note: "Both email reports on a schedule. Here every report is part of the price, where Flight Schedule Pro sells a Reporting Hub.",
      },
    },
    reasons: [
      "You want to start this week, without a demo call",
      "You want the price on the page, not a quote",
      "Your front desk wants a board that updates on every screen the moment a booking moves",
      "Your renters and instructors carry Android phones as well as iPhones",
    ],
    rows: [
      ["Pricing", PRICE_ROW_OURS, "Per aircraft, by custom quote. No price published.", "Buying it"],
      [
        "What the price covers",
        "Scheduling, billing, maintenance, work orders and reporting, in every plan.",
        "A Scheduling Hub, with Billing, Training, Maintenance and Reporting Hubs added one by one or as a Suite.",
        "Buying it",
      ],
      [
        "Getting started",
        "Sign up and put the first flight on the board the same day. No call needed.",
        "Request a demo, or ask for pricing.",
        "Buying it",
      ],
      [
        "Booking",
        "Only the times when the aircraft, instructor and student are all free are offered, checked for currency and checkouts, and live on every screen.",
        "Drag-and-drop scheduling, and Intelligent Scheduling in beta.",
        "Running the day",
      ],
      [
        "Mobile apps",
        "iOS and Android, for students, renters, instructors and mechanics.",
        "iOS app for iPhone and iPad.",
        "Running the day",
      ],
      [
        "Live schedule",
        "Every screen in the school updates the moment a booking changes.",
        "Not published",
        "Running the day",
      ],
      [
        "Close-out",
        "Ramp-in drafts the invoice from the meters and the rates on the tail. Card, ACH or account balance.",
        "Automated billing through their own merchant account.",
        "Running the day",
      ],
      [
        "Inspections",
        "Tach, Hobbs and calendar-month countdowns. An overdue inspection grounds the aircraft.",
        "Recurring maintenance reminders.",
        "Maintenance",
      ],
      [
        "Airworthiness directives",
        "Every AD in the library naming the airframe, engine or propeller, listed for a person to decide, with alerts for new ones.",
        "Not published",
        "Maintenance",
      ],
      [
        "Work orders",
        "On your own fleet and on customers' aircraft.",
        "Work orders with mechanic clock-in and clock-out.",
        "Maintenance",
      ],
      [
        "Owner approval and billing",
        "The owner approves, declines or puts off each finding online, then pays the job's invoice by card or ACH.",
        "Not published",
        "Maintenance",
      ],
      [
        "Parts",
        "Parts on each job at cost plus your markup, labor at your shop rate.",
        "Serialized parts inventory with low-stock alerts, and logbook entries written from the work.",
        "Maintenance",
      ],
      [
        "Integrations",
        "Stripe, Google Calendar and QuickBooks Online.",
        "QuickBooks Online and an integrations marketplace.",
        "Connecting",
      ],
      [
        "API",
        "A documented public REST API and an MCP server for AI agents, on every plan.",
        "A custom API, enabled case by case.",
        "Connecting",
      ],
    ],
    disclaimer: `Flight Schedule Pro is a long-standing product and a trademark of its owner. Rows describe what each product publishes; "not published" means we could not confirm it, not that it is absent.`,
    proofsTitle: "Also in every plan",
    proofs: [PROOF_SIMS_FREE, PROOF_SPLIT, PROOF_MULTI_DAY],
    notFitTitle: "When we may not be the right fit",
    notFit: [
      "You already run a large deployment and moving it would cost more than it saves",
      "You want a guided enterprise rollout with a named account team",
      "You want parts inventory and logbook entries kept inside the maintenance software",
      "You need a specific workflow or integration we do not cover yet",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Flight Circle                                                     */
  /* Facts from flightcircle.com, checked 2026-08-18, rechecked        */
  /* 2026-10-16 (the August entry said "quoted per school" and         */
  /* "account setup with the vendor"; both were wrong):                */
  /* - docs/about-flight-circle/pricing: "$10 per month, per aircraft  */
  /*   or sim", unlimited users. Home page: self-serve Sign Up and a   */
  /*   60-day free trial. So price is NOT our argument here.           */
  /* - docs/users/faq: on a phone it is a web app added to the home    */
  /*   screen; "Soon we will have offline options". No Flight Circle   */
  /*   app on the App Store (iTunes search API) or Google Play.        */
  /* - schedule settings: "Rideshare" adds a second user and splits    */
  /*   the bill; a multi-day scheduling restriction exists.            */
  /* - maintenance reminders: meter, time and calendar; expired ones   */
  /*   block dispatch for basic users; an AD is a reminder you enter,  */
  /*   with a reference URL. No work orders anywhere in the docs.      */
  /* - also: ledger, autopay, block time contracts, inventory and      */
  /*   point of sale, a safety management system, QuickBooks Online,   */
  /*   Google Calendar, Mailchimp, Fiserv terminals, API by contact.   */
  /* ---------------------------------------------------------------- */
  "flight-circle": {
    slug: "flight-circle",
    name: "Flight Circle",
    navLabel: "vs Flight Circle",
    seoTitle: "Flight Circle Alternative with Native Apps",
    seoDescription: `Compare AerScheduler and Flight Circle: native iOS and Android apps instead of a home-screen web app, any number of people billed on one flight, work orders on customers' aircraft, and ADs picked from a library.`,
    ogDescription:
      "Native iOS and Android apps, split billing for any number of people, work orders and an AD library.",
    heroHeadline: "The Flight Circle alternative with native iOS and Android apps",
    heroSubhead: "Flight Circle runs on a phone as a web page added to the home screen. AerScheduler has its own apps on the App Store and Google Play, and a dispatch board that updates on every screen the moment a booking moves, with billing, maintenance and work orders on the same record.",
    heroVisual: "app",
    phoneTag: "No native app",
    phoneLines: [
      ["App Store", "Not listed"],
      ["Google Play", "Not listed"],
      ["How you get it", "Add the website to the home screen from the browser"],
      ["Offline", "\"Soon\", in its own FAQ"],
    ],
    intro: "Flight Circle already runs your schedule, so the question is not whether software helps. It is whether the rest of the day still costs you more admin than it should. We move your data and set the school up with you, and you keep Flight Circle running in parallel for as long as it takes to trust the new one.",
    angles: {
      scheduling: {
        note: "Both check checkouts and currency before a booking saves. Here students and renters book from a native app, with a push notification when the schedule changes.",
      },
      billing: {
        title: "Billing\nfor shared flights",
        note: "Flight Circle's Rideshare splits a flight between two pilots. Here any number of people share a booking, split per head, by logged time or in set shares, with an invoice each.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
        note: "In Flight Circle an AD is a reminder you type in, with a link to the directive. Here you pick it from the library and track it on the airframe or the component it applies to.",
      },
      "work-orders": {
        note: "Flight Circle tracks squawks and maintenance reminders, and its documentation has no work orders. Here a job runs from the finding to the owner's approval to a paid invoice.",
      },
      reporting: {
        note: "Flight Circle has standard reports with CSV export. Here each of 21 reports can be filtered, grouped, saved as a view and emailed daily, weekly or monthly.",
      },
    },
    reasons: [
      "Your front desk wants a board that updates on every screen the moment a booking moves",
      "Your pilots want an app from the App Store or Google Play, not a website on the home screen",
      "Several people share flights and each needs their own invoice",
      "Your mechanics work on customers' aircraft as well as your own",
    ],
    rows: [
      ["Pricing", PRICE_ROW_OURS, "$10 per aircraft or simulator a month. Unlimited users.", "Buying it"],
      [
        "Booking",
        "Only the times when the aircraft, instructor and student are all free are offered, checked for currency and checkouts, and live on every screen.",
        "A schedule with split views, recurring reservations and booking restrictions.",
        "Scheduling",
      ],
      [
        "Live schedule",
        "Every screen in the school updates the moment a booking changes.",
        "Not published",
        "Scheduling",
      ],
      [
        "Mobile apps",
        "Native apps on the App Store and Google Play, with push notifications.",
        "A web app added to the home screen from the browser. Not on the App Store or Google Play.",
        "Scheduling",
      ],
      [
        "Shared flights",
        "Any number of people on one booking, split per head, by logged time or in set shares, with an invoice each.",
        "Rideshare: a second pilot on the reservation, with the bill split between them.",
        "Money",
      ],
      [
        "Overnight trips",
        "One reservation across nights, with a minimum charge per night set per aircraft.",
        "A multi-day scheduling restriction. Per-night minimums not published.",
        "Money",
      ],
      [
        "Close-out",
        "Ramp-in drafts the invoice from the meters and the rates on the tail. Card, ACH or account balance.",
        "Check-in bills the flight. Cards on file, ACH, autopay and a member ledger.",
        "Money",
      ],
      [
        "Inspections",
        "Tach, Hobbs and calendar-month countdowns. An overdue inspection grounds the aircraft.",
        "Meter, time and calendar reminders. An expired one blocks dispatch for basic users.",
        "Maintenance",
      ],
      [
        "Airworthiness directives",
        "Every AD in the library naming the airframe, engine or propeller, from a library updated daily, listed for a person to decide.",
        "Entered by hand as a maintenance reminder, with a link to the directive.",
        "Maintenance",
      ],
      [
        "Work orders",
        "On your own fleet and on customers' aircraft, with the owner approving each finding online and paying the invoice.",
        "Not published",
        "Maintenance",
      ],
      [
        "Integrations",
        "Stripe, Google Calendar and QuickBooks Online.",
        "QuickBooks Online, Google Calendar, Mailchimp and Fiserv card terminals.",
        "Connecting",
      ],
      [
        "API",
        "A documented public REST API and an MCP server for AI agents, on every plan.",
        "By arrangement: contact them.",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("Flight Circle"),
    proofsTitle: "Also in every plan",
    proofs: [PROOF_SIMS_FREE, PROOF_REALTIME, PROOF_MULTI_DAY],
    notFitTitle: "When we may not be the right fit",
    notFit: [
      "Cost per aircraft decides it: Flight Circle publishes $10 a month per aircraft or simulator",
      "You want a safety management system with safety reports in the same tool",
      "You sell at the counter and want inventory and a point of sale in the scheduler",
      "You already run a large deployment elsewhere and moving it would cost more than it saves",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Schedule Pointe                                                   */
  /* Facts from schedulepointe.com, checked 2026-08-18, rechecked      */
  /* 2026-10-16: serves flight schools, clubs and charter alongside    */
  /* medical practices, health clubs, CPA firms and salons; modules    */
  /* listed as Scheduling, Dispatch, Invoicing, Accounts Receivable,   */
  /* Curriculum and Advanced Maintenance Tracking; no published        */
  /* pricing, a phone number and a custom demo; iOS and Android apps   */
  /* (SchedulePt, SchedulePointeGo). Nothing on ADs or work orders.    */
  /* ---------------------------------------------------------------- */
  "schedule-pointe": {
    slug: "schedule-pointe",
    name: "Schedule Pointe",
    navLabel: "vs Schedule Pointe",
    seoTitle: "Schedule Pointe Alternative for Flight Schools",
    seoDescription: `Compare AerScheduler and Schedule Pointe for flight schools and clubs: software built only for aviation, $${PRICE_PER_AIRCRAFT}/mo per aircraft published, self-serve signup, work orders and AD tracking.`,
    ogDescription:
      "Built only for aviation, with a published price, work orders and AD tracking.",
    heroHeadline: "The Schedule Pointe alternative built only for flight schools and clubs",
    heroSubhead: `Schedule Pointe sells the same scheduling platform to medical practices, salons and CPA firms, and its price comes after a phone call. AerScheduler is built only for flying operations, at $${PRICE_PER_AIRCRAFT} per aircraft a month with every user included, and you can start today.`,
    intro: "Every screen in AerScheduler was drawn for a flight line rather than adapted from another industry, the price is published, and you can be dispatching this afternoon instead of waiting for a call back. If you are on Schedule Pointe today, we help you move what you can export and configure the school with you, and nothing forces a cutover date.",
    angles: {
      scheduling: {
        note: "Schedule Pointe's scheduling also runs salons, health clubs and CPA firms. Here every screen is built around aircraft, instructors, checkouts and currency.",
      },
      billing: {
        note: "Schedule Pointe lists invoicing and accounts receivable. Here close-out drafts the invoice from the meters, and several people on one flight each get their own.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
        note: "Schedule Pointe lists advanced maintenance tracking and does not publish AD tracking. Here ADs come from a library and sit on the airframe or the component.",
      },
      "work-orders": {
        note: "Schedule Pointe does not publish work orders. Here a job runs from the finding to the owner's approval to a paid invoice.",
      },
    },
    reasons: [
      "The price is published, so you can decide without booking a call",
      "Every screen was designed for a flight school, not adapted from another industry",
      "Self-serve signup, on the schedule the same day",
      "Your shop works on customers' aircraft as well as your own",
    ],
    rows: [
      ["Pricing", PRICE_ROW_OURS, "Not published. Quoted per operation", "Buying it"],
      [
        "Getting started",
        "Self-serve signup. On the schedule the same day.",
        "Custom demo, arranged by phone",
        "Buying it",
      ],
      [
        "Who it is built for",
        "Flight schools, flying clubs and aircraft rental operations. Aviation only.",
        "Aviation operations, plus medical practices, health clubs, CPA firms and salons on the same platform",
        "Buying it",
      ],
      [
        "Booking",
        "Only the times when the aircraft, instructor and student are all free are offered, checked for currency and checkouts, and live on every screen.",
        "Scheduling and dispatch",
        "Running the day",
      ],
      [
        "Mobile apps",
        "Native iOS and Android apps for the whole team. Book, dispatch and close out from the ramp.",
        "iOS and Android apps",
        "Running the day",
      ],
      [
        "Closing out a flight",
        "Ramp in with Hobbs, tach and fuel, and the invoice drafts from the rates on the tail.",
        "Invoicing and accounts receivable",
        "Money",
      ],
      [
        "Several people on one flight",
        "Built in. Split per head, by logged time, or in set shares. One invoice each.",
        "Not published",
        "Money",
      ],
      [
        "Multi-day trips",
        "One reservation across nights, with a per-night minimum set per tail.",
        "Not published",
        "Money",
      ],
      [
        "Inspections",
        "Tach, Hobbs and calendar-month countdowns. An overdue inspection grounds the aircraft.",
        "Advanced maintenance tracking",
        "Maintenance",
      ],
      [
        "Airworthiness directives",
        "Every AD in the library naming the airframe, engine or propeller, from a library updated daily, listed for a person to decide.",
        "Not published",
        "Maintenance",
      ],
      [
        "Work orders",
        "On your own fleet and on customers' aircraft, with the owner approving each finding online and paying the invoice.",
        "Not published",
        "Maintenance",
      ],
      [
        "Integrations",
        "Stripe, Google Calendar and QuickBooks Online, plus a public REST API and an MCP server for AI agents, on every plan.",
        "Not published",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("Schedule Pointe"),
    proofsTitle: "Also in every plan",
    proofs: [PROOF_REALTIME, PROOF_SIMS_FREE, PROOF_MULTI_DAY],
    notFitTitle: "When we may not be the right fit",
    notFit: [
      "You run charter alongside training and need crew duty-time tracking, which we do not build",
      "You schedule something other than aircraft and want one vendor across all of it",
      "You need a workflow or integration we do not cover yet",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* FlightLogger                                                      */
  /* Facts from flightlogger.net/packages, checked 2026-08-18,         */
  /* rechecked 2026-10-16: the platform package includes unlimited     */
  /* aircraft, simulators, renters, instructors, crew and admin users, */
  /* with "Active Student & Operations Flights Fees" on top, priced by */
  /* quote ("Only pay for what you train"). Optional add-on modules    */
  /* include the Financial Module (billing, QuickBooks), Business      */
  /* Insights, an LMS, a safety management system and an Integration   */
  /* Module. No dollar figures are published, so none are quoted here. */
  /* ---------------------------------------------------------------- */
  flightlogger: {
    slug: "flightlogger",
    name: "FlightLogger",
    navLabel: "vs FlightLogger",
    seoTitle: "FlightLogger Alternative With No Per-Student Fees",
    seoDescription: `Compare AerScheduler and FlightLogger: a flat $${PRICE_PER_AIRCRAFT}/mo per aircraft with every module and user included, versus a platform fee plus charges for each active student and operational flight.`,
    ogDescription:
      "A flat price per aircraft versus a bill that grows with every student and flight.",
    heroHeadline: "The FlightLogger alternative that does not charge per student",
    heroSubhead: `FlightLogger adds a fee for every active student and operational flight on top of its platform package, and billing and business reports are add-on modules. AerScheduler is $${PRICE_PER_AIRCRAFT} per aircraft a month with every module and every user included, however many students you train.`,
    priceLines: [
      ["Platform package", "Quote"],
      ["Active students", "Fee per student"],
      ["Operational flights", "Fee per flight"],
      ["Financial Module", "Add-on"],
      ["Business Insights", "Add-on"],
    ],
    intro: "The clearest difference shows up when the school grows. FlightLogger prices on active students and operational flights, so a bigger intake costs more; AerScheduler charges for aircraft and nothing else, so it does not. Moving is not a project either. We help get your data across and set the school up with you, and you can run both systems until the change has stuck.",
    angles: {
      billing: {
        title: "Billing\nin every plan",
        note: "Billing is FlightLogger's Financial Module, an add-on. Here it is part of the price, with an invoice each when several people share a flight.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
        note: "FlightLogger does not publish AD tracking. Here ADs come from a library and sit on the airframe or the component they apply to.",
      },
      "work-orders": {
        note: "FlightLogger does not publish work orders on customers' aircraft. Here a job runs from the finding to the owner's approval to a paid invoice.",
      },
      reporting: {
        title: "Reporting\non the same plan",
        note: "Business Insights is a FlightLogger add-on. Here all 21 reports come with every plan.",
      },
    },
    reasons: [
      "Your software cost stops depending on how busy you are",
      `One published number: $${PRICE_PER_AIRCRAFT} per aircraft per month`,
      "Billing and reports are in the plan, not add-on modules",
      "Self-serve signup, no quote and no discovery call",
    ],
    rows: [
      [
        "Pricing",
        PRICE_ROW_OURS,
        "Platform package plus active-student and operational-flight fees",
        "Buying it",
      ],
      [
        "What moves your bill",
        "The number of aircraft. Nothing else.",
        "How many students are active and how much you fly",
        "Buying it",
      ],
      [
        "What the price covers",
        "Scheduling, billing, maintenance, work orders and reporting, in every plan.",
        "The platform, with the Financial Module, Business Insights and others as add-ons",
        "Buying it",
      ],
      [
        "Getting started",
        "Self-serve signup. On the schedule the same day.",
        "Custom quote based on training volume",
        "Buying it",
      ],
      [
        "Booking",
        "Only the times when the aircraft, instructor and student are all free are offered, checked for currency and checkouts, and live on every screen.",
        "Scheduling",
        "Running the day",
      ],
      [
        "Mobile apps",
        "Native iOS and Android apps for the whole team. Book, dispatch and close out from the ramp.",
        "Available",
        "Running the day",
      ],
      [
        "Closing out a flight",
        "Ramp in with Hobbs, tach and fuel, and the invoice drafts from the rates on the tail.",
        "Through the Financial Module, an add-on",
        "Money",
      ],
      [
        "Several people on one flight",
        "Built in. Split per head, by logged time, or in set shares. One invoice each.",
        "Not published",
        "Money",
      ],
      [
        "Inspections",
        "Tach, Hobbs and calendar-month countdowns. An overdue inspection grounds the aircraft.",
        "Available",
        "Maintenance",
      ],
      [
        "Airworthiness directives",
        "Every AD in the library naming the airframe, engine or propeller, from a library updated daily, listed for a person to decide.",
        "Not published",
        "Maintenance",
      ],
      [
        "Work orders",
        "On your own fleet and on customers' aircraft, with the owner approving each finding online and paying the invoice.",
        "Not published",
        "Maintenance",
      ],
      [
        "Integrations",
        "Stripe, Google Calendar and QuickBooks Online, plus a public REST API and an MCP server for AI agents, on every plan.",
        "QuickBooks through the Financial Module, and an Integration Module add-on",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("FlightLogger"),
    proofsTitle: "What a fixed price actually buys you",
    proofs: [PROOF_SIMS_FREE, PROOF_REALTIME, PROOF_MULTI_DAY],
    notFitTitle: "When we may not be the right fit",
    notFit: [
      "You train under EASA rules and need reporting built around them. We are built for FAA Part 61 and Part 141 operations",
      "You run a multi-base academy and need a single deployment across several countries",
      "You need a workflow or integration we do not cover yet",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Talon Systems                                                     */
  /* Facts from talonsystems.com and talonsystems.com/taloneta,        */
  /* checked 2026-08-18, rechecked 2026-10-16: trading since 2001,     */
  /* product is TalonETA, web-based training management for            */
  /* universities and flight schools with Embry-Riddle and Western     */
  /* Michigan named as customers, sold via "Request a Demo" with no    */
  /* published pricing, configurable per customer. Separate products:  */
  /* Talon RMS (maintenance, "integrates with RMS"), Talon Mobile and  */
  /* TalonSMART. ETA lists "300+ Built-In Reports" with automated      */
  /* delivery, smart scheduling that checks currency, and automated    */
  /* billing from contract or student rates. The August entry said     */
  /* mobile was "not published"; Talon Mobile exists, so it is fixed.  */
  /* RMS was not reviewed, so nothing here claims what it lacks.       */
  /* ---------------------------------------------------------------- */
  "talon-systems": {
    slug: "talon-systems",
    name: "Talon Systems",
    navLabel: "vs Talon Systems",
    seoTitle: "Talon ETA Alternative for Independent Flight Schools",
    seoDescription: `Compare AerScheduler and Talon Systems ETA: one system at $${PRICE_PER_AIRCRAFT}/mo per aircraft that an independent school sets up itself, versus ETA, RMS and Talon Mobile sold by demo and configured per organization.`,
    ogDescription:
      "One system you set up yourself, versus separate products sold by demo.",
    heroHeadline: "The Talon Systems alternative for independent flight schools and clubs",
    heroSubhead: `Talon sells ETA, RMS for maintenance and Talon Mobile as separate products, by demo, mostly to universities and large academies. AerScheduler is one system at $${PRICE_PER_AIRCRAFT} per aircraft a month with every user included, and an independent school can set it up this afternoon.`,
    priceLines: [
      ["Talon ETA", "Training and operations"],
      ["Talon RMS", "Separate product"],
      ["Talon Mobile", "Separate product"],
      ["TalonSMART", "Separate product"],
    ],
    intro: "Talon builds ETA for university programs with a procurement process behind them, and for that kind of operation it is a real fit. If you run an independent school or club, you can have AerScheduler configured and dispatching this afternoon, at a price that is published rather than negotiated. Coming off ETA, we help move what you can export and set the school up with you.",
    angles: {
      scheduling: {
        note: "Both check instructor and aircraft currency before a booking. Talon configures ETA for each organization; here a school sets its own rules in an afternoon.",
      },
      billing: {
        note: "Talon bills each activity from contract or student rates. Here close-out drafts the invoice from the meters, and any number of people can share a flight with an invoice each.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
        note: "Talon tracks maintenance in RMS, a separate product. Here inspections, squawks and ADs live in the same system as the schedule.",
      },
    },
    reasons: [
      "You want to evaluate the software by using it, not by sitting through a demo",
      "The price is published and does not depend on a negotiation",
      "Scheduling, billing and maintenance are one system, not separate products",
      `A school with six aircraft pays $${PRICE_PER_AIRCRAFT * 6} a month, all users included`,
    ],
    rows: [
      ["Pricing", PRICE_ROW_OURS, "Not published. Quoted per organization", "Buying it"],
      [
        "Getting started",
        "Self-serve signup. On the schedule the same day.",
        "Request a demo",
        "Buying it",
      ],
      [
        "Typical customer",
        "Independent flight schools, flying clubs and rental operations.",
        "Universities and flight training organizations, including named university programs",
        "Buying it",
      ],
      [
        "Setup",
        "You configure it yourself in an afternoon.",
        "Configured to the organization's requirements",
        "Buying it",
      ],
      [
        "Booking",
        "Only the times when the aircraft, instructor and student are all free are offered, checked for currency and checkouts, and live on every screen.",
        "Scheduling and flight operations",
        "Running the day",
      ],
      [
        "Mobile apps",
        "Native iOS and Android apps for the whole team, in the same plan.",
        "Talon Mobile, a separate product",
        "Running the day",
      ],
      [
        "Closing out a flight",
        "Ramp in with Hobbs, tach and fuel, and the invoice drafts from the rates on the tail.",
        "Hobbs and tach billing, with per-activity costs from contract or student rates",
        "Money",
      ],
      [
        "Several people on one flight",
        "Built in. Split per head, by logged time, or in set shares. One invoice each.",
        "Not published",
        "Money",
      ],
      [
        "Maintenance",
        "Inspections, squawks and grounding in the same system as the schedule.",
        "Talon RMS, a separate product that integrates with ETA",
        "Maintenance",
      ],
      [
        "Airworthiness directives",
        "Every AD in the library naming the airframe, engine or propeller, from a library updated daily, listed for a person to decide.",
        "Not published in ETA",
        "Maintenance",
      ],
      [
        "Reports",
        "21 reports you can filter, group, save and email daily, weekly or monthly.",
        "300+ built-in reports, with automated delivery",
        "Reports and integrations",
      ],
      [
        "Integrations",
        "Stripe, Google Calendar and QuickBooks Online, plus a public REST API and an MCP server for AI agents, on every plan.",
        "Not published",
        "Reports and integrations",
      ],
    ],
    disclaimer: disclaimerFor("Talon Systems"),
    proofsTitle: "What you get without an implementation project",
    proofs: [PROOF_REALTIME, PROOF_SIMS_FREE, PROOF_SPLIT],
    notFitTitle: "When we may not be the right fit",
    notFit: [
      "You are a university program with a procurement process and need a vendor who will answer an RFP",
      "You need hundreds of built-in reports, or a formal safety management system alongside your training records",
      "You run hundreds of aircraft across multiple campuses and need a configured deployment",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Airplane Manager                                                  */
  /* Positioning from airplanemanager.com as summarised in its own     */
  /* public listings, checked 2026-08-18: web-based flight scheduling  */
  /* "crafted exclusively for corporate jets" since 2009, connecting   */
  /* pilots, passengers, owners and executive assistants, sold on      */
  /* month-to-month plans priced by aircraft count.                    */
  /*                                                                   */
  /* NOTE: airplanemanager.com returned HTTP 403 to our fetch, so this */
  /* entry is built only from claims the company publishes about       */
  /* itself elsewhere. Everything uncertain says "not published".      */
  /* Re-verify before making any new claim here.                       */
  /* ---------------------------------------------------------------- */
  "airplane-manager": {
    slug: "airplane-manager",
    name: "Airplane Manager",
    navLabel: "vs Airplane Manager",
    seoTitle: "Airplane Manager Alternative for Flight Schools",
    seoDescription: `Airplane Manager is built for corporate flight departments. AerScheduler is built for flight schools, clubs and rental operations, at $${PRICE_PER_AIRCRAFT}/mo per aircraft with students, instructors and renters included.`,
    ogDescription:
      "Corporate jet scheduling versus software for a flight school or club.",
    heroHeadline: "Flight school software, not corporate jet scheduling",
    heroSubhead: `Airplane Manager is built for corporate flight departments: trips, passengers and owners. AerScheduler is built for the flight school day, with students and renters booking themselves, instructors with their own rates and an invoice at the end of every flight, at $${PRICE_PER_AIRCRAFT} per aircraft a month.`,
    intro: "Airplane Manager is built for corporate flight departments and says so plainly. A flight school day looks nothing like that: students and renters booking themselves, instructors with availability and their own rates, aircraft billed by the hour, and an invoice at the end of every flight. AerScheduler is built for that day, and we help you move across and get set up rather than handing you a login and wishing you luck.",
    angles: {
      scheduling: {
        note: "Airplane Manager schedules trips for pilots, passengers and owners. Here students and renters book their own aircraft and instructor under rules you set.",
      },
      billing: {
        note: "Airplane Manager does not publish billing the person who flew by the hour. Here every flight ends in an invoice, drafted from the meters.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
      },
    },
    reasons: [
      "Your schedule is driven by students and renters, not by trip requests",
      "Instructors need availability, pairing and their own rates",
      "Aircraft are billed by Hobbs or tach, and every flight ends in an invoice",
      `$${PRICE_PER_AIRCRAFT} per aircraft with every student, instructor and renter included`,
    ],
    rows: [
      [
        "Who it is built for",
        "Flight schools, flying clubs and aircraft rental operations.",
        "Corporate flight departments and private jet operations",
        "Buying it",
      ],
      ["Pricing", PRICE_ROW_OURS, "Monthly plans by aircraft count", "Buying it"],
      [
        "The people on the system",
        "Students, instructors, renters, dispatchers, technicians and office staff, each with their own permissions.",
        "Pilots, passengers, owners and schedulers",
        "Running the day",
      ],
      [
        "Self-booking",
        "Approved students and renters book their own aircraft and instructor within rules you set.",
        "Not published",
        "Running the day",
      ],
      [
        "Instructors",
        "Weekly availability, student pairing, and dual and ground rates that flow into the invoice.",
        "Not published",
        "Running the day",
      ],
      [
        "Mobile apps",
        "Native iOS and Android apps for the whole team. Book, dispatch and close out from the ramp.",
        "Mobile access",
        "Running the day",
      ],
      [
        "Closing out a flight",
        "Ramp in with Hobbs, tach and fuel, and the invoice drafts from the rates on the tail.",
        "Not published",
        "Money",
      ],
      [
        "Billing the renter",
        "Stripe cards and ACH, account balances, and dues for club members.",
        "Not published",
        "Money",
      ],
      [
        "Inspections",
        "Tach, Hobbs and calendar-month countdowns. An overdue inspection grounds the aircraft.",
        "Not published",
        "Maintenance",
      ],
      [
        "Work orders",
        "On your own fleet and on customers' aircraft, with the owner approving each finding online and paying the invoice.",
        "Not published",
        "Maintenance",
      ],
    ],
    disclaimer: `Airplane Manager is a trademark of its owner and is built for a different kind of operation, which is the point of this page rather than a criticism. Rows describe what each product publishes; "not published" means we could not confirm it, not that it is absent.`,
    proofsTitle: "What a training operation needs that a jet schedule does not",
    proofs: [PROOF_CLOSE_OUT, PROOF_SPLIT, PROOF_SIMS_FREE],
    notFitTitle: "When we may not be the right fit",
    notFit: [
      "You run a corporate flight department and need passenger manifests, catering and trip requests. Airplane Manager is built for that and we are not",
      "You need crew duty-time tracking for Part 135 charter",
      "Your aircraft are not billed by the hour to the person flying them",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* BookOurPlane                                                      */
  /* Facts from bookourplane.com/features and /about, checked          */
  /* 2026-08-18, rechecked 2026-10-16: "100% Free"; unlimited users,   */
  /* aircraft and bookings; six member roles; instructor availability; */
  /* aircraft messages that can ground an aircraft; club messages; a   */
  /* file archive; scheduled maintenance; a member directory;          */
  /* iCalendar; METAR/TAF. "You do not need to download an app" (an    */
  /* HTML5 website). It lists payments, statistics and logbooks as     */
  /* possible future paid options, so invoicing and payments are not   */
  /* included today.                                                   */
  /* ---------------------------------------------------------------- */
  bookourplane: {
    slug: "bookourplane",
    name: "BookOurPlane",
    navLabel: "vs BookOurPlane",
    seoTitle: "BookOurPlane Alternative for Flying Clubs That Bill",
    seoDescription: `BookOurPlane is a free aircraft booking calendar for flying clubs. AerScheduler adds the money and the maintenance: invoicing, dues, inspection due dates, AD tracking and native iOS and Android apps, at $${PRICE_PER_AIRCRAFT}/mo per aircraft.`,
    ogDescription:
      "A free booking calendar versus running the club's money and maintenance too.",
    heroHeadline: "When your club outgrows a free booking calendar",
    heroSubhead: `BookOurPlane is a free calendar, and its own site says payments are not included. AerScheduler bills each flight from the Hobbs, collects monthly dues, tracks inspections and ADs, and comes as an app on the App Store and Google Play, at $${PRICE_PER_AIRCRAFT} per aircraft a month.`,
    heroVisual: "app",
    phoneTitle: "What BookOurPlane includes",
    phoneTag: "Free",
    phoneLines: [
      ["Price", "Free, for any number of members and aircraft"],
      ["On a phone", "The website; there is no app to download"],
      ["Billing flights", "Not included; payments are a possible future option"],
      ["Member dues", "Not included"],
    ],
    intro: `BookOurPlane has given flying clubs a free calendar since 2004, and if a calendar is genuinely all your club needs then keep it. Clubs move when the money starts costing somebody their evenings: billing the flight from Hobbs, chasing monthly dues, and knowing an aircraft is not overdue an inspection before a member takes it. We help move your roster and set the club up, and the first ${TRIAL_DAYS} days cost nothing.`,
    angles: {
      scheduling: {
        note: "Both have member roles and instructor availability. Here members book from a native app and get a push notification when the schedule changes.",
      },
      billing: {
        title: "Billing\nand dues",
        body: "Hobbs and tach go in at ramp-in and the invoice is built from your rates. Monthly dues bill themselves, and members pay by card, ACH or their account balance.",
        note: "BookOurPlane's site lists payments as a possible future option. Here the flight is billed the moment it is closed out.",
      },
      maintenance: {
        title: "Maintenance\nand AD tracking",
        body: "Every inspection counts down by tach, Hobbs or calendar month, and an overdue annual grounds the aircraft until it is signed off. Every AD in the library that names the airframe, engine or propeller is listed for a person to decide, from a library updated daily.",
        note: "In BookOurPlane an admin schedules maintenance and can ground an aircraft with a message. Here inspections count down and ground the aircraft on their own.",
      },
      reporting: {
        note: "BookOurPlane lists statistics as a possible future option. Here 21 reports come with every plan.",
      },
    },
    reasons: [
      "Your treasurer is chasing dues and flight time in a spreadsheet",
      "You want the flight billed from Hobbs the moment it is closed out, not typed up later",
      "Somebody needs to know the annual is due in eleven hours, before the aircraft is booked",
      "Members would rather open an app than a mobile website",
    ],
    rows: [
      ["Price", PRICE_ROW_OURS, "Free", "Buying it"],
      [
        "Booking",
        "Only the times when the aircraft, instructor and student are all free are offered, checked for currency and checkouts, and live on every screen.",
        "Aircraft booking with member roles and instructor availability",
        "Running the day",
      ],
      [
        "Mobile apps",
        "Native iOS and Android apps for the whole club.",
        "Mobile-friendly website; no app to download",
        "Running the day",
      ],
      [
        "Invoicing the flight",
        "Ramp in with Hobbs, tach and fuel, and the invoice drafts itself from the rates on the tail.",
        "Not included. Their site lists payments as a possible future option",
        "Money",
      ],
      [
        "Member dues",
        "Membership tiers, joining fees and recurring dues, billed automatically with prorated first periods.",
        "Not included",
        "Money",
      ],
      [
        "Taking payment",
        "Stripe cards and ACH, and account balances.",
        "Not included",
        "Money",
      ],
      [
        "Several people on one flight",
        "Split per head, by logged time, or in set shares. One invoice each.",
        "Not published",
        "Money",
      ],
      [
        "Inspections",
        "Tach, Hobbs and calendar-month countdowns. An overdue inspection grounds the aircraft.",
        "Maintenance scheduling, and a grounding message",
        "Maintenance",
      ],
      [
        "Airworthiness directives",
        "Every AD in the library naming the airframe, engine or propeller, from a library updated daily, listed for a person to decide.",
        "Not published",
        "Maintenance",
      ],
      [
        "Integrations",
        "Stripe, Google Calendar and QuickBooks Online, plus a public REST API and an MCP server for AI agents, on every plan.",
        "iCalendar feed",
        "Connecting",
      ],
    ],
    disclaimer: `BookOurPlane is a trademark of its owner and has served flying clubs for over twenty years at no charge. Rows describe what each product publishes, including what BookOurPlane itself states is not included; "not published" means we could not confirm it, not that it is absent.`,
    proofsTitle: "What you get for the twenty dollars",
    proofs: [PROOF_CLOSE_OUT, PROOF_SPLIT, PROOF_MULTI_DAY],
    notFitTitle: "When you should stay on BookOurPlane",
    notFit: [
      "Your club shares one or two aircraft, settles up informally, and a calendar is genuinely all you need. Free is hard to argue with",
      "Nobody is billing by the hour, so there is no invoice to draft",
      "Your maintenance is tracked on paper by one member who knows every aircraft, and that works",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Coflyt                                                            */
  /* Facts from coflyt.com, checked 2026-12-13:                        */
  /* - Coflyt Standard: $24/mo ($170/yr), 1 aircraft + 1 user;         */
  /*   digital logbooks, AD tracking, inspections, squawks, ForeFlight */
  /*   import; does not include scheduling or billing.                 */
  /* - Coflyt Plus: $43/mo ($430/yr), 1 aircraft + unlimited users;    */
  /*   adds scheduling/reservations and flight billing/payments.       */
  /* - Coflyt Business: $120/mo ($1,200/yr) for complex/turbine        */
  /*   aircraft over 6,000 lbs. Add-on aircraft $10/mo ($100/yr).      */
  /* - 30-day free trial.                                              */
  /* ---------------------------------------------------------------- */
  coflyt: {
    slug: "coflyt",
    name: "Coflyt",
    navLabel: "vs Coflyt",
    seoTitle: "Coflyt Alternative for Aircraft Owners, Partnerships & Clubs",
    seoDescription: `Compare AerScheduler and Coflyt for managing and renting out your aircraft. Scheduling, wet or dry Hobbs billing, Stripe payments, inspections, AD tracking and native iOS and Android apps for $${PRICE_PER_AIRCRAFT}/mo per aircraft, with unlimited users and a ${TRIAL_DAYS}-day free trial.`,
    ogDescription:
      `Scheduling, Hobbs billing, maintenance and AD tracking for one airplane or a club, at $${PRICE_PER_AIRCRAFT}/mo per aircraft.`,
    heroHeadline: "Full scheduling and billing for one airplane at $20 a month",
    heroSubhead: `Coflyt Standard starts at $24/mo for one user without scheduling or billing, and Coflyt Plus is $43/mo to add reservations and payments for your first aircraft. AerScheduler is $${PRICE_PER_AIRCRAFT}/mo per aircraft with unlimited users, scheduling, wet or dry Hobbs billing, maintenance grounding, AD tracking, QuickBooks Online sync, and a ${TRIAL_DAYS}-day free trial.`,
    heroVisual: "app",
    phoneTitle: "What Coflyt publishes",
    phoneTag: "$43/mo Plus",
    phoneLines: [
      ["Coflyt Standard", "$24/mo (1 user, no scheduling or billing)"],
      ["Coflyt Plus", "$43/mo (1 aircraft, unlimited users, scheduling + billing)"],
      ["Additional aircraft", "+$10/mo per extra tail on Plus"],
      ["Free trial", "30 days"],
    ],
    intro: `Coflyt is popular with private aircraft owners and partnerships who want clean maintenance tracking and a ForeFlight import. Where owners and small clubs look for an alternative is when they start renting out their aircraft or billing co-owners: scheduling and payments require Coflyt Plus at $43/mo for the first airplane, and growing into a rental line or flight school calls for renter checkout rules, overnight minimums, split billing and QuickBooks Online sync. AerScheduler starts at $${PRICE_PER_AIRCRAFT}/mo for one aircraft with every module included and ${TRIAL_DAYS} days free.`,
    angles: {
      scheduling: {
        title: "Self-booking with\ncheckout rules",
        body: "Approve each renter or co-owner per tail, require current medicals and flight reviews before a booking saves, and block grounded aircraft automatically.",
        note: "Coflyt includes reservations starting on Coflyt Plus ($43/mo). AerScheduler includes full scheduling, checkout enforcement and multi-day rules from $20/mo.",
      },
      billing: {
        title: "Wet or dry billing,\nstraight off Hobbs",
        body: "Ramp out and ramp in with Hobbs, tach and fuel. Invoices draft from your wet or dry rate, collect via Stripe card, ACH or prepaid account balance, and sync to QuickBooks Online.",
        note: "Coflyt Plus bills flights into a partnership account. AerScheduler adds prepaid blocks with bonuses, split billing across pilots, overnight minimums and QuickBooks Online sync.",
      },
      maintenance: {
        title: "Inspections, squawks\nand FAA ADs",
        body: "Every inspection counts down by tach, Hobbs or calendar month, overdue items ground the aircraft on the board, and FAA ADs update daily for your airframe, engine and propeller.",
        note: "Both platforms let your A&P review squawks and track FAA ADs; AerScheduler also connects directly to maintenance shop work orders.",
      },
    },
    reasons: [
      "You own one airplane and want online renter booking plus Hobbs billing for $20/mo instead of $43/mo",
      "You want per-aircraft renter checkouts and currency checks enforced before a booking saves",
      "You need overnight rental minimums, split billing for shared flights, or QuickBooks Online sync",
      "You want a 90-day free trial and native iOS, Android and web apps with an MCP server for AI assistants",
    ],
    rows: [
      [
        "1 aircraft with scheduling & billing",
        `$${PRICE_PER_AIRCRAFT}/mo flat, unlimited users, ${TRIAL_DAYS}-day free trial`,
        "$43/mo ($430/yr) on Coflyt Plus, unlimited users, 30-day free trial",
        "Buying it",
      ],
      [
        "3 aircraft with scheduling & billing",
        `$${PRICE_PER_AIRCRAFT * 3}/mo flat`,
        "$63/mo ($43 + $10 + $10 on Coflyt Plus)",
        "Buying it",
      ],
      [
        "Private owner onboarding",
        "Dedicated 'I own an airplane' setup path (hides flight-school clutter); works for 1 tail or a fleet",
        "Built for individual owners, partnerships, clubs and small schools",
        "Buying it",
      ],
      [
        "Renter checkouts & currency gates",
        "Approve pilots per aircraft and enforce medicals, flight reviews and custom currency before booking",
        "Document storage for pilot medicals; booking approval rules not published",
        "Running the day",
      ],
      [
        "Hobbs / tach billing & payments",
        "Wet or dry rates, Stripe cards & ACH, prepaid accounts, split billing, overnight minimums, auto-refill",
        "Flight charges from Hobbs/tach, fuel and oil, card payments on Coflyt Plus",
        "Money",
      ],
      [
        "QuickBooks Online sync",
        "Included on every plan (paid invoices sync as Sales Receipts)",
        "Not published",
        "Money",
      ],
      [
        "Maintenance, squawks & FAA ADs",
        "Tach/Hobbs/calendar countdowns, auto-grounding, daily FAA AD library, mechanic access & shop work orders",
        "VFR/IFR inspections, custom intervals, sub-system squawks, FAA AD import and A&P access",
        "Maintenance",
      ],
      [
        "ForeFlight flight import",
        "56-column ForeFlight Logbook CSV import and export in the built-in Flight Log",
        "Automatic ForeFlight flight import on Standard and above",
        "Connecting",
      ],
      [
        "REST API & AI agent MCP",
        "Public REST API and hosted OAuth 2.1 MCP server for ChatGPT, Claude and Gemini included on every plan",
        "Not published",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("Coflyt"),
    proofsTitle: "Built to work for one airplane or twenty",
    proofs: [PROOF_CLOSE_OUT, PROOF_SPLIT, PROOF_MULTI_DAY],
    notFitTitle: "When you should stay on Coflyt",
    notFit: [
      "You fly solo in one personal airplane with no renters or co-owners and want automatic ForeFlight flight sync into digital maintenance logs",
      "You operate a turbine or complex aircraft over 6,000 lbs and need cycle/landing life-limit tracking and passenger manifests from Coflyt Business",
      "You have a larger partnership fleet (6+ tails) where Coflyt Plus's $10/mo add-on tail pricing works out cheaper and you do not need QuickBooks sync or school workflows",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Aviatize                                                          */
  /* Facts from aviatize.com, checked 2026-12-13:                      */
  /* - Core plan: starts at $29/aircraft/mo (billed annually),         */
  /*   unlimited users.                                                */
  /* - Plus plan: ~$59/aircraft/mo; Premium: ~$89/aircraft/mo;         */
  /*   Enterprise custom.                                              */
  /* - Features: scheduling board, line-item invoicing, Stripe/Clover, */
  /*   QuickBooks/Exact/Sage sync, training syllabi, maintenance,      */
  /*   compliance documents, analytics.                                */
  /* ---------------------------------------------------------------- */
  aviatize: {
    slug: "aviatize",
    name: "Aviatize",
    navLabel: "vs Aviatize",
    seoTitle: "Aviatize Alternative at $20/Aircraft With No Feature Tiers",
    seoDescription: `Compare AerScheduler and Aviatize: flat $${PRICE_PER_AIRCRAFT}/aircraft/mo with every module included, no annual lock-in, unlimited users, native iOS and Android apps, QuickBooks Online sync, and a ${TRIAL_DAYS}-day free trial.`,
    ogDescription:
      `Flat $${PRICE_PER_AIRCRAFT}/aircraft/mo with every module included versus Aviatize's tiered $29 to $89/aircraft plans.`,
    heroHeadline: "Every module at $20 per aircraft, without tier jumps",
    heroSubhead: `Aviatize prices per aircraft with unlimited users starting at $29/aircraft/mo billed annually on Core and rising through Plus and Premium tiers. AerScheduler is $${PRICE_PER_AIRCRAFT}/aircraft/mo month to month with every module included, simulators and classrooms free, native iOS and Android apps, and a ${TRIAL_DAYS}-day free trial.`,
    heroVisual: "price",
    phoneTitle: "What Aviatize publishes",
    phoneTag: "From $29/mo",
    phoneLines: [
      ["Core plan", "From $29/aircraft/mo (billed annually), unlimited users"],
      ["Higher tiers", "Plus (~$59/aircraft/mo) and Premium (~$89/aircraft/mo)"],
      ["Accounting sync", "QuickBooks Online, Exact Online, Sage Intacct"],
      ["Payments", "Stripe, Stripe Terminal and Clover"],
    ],
    intro: `Aviatize and AerScheduler agree on the most important pricing idea in aviation software: charge per aircraft, never per student or renter. The difference is what happens as you turn on more of the platform. Aviatize steps up across Core, Plus and Premium tiers, whereas AerScheduler puts scheduling, wet and dry Hobbs billing, maintenance tracking, FAA ADs, work orders, training records, QuickBooks Online sync, native mobile apps and the MCP server in one flat $${PRICE_PER_AIRCRAFT}/aircraft/mo plan with ${TRIAL_DAYS} days free and no annual contract required.`,
    angles: {
      scheduling: {
        note: "Both check aircraft airworthiness and pilot currency before a booking saves; AerScheduler syncs changes live to web, iOS and Android apps.",
      },
      billing: {
        note: "AerScheduler includes Hobbs/tach close-out, split billing, prepaid accounts, Stripe cards/ACH and QuickBooks Online sync at $20/aircraft/mo without stepping up a tier.",
      },
      maintenance: {
        note: "AerScheduler pairs tach, Hobbs and calendar inspection countdowns with a daily-updated FAA AD library and full customer work orders in the same flat price.",
      },
    },
    reasons: [
      "You want $20/aircraft/mo month to month instead of paying $29 to $89/aircraft/mo across feature tiers",
      "You want to try the full product on your own for 90 days with no credit card and no annual commitment",
      "You run one personal rental aircraft, a flying club, or a growing Part 61/141 school and want one simple plan",
      "You want a public REST API and hosted MCP server so ChatGPT, Claude or Gemini can read and act on your schedule",
    ],
    rows: [
      [
        "Price",
        PRICE_ROW_OURS,
        "Core from $29/aircraft/mo (billed annually), Plus ~$59/mo, Premium ~$89/mo. Unlimited users.",
        "Buying it",
      ],
      [
        "Free trial & contract",
        `${TRIAL_DAYS}-day self-serve free trial, no credit card, month to month`,
        "Annual billing for published starting price; trial terms not published",
        "Buying it",
      ],
      [
        "Simulators & classrooms",
        "Free on every plan, bookable like any aircraft",
        "Supported on scheduling board; pricing per sim not published",
        "Buying it",
      ],
      [
        "Scheduling & dispatch",
        "Real-time visual board, self-booking, checkout & currency checks, automatic maintenance grounding",
        "Drag-and-drop board, conflict rules, self-booking and maintenance-aware validation",
        "Running the day",
      ],
      [
        "Native mobile apps",
        "Native iOS and Android apps included on every plan",
        "Mobile-friendly interface",
        "Running the day",
      ],
      [
        "Billing & accounting sync",
        "Hobbs/tach invoicing, split billing, prepaid blocks, Stripe cards/ACH, QuickBooks Online sync",
        "Line-item invoicing, Stripe/Clover/Terminal, QuickBooks Online, Exact Online and Sage Intacct",
        "Money",
      ],
      [
        "Maintenance & AD tracking",
        "Inspection countdowns, auto-grounding, daily FAA AD library, squawks and shop work orders",
        "Hours, component life limits, ADs, recurring inspections and squawks",
        "Maintenance",
      ],
      [
        "REST API & AI agent MCP",
        "Public REST API and OAuth 2.1 MCP server for ChatGPT, Claude and Gemini included on every plan",
        "Not published",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("Aviatize"),
    proofsTitle: "Included in the flat $20 rate",
    proofs: [PROOF_CLOSE_OUT, PROOF_SIMS_FREE, PROOF_REALTIME],
    notFitTitle: "When you should stay on Aviatize",
    notFit: [
      "You need native Exact Online or Sage Intacct accounting sync (AerScheduler integrates with QuickBooks Online today)",
      "You run European EASA ATO ab-initio contracts or VA benefit deferred-revenue accounting that you have already configured in Aviatize",
      "You rely on Clover in-person POS hardware at your front desk",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* AircraftMX                                                        */
  /* Facts from aircraftmxapp.com, checked 2026-12-13:                 */
  /* - $149/year per aircraft, 30-day free trial, sharing with         */
  /*   co-owners/mechanics included.                                   */
  /* - Features: maintenance/inspections, ADs/SBs, squawks, AI         */
  /*   logbook transcription, ChatMX history Q&A, expense logging      */
  /*   with receipt capture and CSV export, shared calendar.           */
  /* - Not built for commercial renter billing, Stripe collection,     */
  /*   checkout/currency gating, or QuickBooks Online sync.            */
  /* ---------------------------------------------------------------- */
  aircraftmx: {
    slug: "aircraftmx",
    name: "AircraftMX",
    navLabel: "vs AircraftMX",
    seoTitle: "AircraftMX Alternative With Scheduling, Billing & Expenses",
    seoDescription: `Compare AerScheduler and AircraftMX for managing a personal aircraft, partnership, club or rental fleet: scheduling, expenses and cost per hour, wet or dry Hobbs billing, inspections, FAA ADs, AC 120-78B maintenance records, and an MCP server at $${PRICE_PER_AIRCRAFT}/mo per aircraft.`,
    ogDescription:
      "Maintenance tracking and expenses plus full renter scheduling, Hobbs invoicing, Stripe payments and QuickBooks Online sync.",
    heroHeadline: "Maintenance and expenses, plus renter billing and full operations",
    heroSubhead: `AircraftMX focuses on private-owner maintenance tracking, paper logbook transcription and expense logging at $149/year per tail. AerScheduler covers aircraft expenses, papers, inspections, squawks and FAA ADs, and adds online renter checkouts, wet or dry Hobbs invoicing, Stripe payments, QuickBooks Online sync and a hosted MCP server for $${PRICE_PER_AIRCRAFT}/mo per aircraft with ${TRIAL_DAYS} days free.`,
    heroVisual: "app",
    phoneTitle: "What AircraftMX publishes",
    phoneTag: "$149/yr",
    phoneLines: [
      ["Price", "$149/year per aircraft (~$12.42/mo), sharing included"],
      ["Free trial", "30 days, no credit card"],
      ["Strengths", "AI logbook transcription, ChatMX Q&A, expenses, ADs"],
      ["Renter billing & Stripe", "Not published"],
    ],
    intro: `AircraftMX is a sharp tool for an owner digitizing decades of paper logbooks and tracking personal maintenance expenses. Where partnerships, clubs and owners who rent out their airplane switch to AerScheduler is when flights need to turn into collected money and enforced rules: who is checked out on the tail, whether their medical is current, what they owe off the Hobbs meter, and whether the aircraft is grounded before they ever book it. You still track fuel, hangar, insurance and repair expenses alongside your true cost per flight hour, with ${TRIAL_DAYS} days free to try it.`,
    angles: {
      scheduling: {
        title: "Scheduling that enforces\ncheckouts and currency",
        body: "Approve co-owners or renters per aircraft, verify medicals and flight reviews before a booking saves, and block grounded tails automatically on web, iOS and Android.",
        note: "AircraftMX offers a shared partnership calendar. AerScheduler adds per-tail renter checkouts, currency gates, multi-day rules and real-time dispatch.",
      },
      billing: {
        title: "Operating expenses\nand flight billing in one place",
        body: "Log fuel, hangar, insurance, annuals and repairs to see true cost per flight hour, and bill approved renters or partners straight off Hobbs or tach via Stripe and QuickBooks Online.",
        note: "AircraftMX tracks owner expenses and exports CSV. AerScheduler tracks expenses AND collects flight invoices, prepaid balances and recurring dues automatically.",
      },
      maintenance: {
        title: "AC 120-78B records,\nADs and shop work orders",
        body: "Track inspections by tach, Hobbs or calendar month, monitor daily-updated FAA ADs, keep append-only compliance records with SHA-256 digests and one-click export, and collaborate with mechanics.",
        note: "Both track inspections, squawks and ADs. AerScheduler adds SHA-256 tamper-evident compliance exports and full maintenance shop work orders.",
      },
    },
    reasons: [
      "You want to rent out your airplane or collect hourly charges from partners via Stripe, not just log expenses",
      "You want per-aircraft renter checkouts, currency enforcement and automatic maintenance grounding",
      "You want QuickBooks Online sync, split billing, and true per-aircraft profitability (revenue minus expenses)",
      "You want a hosted MCP server so ChatGPT, Claude or Gemini can read and act on your entire aircraft account",
    ],
    rows: [
      [
        "Price",
        PRICE_ROW_OURS,
        "$149/year per aircraft, sharing included, 30-day free trial",
        "Buying it",
      ],
      [
        "Aircraft expenses & cost per hour",
        "Log fuel, hangar, insurance, maintenance, annuals and receipts; live cost/hour and per-tail profitability",
        "Receipt capture, auto-categorization, tax-deductible flags and CSV export",
        "Money",
      ],
      [
        "Renter billing & Stripe payments",
        "Wet or dry Hobbs/tach invoicing, Stripe cards & ACH, prepaid accounts, split billing, overnight minimums",
        "Not published",
        "Money",
      ],
      [
        "QuickBooks Online sync",
        "Included on every plan",
        "Not published",
        "Money",
      ],
      [
        "Scheduling & checkout rules",
        "Self-booking on web/iOS/Android with renter checkouts, currency checks and auto-grounding",
        "Shared visual reservation calendar with maintenance blocks",
        "Running the day",
      ],
      [
        "Aircraft papers & vault",
        "Airworthiness cert, registration, POH, W&B, insurance, Form 337, logbook scans with expiry tracking",
        "Digital logbook archive and document storage",
        "Maintenance",
      ],
      [
        "Inspections, ADs & compliance export",
        "Tach/Hobbs/calendar countdowns, daily FAA AD library, SHA-256 compliance log & CSV/binder export",
        "Timed inspections, ADs/SBs, AI paper logbook transcription and ChatMX assistant",
        "Maintenance",
      ],
      [
        "AI integration",
        "Hosted OAuth 2.1 MCP server for ChatGPT, Claude, Gemini and Cursor on every plan",
        "Built-in ChatMX maintenance history Q&A",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("AircraftMX"),
    proofsTitle: "One system from personal plane to rental fleet",
    proofs: [PROOF_CLOSE_OUT, PROOF_SPLIT, PROOF_MULTI_DAY],
    notFitTitle: "When you should stay on AircraftMX",
    notFit: [
      "You own one airplane for personal flying only, never bill renters or partners by the hour, and want AI OCR transcription of decades of paper logbooks at $149/year",
      "You primarily want built-in oil-consumption trend charts and paper-logbook search rather than a booking and billing platform",
    ],
  },

  /* ---------------------------------------------------------------- */
  /* Wingbase                                                          */
  /* Facts from wingbase.io, checked 2026-12-13:                       */
  /* - Solo: $24/mo ($240/yr).                                         */
  /* - Partnership: $48/mo ($480/yr) per subscribing co-owner          */
  /*   (2-6 co-owners).                                                */
  /* - Fleet: $96/mo per tail ($960/yr).                               */
  /* - 7-day free trial.                                               */
  /* - Features: AI photo Hobbs/tach flight logging, maintenance       */
  /*   countdowns, ADs, trip expenses, shared calendar, weather, docs. */
  /* ---------------------------------------------------------------- */
  wingbase: {
    slug: "wingbase",
    name: "Wingbase",
    navLabel: "vs Wingbase",
    seoTitle: "Wingbase Alternative for Aircraft Owners & Partnerships ($20/mo Flat)",
    seoDescription: `Compare AerScheduler and Wingbase for managing a personal aircraft or partnership. Flat $${PRICE_PER_AIRCRAFT}/mo per aircraft with unlimited co-owners and renters (not per-owner seat fees), ${TRIAL_DAYS}-day free trial, expenses, Hobbs billing, inspections and FAA ADs.`,
    ogDescription:
      `Flat $${PRICE_PER_AIRCRAFT}/mo per aircraft with unlimited co-owners versus Wingbase's $24 Solo and $48/mo per co-owner partnership pricing.`,
    heroHeadline: "$20 per aircraft with unlimited co-owners, not $48 per partner",
    heroSubhead: `Wingbase charges $24/mo for a solo owner and $48/mo per subscribing co-owner on Partnership (or $96/mo per tail on Fleet) after a 7-day trial. AerScheduler is $${PRICE_PER_AIRCRAFT}/mo per aircraft flat with unlimited co-owners, renters, instructors and mechanics, full expense tracking, Hobbs invoicing, maintenance and FAA ADs, and a ${TRIAL_DAYS}-day free trial.`,
    heroVisual: "price",
    phoneTitle: "What Wingbase publishes",
    phoneTag: "$48/partner",
    phoneLines: [
      ["Solo plan", "$24/mo ($240/yr) for 1 owner"],
      ["Partnership plan", "$48/mo ($480/yr) per subscribing co-owner"],
      ["Fleet plan", "$96/mo ($960/yr) per tail"],
      ["Free trial", "7 days"],
    ],
    intro: `Wingbase is a sleek modern app for private aircraft owners and syndicates. The catch is the math once you share your airplane: at $48/month per subscribing co-owner, a three-partner Cessna runs $144/month, and a fleet jumps to $96/month per tail. AerScheduler keeps the price at $${PRICE_PER_AIRCRAFT}/month per aircraft with unlimited co-owners, renters and mechanics included, adds full wet/dry Hobbs billing, Stripe payments, QuickBooks Online sync, expenses and cost-per-hour tracking, and gives you ${TRIAL_DAYS} days free to test it with your partners.`,
    angles: {
      scheduling: {
        title: "Unlimited co-owners\non one live schedule",
        body: "Invite every partner, spouse, instructor or approved renter at no per-seat cost. Bookings enforce checkouts, currency, and automatic grounding when maintenance is due.",
        note: "Wingbase Partnership charges $48/mo per subscribing co-owner. AerScheduler includes unlimited co-owners and renters in the $20/mo aircraft price.",
      },
      billing: {
        title: "Track expenses and collect\nflight hours automatically",
        body: "Log fuel, hangar, insurance and annuals to see true cost per flight hour and equal partner shares, and draft Hobbs or tach invoices collected via Stripe and synced to QuickBooks Online.",
        note: "Wingbase tracks shared trip expenses for reconciliation. AerScheduler tracks operating expenses AND collects flight invoices, prepaid balances and recurring club dues automatically.",
      },
      maintenance: {
        title: "Inspections, papers\nand daily FAA ADs",
        body: "Track annuals, 100-hours, pitot-static, transponder and ELT by tach, Hobbs or calendar month, store registration, POH, W&B and insurance with expiry tracking, and export SHA-256 signed compliance logs.",
        note: "Both cover inspections, ADs and aircraft documents; AerScheduler adds tamper-evident AC 120-78B compliance exports and maintenance shop work orders.",
      },
    },
    reasons: [
      "You share an airplane with 2 to 6 partners and want $20/mo total instead of $48/mo per subscribing co-owner",
      "You want a 90-day free trial instead of 7 days to test scheduling, expenses and billing with your group",
      "You want automated Stripe collection for hourly flight time, monthly fixed shares, or approved renters",
      "You want QuickBooks Online sync, native iOS and Android apps, and a hosted MCP server for AI assistants",
    ],
    rows: [
      [
        "1 solo aircraft",
        `$${PRICE_PER_AIRCRAFT}/mo flat, ${TRIAL_DAYS}-day free trial`,
        "$24/mo ($240/yr), 7-day free trial",
        "Buying it",
      ],
      [
        "1 aircraft with 4 co-owners",
        `$${PRICE_PER_AIRCRAFT}/mo total (unlimited co-owners included)`,
        "$48/mo per subscribing co-owner ($192/mo if all 4 subscribe)",
        "Buying it",
      ],
      [
        "Fleet / multi-aircraft",
        `$${PRICE_PER_AIRCRAFT}/mo per tail`,
        "$96/mo per tail on Fleet",
        "Buying it",
      ],
      [
        "Expenses & shared ownership costs",
        "Log fuel, hangar, insurance, repairs and receipts; live cost/hour, partner share preview and per-tail P&L",
        "Trip expenses (fuel, oil, ramp fees) and shared cost tracking for co-owners",
        "Money",
      ],
      [
        "Automated billing & Stripe payments",
        "Wet or dry Hobbs/tach invoicing, Stripe cards & ACH, monthly dues, prepaid accounts, QuickBooks Online sync",
        "Not published",
        "Money",
      ],
      [
        "Scheduling & calendar sync",
        "Live visual board on web/iOS/Android, checkout & currency gates, Google Calendar sync",
        "Reservation calendar with Google Calendar and iCloud sync",
        "Running the day",
      ],
      [
        "Maintenance, ADs & aircraft papers",
        "Inspection countdowns, auto-grounding, daily FAA ADs, SHA-256 compliance export, papers with expiry tracking",
        "Annual/100-hr/ELT/transponder countdowns, ADs, insurance reminders and document storage",
        "Maintenance",
      ],
      [
        "Meter & flight logging",
        "Ramp-in Hobbs/tach capture, built-in personal Flight Log, 56-column ForeFlight CSV import/export, MCP logging",
        "Mobile camera AI photo reading of Hobbs/tach meters and ForeFlight import",
        "Connecting",
      ],
    ],
    disclaimer: disclaimerFor("Wingbase"),
    proofsTitle: "Built for one owner, a 4-way partnership, or a 20-plane fleet",
    proofs: [PROOF_CLOSE_OUT, PROOF_SPLIT, PROOF_MULTI_DAY],
    notFitTitle: "When you should stay on Wingbase",
    notFit: [
      "You fly solo and specifically love Wingbase's camera-based AI Hobbs/tach photo reader for drafting personal flights",
      "You want built-in iCloud calendar sync and NOAA PIREP briefings inside the same solo-owner app and do not need Stripe invoicing or renter management",
    ],
  },

  "foreflight-logbook": {
    slug: "foreflight-logbook",
    kind: "logbook",
    name: "ForeFlight Logbook",
    navLabel: "ForeFlight Logbook",
    seoTitle: "AerScheduler vs ForeFlight Logbook: Free Digital Pilot Logbook Alternative",
    seoDescription:
      "Compare AerScheduler Flight Log and ForeFlight Logbook: automatic flight school ramp-in sync, DPE pre-checkride audit, career route map, external CFI sign-off links, iOS/Android/web, and two-way 56-column ForeFlight CSV import and export.",
    ogDescription:
      "Compare AerScheduler vs ForeFlight Logbook across iOS, Android, and web. Two-way 56-column ForeFlight CSV import and export included.",
    heroHeadline: "A modern pilot logbook built for web, iOS, and Android",
    heroSubhead:
      "Keep ForeFlight as your EFB in the cockpit, or replace its logbook tab altogether. AerScheduler syncs school flights from Hobbs at ramp-in, runs an automated DPE pre-checkride audit, maps your routes, lets any independent CFI sign via link, and exports back to 56-column ForeFlight CSV anytime.",
    heroVisual: "app",
    phoneTitle: "ForeFlight Logbook platform",
    phoneTag: "Apple-only EFB",
    phoneLines: [
      ["Platforms", "iOS, iPadOS, and web (no Android app)"],
      ["Subscription", "Requires an active ForeFlight EFB plan"],
      ["School sync", "Manual entry or CSV import"],
      ["External CFI sign", "Remote signing requires ForeFlight"],
    ],
    intro:
      "Export your ForeFlight Logbook CSV, drop it into AerScheduler, and preview every flight before importing. Your Aircraft Table, decimal and HH:MM hours, approaches, and remarks map automatically, and you can export back to 56-column ForeFlight CSV whenever you want.",
    reasons: [
      "Free personal logbook on web, iOS, and Android, with no EFB subscription required to access your hours",
      "School flights sync straight from Hobbs and tach at ramp-in with zero double entry",
      "Automated DPE Pre-Checkride Audit catches hour math conflicts, unsigned dual, and sub-50 NM XC legs",
      "Any independent CFI can sign per 14 CFR §61.51(h) via a 15-second link with no account required",
    ],
    rows: [
      [
        "Pricing",
        "Free for individual pilots on web, iOS, and Android. Included for students, renters, and CFIs at AerScheduler schools.",
        "Bundled inside ForeFlight EFB subscriptions (Basic Plus, Pro Plus, Performance Plus).",
        "Price and access",
      ],
      [
        "Platforms",
        "Web browser, native iOS app, and native Android app.",
        "iOS, iPadOS, and ForeFlight Web. No native Android app.",
        "Price and access",
      ],
      [
        "Flight school sync",
        "Completed flights at AerScheduler schools automatically populate date, tail, Hobbs/tach, and instructor at ramp-in.",
        "Not connected to flight school dispatch boards; flights are entered manually or from GPS track logs.",
        "Logging flights",
      ],
      [
        "50 NM cross-country math",
        "Automatic great-circle nautical mile calculation as you type From and To airports, with one-click 50 NM XC credit.",
        "Calculates route distance inside the EFB.",
        "Logging flights",
      ],
      [
        "DPE Pre-Checkride Audit",
        "Automated scan flags hour math conflicts, Solo+Dual conflicts, unsigned dual, blank dual remarks, landings without takeoffs, and <50 NM XC legs.",
        "Experience reports and currency summaries; no automated DPE error-audit checklist published.",
        "Checkride readiness",
      ],
      [
        "IACRA Form 8710-1 & binder",
        "Live 8710-1 category/class matrix plus one-click printable checkride binder with signed AC 61-65K endorsements.",
        "Experience Report structured for FAA 8710-1.",
        "Checkride readiness",
      ],
      [
        "Digital CFI signatures",
        "In-school 14 CFR §61.51(h) PIN sign-off plus single-use 7-day web links so any CFI without an account can sign in 15 seconds.",
        "In-person signing on device or remote sign-off between ForeFlight accounts.",
        "CFI signatures",
      ],
      [
        "Career route map",
        "Interactive geodesic map of airports visited, regions, total NM, and longest leg on web and mobile.",
        "Track logs and flight map inside ForeFlight EFB.",
        "Insights & AI",
      ],
      [
        "AI assistant integration (MCP)",
        "Built-in OAuth 2.1 MCP server for ChatGPT, Claude, Gemini, and Cursor to log flights by voice or paper-logbook photo and check currency.",
        "Not published.",
        "Insights & AI",
      ],
      [
        "Data portability",
        "Two-way 56-column ForeFlight CSV import and export, plus LogTen Pro, Garmin Pilot, and MyFlightbook.",
        "ForeFlight CSV import and export, plus PDF export.",
        "Data portability",
      ],
    ],
    disclaimer: disclaimerFor("ForeFlight"),
    proofsTitle: "Built to work alongside your EFB, or replace its logbook",
    proofs: [
      {
        title: "Two-way 56-column ForeFlight compatibility",
        body: "Bring your entire ForeFlight history over with one CSV upload (Aircraft Table included), and export a full 56-column ForeFlight Logbook Import CSV anytime if you ever want a backup in both places.",
        href: "/docs/scheduling/personal-flight-log-and-foreflight-export",
        label: "Import and export guide",
      },
      {
        title: "Catch checkride errors before the DPE opens your book",
        body: "Run the automated DPE Pre-Checkride Audit to catch PIC exceeding Total, Solo+Dual conflicts, unsigned dual training, and cross-country flights under 50 NM straight-line distance.",
        href: "/features/logbook",
        label: "Explore Flight Log",
      },
      {
        title: "Log flights by voice or photo with ChatGPT and Claude",
        body: "Connect AerScheduler's hosted MCP server to log a flight right after engine shutdown or snap a photo of a paper logbook page and let your assistant fill in the columns.",
        href: "/mcp",
        label: "Connect MCP",
      },
    ],
    notFitTitle: "When you should stay on ForeFlight Logbook",
    notFit: [
      "You already pay for ForeFlight EFB on iPad and rely on automatic draft entries created straight from in-flight GPS track logs",
      "You want your charts, weather briefing, flight plan filing, and logbook inside one Apple-only app",
      "You never fly on Android and do not need flight school dispatch sync or external web sign-off links",
    ],
  },

  "logten-pro": {
    slug: "logten-pro",
    kind: "logbook",
    name: "LogTen Pro",
    navLabel: "LogTen Pro",
    seoTitle: "AerScheduler vs LogTen Pro: Modern Pilot Logbook Alternative",
    seoDescription:
      "Compare AerScheduler Flight Log and Coradine LogTen Pro: free personal logbook on web, iOS, and Android, direct LogTen Pro CSV/TSV import, DPE pre-checkride audit, career route map, and external CFI sign-off links.",
    ogDescription:
      "Compare AerScheduler vs LogTen Pro. Direct CSV and TSV import from LogTen Pro, live FAA currency, IACRA 8710-1, and web/iOS/Android access.",
    heroHeadline: "A clean, cross-platform alternative to LogTen Pro",
    heroSubhead:
      "LogTen Pro is powerful for airline crew duty rules, but heavy and expensive for GA pilots, students, and instructors. AerScheduler gives you web, iOS, and Android access, direct LogTen Pro CSV/TSV import, automated DPE audits, and 15-second external CFI sign-off links at no cost for individual pilots.",
    heroVisual: "app",
    phoneTitle: "LogTen Pro platform",
    phoneTag: "Apple ecosystem",
    phoneLines: [
      ["Platforms", "iOS, iPadOS, and macOS (no web or Android)"],
      ["Pricing", "Annual subscription (Basic and Pro tiers)"],
      ["School dispatch", "Standalone logbook, no school sync"],
      ["Migration", "Exports CSV/TSV directly into AerScheduler"],
    ],
    intro:
      "Export your LogTen Pro flights as CSV or tab-delimited text and upload the file straight into AerScheduler. LogTen Pro headers map automatically with a dry-run preview and SHA-256 duplicate protection.",
    reasons: [
      "Runs natively on web, iOS, and Android instead of locking your logbook to Apple devices",
      "Free for individual pilots, instead of an annual logbook subscription",
      "Direct LogTen Pro CSV and tab-delimited TSV importer maps flight and aircraft columns automatically",
      "Built-in DPE Pre-Checkride Audit, 50 NM XC distance calculator, and single-use external CFI links",
    ],
    rows: [
      [
        "Pricing",
        "Free for individual pilots on web, iOS, and Android. Included at AerScheduler schools.",
        "Annual paid subscription (Basic and Pro tiers published by Coradine).",
        "Price and access",
      ],
      [
        "Platforms",
        "Web console (any Mac, Windows, or Linux browser), iOS, and Android.",
        "iPhone, iPad, and Mac apps. No web app or Android app.",
        "Price and access",
      ],
      [
        "Importing existing history",
        "Direct CSV and tab-delimited TSV import from LogTen Pro, ForeFlight, Garmin Pilot, and MyFlightbook with duplicate detection.",
        "CSV and tab-delimited import on Mac and iOS.",
        "Migration & sync",
      ],
      [
        "Flight school dispatch sync",
        "Automatically logs Hobbs, tach, tail, and instructor when flights close out at AerScheduler schools.",
        "Airline schedule import tools; no flight school dispatch board sync.",
        "Migration & sync",
      ],
      [
        "DPE Pre-Checkride Audit",
        "Automated check for hour math conflicts, Solo+Dual conflicts, unsigned dual, blank remarks, landings without takeoffs, and <50 NM XC legs.",
        "Custom Smart Groups and reports configured by the user.",
        "Checkride readiness",
      ],
      [
        "IACRA Form 8710-1",
        "Live 8710-1 matrix plus one-click printable checkride binder with signed endorsements.",
        "8710-1 report export available on Pro tier.",
        "Checkride readiness",
      ],
      [
        "Digital CFI signatures",
        "In-school 14 CFR §61.51(h) PIN sign-off plus single-use 7-day web links for any independent CFI (no account needed).",
        "In-person signature capture on iOS/iPadOS.",
        "CFI signatures",
      ],
      [
        "AI assistant integration (MCP)",
        "Native OAuth 2.1 MCP server for ChatGPT, Claude, Gemini, and Cursor.",
        "Not published.",
        "Insights & AI",
      ],
    ],
    disclaimer: disclaimerFor("LogTen Pro"),
    proofsTitle: "Built for GA pilots, students, and instructors without the bloat",
    proofs: [
      {
        title: "Drop in your LogTen Pro export in seconds",
        body: "AerScheduler reads both CSV and tab-delimited TSV exports straight from LogTen Pro, mapping flight_flightDate, aircraft_aircraftID, model, and total time automatically with a dry-run preview.",
        href: "/docs/scheduling/personal-flight-log-and-foreflight-export",
        label: "See supported formats",
      },
      {
        title: "Open your logbook from any device",
        body: "Log a flight on your iPhone on the ramp, check your route map on an Android tablet, and print your IACRA 8710-1 checkride binder from any Windows or Mac browser.",
        href: "/features/logbook",
        label: "Explore Flight Log",
      },
      {
        title: "Get independent CFIs to sign without installing anything",
        body: "Text a single-use 7-day sign-off link to any instructor. They review your hours, enter their CFI certificate number, and lock the row per 14 CFR §61.51(h) in 15 seconds.",
        href: "/features/logbook",
        label: "How external CFI links work",
      },
    ],
    notFitTitle: "When you should stay on LogTen Pro",
    notFit: [
      "You fly professionally for a Part 121 or EASA airline and need automated FAR Part 117 / FTL duty-time limits and airline roster imports",
      "You rely on LogTen Pro's deeply customizable airline-specific report templates and custom SQL-like Smart Groups",
      "You are all-in on Apple hardware and already have years of custom LogTen Pro workflows tuned for airline applications",
    ],
  },

  myflightbook: {
    slug: "myflightbook",
    kind: "logbook",
    name: "MyFlightbook",
    navLabel: "MyFlightbook",
    seoTitle: "AerScheduler vs MyFlightbook: Modern Digital Pilot Logbook",
    seoDescription:
      "Compare AerScheduler Flight Log and MyFlightbook: modern web, iOS, and Android UX, automatic school flight sync, DPE pre-checkride audit, interactive career route map, external CFI sign-off links, and two-way MyFlightbook CSV support.",
    ogDescription:
      "Compare AerScheduler vs MyFlightbook. Modern UI, automated DPE audit, career route map, AI MCP logging, and full two-way MyFlightbook CSV compatibility.",
    heroHeadline: "A modern pilot logbook with two-way MyFlightbook compatibility",
    heroSubhead:
      "MyFlightbook proved a pilot logbook does not have to cost $150 a year. AerScheduler keeps personal logging free while bringing a fast modern interface on web, iOS, and Android, automatic flight school sync, an automated DPE pre-checkride audit, a career route map, and ChatGPT/Claude MCP logging.",
    heroVisual: "app",
    phoneTitle: "MyFlightbook experience",
    phoneTag: "Legacy web UI",
    phoneLines: [
      ["Interface", "Classic ASP.NET web forms and older mobile UI"],
      ["School sync", "Manual entry or CSV import only"],
      ["External CFI sign", "Requires instructor MyFlightbook account"],
      ["Portability", "Full two-way 21-column CSV with AerScheduler"],
    ],
    intro:
      "Export your 21-column MyFlightbook CSV and import it into AerScheduler with a dry-run preview and automatic duplicate detection. Export back to MyFlightbook CSV anytime so you never feel locked in.",
    reasons: [
      "Clean, modern interface across web, native iOS, and native Android built for speed after engine shutdown",
      "Automatic ramp-in sync when you fly at an AerScheduler school, plus smart aircraft and airport prefill on manual flights",
      "Automated DPE Pre-Checkride Audit plus one-click 50 NM great-circle XC calculation",
      "Single-use 7-day external CFI links so instructors can sign without creating an account",
    ],
    rows: [
      [
        "Pricing",
        "Free for individual pilots on web, iOS, and Android. Included at AerScheduler schools.",
        "Free (donation-supported).",
        "Price and access",
      ],
      [
        "User experience",
        "Modern web app plus native iOS and Android apps with smart prefill chips for recent tails, airports, and CFIs.",
        "Feature-rich classic web interface and mobile apps.",
        "Price and access",
      ],
      [
        "Flight school sync",
        "School flights populate automatically from Hobbs and tach at close-out, alongside personal and imported flights.",
        "Standalone logbook; no flight school scheduling or ramp close-out sync.",
        "Logging flights",
      ],
      [
        "50 NM cross-country helper",
        "Live great-circle NM distance lookup as you type From and To airports with one-click 50 NM XC credit.",
        "Airport distance lookup and route mapping available.",
        "Logging flights",
      ],
      [
        "DPE Pre-Checkride Audit",
        "Automated pre-checkride audit checks hour math, Solo+Dual conflicts, unsigned dual, blank remarks, landings without takeoffs, and <50 NM XC legs.",
        "Check flights and totals reports.",
        "Checkride readiness",
      ],
      [
        "IACRA Form 8710-1 & binder",
        "Live 8710-1 matrix plus one-click printable checkride binder with signed AC 61-65K endorsements.",
        "8710-1 rollup report and printable PDF layouts.",
        "Checkride readiness",
      ],
      [
        "Digital CFI signatures",
        "In-school 14 CFR §61.51(h) PIN sign-off plus single-use 7-day web links requiring no CFI account.",
        "Digital signatures supported when the instructor has a MyFlightbook account (or in-person scribble).",
        "CFI signatures",
      ],
      [
        "AI assistant integration (MCP)",
        "OAuth 2.1 MCP server for ChatGPT, Claude, Gemini, and Cursor to log flights by voice or photo and check currency.",
        "Not published.",
        "Insights & AI",
      ],
      [
        "Data portability",
        "Two-way 21-column MyFlightbook CSV and 56-column ForeFlight CSV import/export, plus LogTen Pro and Garmin Pilot import.",
        "CSV import and export, plus cloud backup options.",
        "Data portability",
      ],
    ],
    disclaimer: disclaimerFor("MyFlightbook"),
    proofsTitle: "Modern speed with zero lock-in",
    proofs: [
      {
        title: "Full two-way MyFlightbook CSV support",
        body: "Import your MyFlightbook CSV with IMC, simulated instrument, full-stop day/night landings, approaches, and holds intact. Export back to standard 21-column MyFlightbook CSV whenever you want.",
        href: "/docs/scheduling/personal-flight-log-and-foreflight-export",
        label: "Import and export guide",
      },
      {
        title: "Fast post-flight logging on iOS, Android, and web",
        body: "Recent aircraft, home airports, and CFIs prefill automatically, great-circle NM calculates as you type, and one tap applies 50 NM cross-country credit.",
        href: "/features/logbook",
        label: "Explore Flight Log",
      },
      {
        title: "AI logging over MCP when your hands are full",
        body: "Tell ChatGPT, Claude, or Gemini what you flew after shutdown, or upload a photo of your paper logbook page and let it add the rows directly to your account.",
        href: "/mcp",
        label: "Connect MCP",
      },
    ],
    notFitTitle: "When you should stay on MyFlightbook",
    notFit: [
      "You rely on MyFlightbook's 100+ specialty custom flight properties (glider launches, military mission codes, or niche rating progress calculators)",
      "You prefer an open-source, donation-run project and are already happy with its classic interface",
      "You want direct GPX/KML telemetry upload attached to individual flights",
    ],
  },
};

export const COMPETITOR_LIST: Competitor[] = Object.values(COMPETITORS);

export const competitorHref = (slug: CompetitorSlug) => `/compare/${slug}`;

export const getCompetitor = (slug: string): Competitor | undefined =>
  COMPETITORS[slug as CompetitorSlug];

/**
 * The other comparison pages, for the footer cross-links.
 *
 * Someone comparing one product is usually comparing three, so the page that
 * failed to convert should hand them the next one rather than the home page.
 */
export const otherCompetitors = (slug: CompetitorSlug, limit = 3): Competitor[] => {
  const current = COMPETITORS[slug];
  const isLogbook = current?.kind === "logbook";
  return COMPETITOR_LIST.filter(
    (c) => c.slug !== slug && (isLogbook ? c.kind === "logbook" : c.kind !== "logbook")
  ).slice(0, limit);
};

/**
 * Per-page FAQs, which do two jobs.
 *
 * They answer the question somebody actually typed (most competitor searches are
 * really "what does it cost" and "can I switch without a sales call"), and they
 * emit FAQPage structured data, which is how these pages earn extra surface in the
 * results. The existing comparison pages are already the best-ranking pages on the
 * site, so the marginal SEO here is worth more than anywhere else.
 *
 * `Record<CompetitorSlug, ...>` on purpose: a new competitor will not compile until
 * it has FAQs, rather than quietly shipping a page without them.
 *
 * Same evidence rule as the comparison rows. Where a competitor does not publish a
 * price, the answer says so rather than guessing at one.
 */
export const COMPETITOR_FAQS: Record<
  CompetitorSlug,
  { q: string; a: string }[]
> = {
  "flight-schedule-pro": [
    {
      q: "How much does Flight Schedule Pro cost?",
      a: `Flight Schedule Pro does not publish a price. It quotes per aircraft after a sales conversation. AerScheduler publishes one number: $${PRICE_PER_AIRCRAFT} per aircraft per month, with every user and module included and simulators and classrooms free.`,
    },
    {
      q: "How much does AerScheduler cost compared to Flight Schedule Pro?",
      a: `AerScheduler is $${PRICE_PER_AIRCRAFT} per aircraft per month with every user included, and simulators and classrooms are free. Flight Schedule Pro prices per aircraft by custom quote and does not publish the figure, so there is no public number to compare against.`,
    },
    {
      q: "Can I switch from Flight Schedule Pro without a sales call?",
      a: `Yes. Signup is self-serve, the trial is ${TRIAL_DAYS} days, and no credit card is required. You can add an aircraft and put a flight on the board the same afternoon.`,
    },
    {
      q: "Does AerScheduler have a mobile app?",
      a: "Yes, native iOS and Android apps for the whole team. Instructors, students and renters can book, and dispatchers can ramp a flight in and out from the ramp itself.",
    },
    {
      q: "Can several people be billed for one flight?",
      a: "Yes. Split the cost per head, by logged time, or in shares you set, and each person gets their own invoice. Useful for ground school, shared cross-countries and checkrides.",
    },
  ],
  "flight-circle": [
    {
      q: "How is AerScheduler different from Flight Circle?",
      a: "Both run a flight school's schedule, billing and maintenance. AerScheduler's dispatch board updates on every screen the moment a booking moves and books from native iOS and Android apps, where Flight Circle is a web app on the home screen. Any number of people can share a booking with an invoice each, work orders run on customers' aircraft as well as your own, and ADs come from a library.",
    },
    {
      q: "Is AerScheduler cheaper than Flight Circle?",
      a: `No. Flight Circle publishes $10 per aircraft or simulator a month. AerScheduler is $${PRICE_PER_AIRCRAFT} per aircraft, with simulators and classrooms free and every user included. Schools move for the scheduling: only the times when the aircraft, instructor and student are all free are offered, every screen updates at once, and students book from a native app, with billing, maintenance and work orders on the same record.`,
    },
    {
      q: "Can I try it before talking to anyone?",
      a: `Yes. There is a live demo you can open with no signup, and a ${TRIAL_DAYS}-day trial that needs no credit card and no sales call.`,
    },
    {
      q: "Does it handle multi-day and overnight rentals?",
      a: "Yes. A trip that spans nights is one reservation, with an overnight minimum you set per aircraft or school-wide, so a weekend rental does not need a manual invoice afterwards.",
    },
  ],
  "schedule-pointe": [
    {
      q: "How much does Schedule Pointe cost?",
      a: `Schedule Pointe does not publish pricing and asks you to arrange a custom demo. AerScheduler publishes one number: $${PRICE_PER_AIRCRAFT} per aircraft per month, every user included.`,
    },
    {
      q: "Is AerScheduler built only for aviation?",
      a: "Yes. Flight schools, flying clubs and aircraft rental operations, and nothing else. Schedule Pointe sells scheduling into aviation alongside several other industries from the same platform.",
    },
    {
      q: "Does AerScheduler track inspection due dates?",
      a: "Yes. Inspections carry server-computed due dates against both hours and calendar time, and an aircraft that comes due grounds itself on the dispatch board so nobody can book it.",
    },
    {
      q: "Can I sign up without booking a demo?",
      a: "Yes. Signup is self-serve and takes minutes. There is also a live demo you can open with no account at all.",
    },
  ],
  flightlogger: [
    {
      q: "Does AerScheduler charge per student?",
      a: `No. AerScheduler charges $${PRICE_PER_AIRCRAFT} per aircraft per month and nothing else. Students, instructors, renters, dispatchers and office staff are all included at no extra cost.`,
    },
    {
      q: "How much does FlightLogger cost?",
      a: "FlightLogger publishes a usage-based model rather than a price: a platform package plus active-student and operational-flight fees, quoted per school. No dollar figures are published, so none are quoted here.",
    },
    {
      q: "What happens to my bill if the school grows?",
      a: "Nothing, unless you add aircraft. Doubling your student intake does not change what you pay, which is the main practical difference between the two pricing models.",
    },
    {
      q: "Is AerScheduler built for FAA or EASA training?",
      a: "FAA. AerScheduler is built for Part 61 and Part 141 operations in the United States. If you train under EASA rules and need reporting built around them, FlightLogger is likely the better fit.",
    },
  ],
  "talon-systems": [
    {
      q: "What is Talon ETA?",
      a: "ETA is Talon Systems' web-based training management system for universities and flight training organizations, covering scheduling, records, billing and compliance. It is sold through a demo and configured to the organization.",
    },
    {
      q: "Is AerScheduler a good fit for a small flight school?",
      a: `Yes, that is who it is built for. Independent schools, flying clubs and rental operations. A school with six aircraft pays $${PRICE_PER_AIRCRAFT * 6} a month with every user included.`,
    },
    {
      q: "How long does setup take?",
      a: "An afternoon. There is no implementation project and no configuration engagement: you add your aircraft, invite your people and book a flight.",
    },
    {
      q: "How much does Talon Systems cost?",
      a: "Talon Systems does not publish pricing. Every call to action on their site is a demo request, so the figure is quoted per organization.",
    },
  ],
  "airplane-manager": [
    {
      q: "Is Airplane Manager built for flight schools?",
      a: "Airplane Manager describes itself as flight scheduling crafted for corporate jets, connecting pilots, passengers, owners and assistants. It is aimed at corporate flight departments rather than training operations.",
    },
    {
      q: "Can students and renters book their own aircraft?",
      a: "In AerScheduler, yes. Approved students and renters book their own aircraft and instructor within rules you set: who is approved on which tail, how far ahead they can book, and whether an instructor is required.",
    },
    {
      q: "Does AerScheduler bill by Hobbs or tach time?",
      a: "Either. Ramp in with Hobbs, tach and fuel and the invoice drafts from the rates already on the aircraft, so the flight is billed before the aircraft is tied down.",
    },
    {
      q: "What does AerScheduler cost?",
      a: `$${PRICE_PER_AIRCRAFT} per aircraft per month, with every student, instructor, renter and staff member included. Simulators and classrooms are free.`,
    },
  ],
  bookourplane: [
    {
      q: "Is BookOurPlane really free?",
      a: "Yes. BookOurPlane has offered free booking to flying clubs since 2004. Their own site states that payments, statistics and logbooks are features that might be offered for a fee in future, and are not included today.",
    },
    {
      q: "Why would a club pay for AerScheduler instead?",
      a: "For everything after the booking: invoicing the flight from Hobbs, collecting monthly dues automatically, and knowing an aircraft is not overdue an inspection before somebody takes it. If a shared calendar is all your club needs, free is the right price.",
    },
    {
      q: "Can AerScheduler bill monthly club dues?",
      a: "Yes. Membership tiers, joining fees and recurring dues bill automatically, with prorated first periods for mid-month joiners and a record of every period billed, waived or owed.",
    },
    {
      q: "What does AerScheduler cost for a flying club?",
      a: `$${PRICE_PER_AIRCRAFT} per aircraft per month with unlimited members. A club with three aircraft pays $${PRICE_PER_AIRCRAFT * 3} a month however many people are on the roster.`,
    },
  ],
  coflyt: [
    {
      q: "How much does AerScheduler cost compared to Coflyt for one airplane?",
      a: `AerScheduler is $${PRICE_PER_AIRCRAFT}/month for one aircraft with unlimited users, scheduling, wet or dry Hobbs billing, Stripe payments, maintenance tracking and FAA ADs. Coflyt Standard is $24/month for 1 user without scheduling or billing, and Coflyt Plus is $43/month ($430/year) for 1 aircraft with scheduling and payments.`,
    },
    {
      q: "Can I use AerScheduler if I own just one personal airplane?",
      a: `Yes. Pick "I own an airplane" at signup and AerScheduler configures a private-owner account without flight-school clutter. You can schedule flights with co-owners or approved renters, bill wet or dry off Hobbs, track inspections and FAA ADs, and collect payments automatically for $${PRICE_PER_AIRCRAFT}/month after a ${TRIAL_DAYS}-day free trial.`,
    },
    {
      q: "Does AerScheduler track FAA Airworthiness Directives and inspections like Coflyt?",
      a: "Yes. AerScheduler tracks tach, Hobbs and calendar-month inspections, grounds overdue aircraft automatically on the booking board, and checks a daily-updated FAA AD library against your airframe, engine and propeller.",
    },
  ],
  aviatize: [
    {
      q: "How much does AerScheduler cost compared to Aviatize?",
      a: `AerScheduler is $${PRICE_PER_AIRCRAFT}/aircraft/month flat with every module included and no annual contract required. Aviatize's Core plan starts at $29/aircraft/month billed annually, with Plus (~$59/aircraft/month) and Premium (~$89/aircraft/month) tiers above it. Both include unlimited users.`,
    },
    {
      q: "Does AerScheduler charge extra for billing, maintenance, or training modules?",
      a: `No. Scheduling, wet and dry Hobbs invoicing, Stripe payments, QuickBooks Online sync, maintenance tracking, FAA ADs, work orders, training records, native iOS and Android apps, and the REST API and MCP server are all included at $${PRICE_PER_AIRCRAFT}/aircraft/month.`,
    },
    {
      q: "Does AerScheduler work for a single aircraft owner as well as a flight school?",
      a: `Yes. You can start with one airplane for $${PRICE_PER_AIRCRAFT}/month using the "I own an airplane" onboarding flow, or scale to a multi-aircraft school, club or maintenance shop on the same platform.`,
    },
  ],
  aircraftmx: [
    {
      q: "How does AerScheduler compare to AircraftMX for tracking aircraft expenses?",
      a: "Both track fuel, hangar, insurance, maintenance and repair expenses with receipt attachments. AerScheduler also calculates live cost per flight hour and ties directly into Hobbs/tach invoicing, Stripe payment collection, and QuickBooks Online sync if you rent out your aircraft or bill co-owners.",
    },
    {
      q: "Can AerScheduler manage a single privately owned airplane like AircraftMX?",
      a: `Yes. Choose "I own an airplane" at signup to skip flight-school menus and manage scheduling, expenses, aircraft papers, inspections, squawks and FAA ADs for $${PRICE_PER_AIRCRAFT}/month with unlimited co-owners, mechanics or renters included.`,
    },
    {
      q: "Does AerScheduler support FAA AC 120-78B maintenance recordkeeping?",
      a: "Yes. Signed compliance records in AerScheduler are append-only, store the mechanic's certificate type and number, compute a SHA-256 tamper-evident integrity digest, and export cleanly to CSV or a printable 14 CFR §91.417 maintenance binder.",
    },
  ],
  wingbase: [
    {
      q: "How much does AerScheduler cost compared to Wingbase for a partnership?",
      a: `AerScheduler is $${PRICE_PER_AIRCRAFT}/month per aircraft total with unlimited co-owners, renters and mechanics included. Wingbase publishes $24/month for a solo owner, $48/month per subscribing co-owner on its Partnership plan, and $96/month per tail on Fleet.`,
    },
    {
      q: "Does AerScheduler track shared aircraft expenses like Wingbase?",
      a: "Yes. Log fuel, hangar rent, insurance, maintenance, annuals and tie-down receipts per aircraft, view fixed vs. variable cost per flight hour and equal partner shares, and optionally collect payments automatically through Stripe.",
    },
    {
      q: "How long is AerScheduler's free trial compared to Wingbase?",
      a: `AerScheduler gives you a ${TRIAL_DAYS}-day free trial with no credit card required, compared to Wingbase's 7-day free trial.`,
    },
  ],
  "foreflight-logbook": [
    {
      q: "Can I import my existing ForeFlight Logbook into AerScheduler?",
      a: "Yes. Export your ForeFlight Logbook CSV and upload or paste it into AerScheduler. The importer auto-detects ForeFlight's format, resolves its Aircraft Table, handles decimal and HH:MM durations, previews every row, and skips duplicates automatically.",
    },
    {
      q: "Can I still export back to ForeFlight later?",
      a: "Yes. AerScheduler exports the complete 56-column ForeFlight Logbook Import CSV (including routes, Hobbs/tach meters, full-stop landings, Approach1 through Approach6, BFR/IPC/Checkride flags, and CFI signature remarks) at any time.",
    },
    {
      q: "Do I need a flight school account to use AerScheduler Flight Log?",
      a: "No. Choose 'I'm tracking my personal flight log' at sign-up to use the full logbook, FAA currency tracker, IACRA 8710-1 matrix, DPE audit, career route map, and external CFI sign-off links for free without belonging to a school.",
    },
    {
      q: "Does AerScheduler Flight Log work on Android?",
      a: "Yes. AerScheduler has native iOS and Android apps as well as a full web console, so your logbook is never locked to Apple hardware.",
    },
  ],
  "logten-pro": [
    {
      q: "Can I import my LogTen Pro logbook without retyping flights?",
      a: "Yes. Export your flights from LogTen Pro as CSV or tab-delimited text (TSV) and drop the file into AerScheduler. Standard LogTen Pro column names map automatically, and a dry-run preview confirms every row before saving.",
    },
    {
      q: "Does AerScheduler charge an annual fee for personal pilots?",
      a: "No. Personal pilot logbooks are free on web, iOS, and Android, including FAA 14 CFR §61.57 currency, IACRA Form 8710-1 totals, the automated DPE audit, career route map, and external CFI sign-off links.",
    },
    {
      q: "Does AerScheduler work on Windows and Android?",
      a: "Yes. Unlike Apple-only logbooks, AerScheduler runs in any desktop browser (Mac, Windows, Linux) plus native iOS and Android apps.",
    },
    {
      q: "How does an instructor sign my logbook if they do not use AerScheduler?",
      a: "Tap Share external CFI link on any unsigned flight to generate a single-use 7-day URL. Your CFI opens the link on their phone, reviews your hours, enters their certificate number and remarks, and signs per 14 CFR §61.51(h) with no account required.",
    },
  ],
  myflightbook: [
    {
      q: "Can I move my flights back and forth between MyFlightbook and AerScheduler?",
      a: "Yes. AerScheduler imports standard MyFlightbook CSV exports with SHA-256 duplicate protection and exports standard 21-column MyFlightbook CSVs (plus 56-column ForeFlight CSVs) anytime.",
    },
    {
      q: "Is AerScheduler free for individual pilots like MyFlightbook?",
      a: "Yes. Individual pilots can track their complete personal logbook, FAA currency, IACRA 8710-1 totals, DPE audit, career route map, and external CFI signatures for free with no credit card required.",
    },
    {
      q: "What does AerScheduler add that MyFlightbook does not have?",
      a: "Automatic ramp-in sync if you fly at an AerScheduler flight school, an automated DPE Pre-Checkride Audit, single-use external CFI sign-off links that require no instructor account, smart post-flight prefill chips, and a hosted OAuth 2.1 MCP server for logging flights through ChatGPT, Claude, or Gemini.",
    },
    {
      q: "Can my CFI sign my dual flights without creating an account?",
      a: "Yes. Generate a single-use 7-day sign-off link and text it to your instructor. They verify the flight and sign per 14 CFR §61.51(h) in any browser in about 15 seconds.",
    },
  ],
};
