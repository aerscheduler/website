import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeaturePage } from "@/components/feature-page";
import {
  FEATURE_LIST,
  getFeature,
  type FeatureSlug,
} from "@/lib/features";
import { OG_DEFAULTS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const FEATURE_SEO: Record<
  FeatureSlug,
  { title: string; description: string }
> = {
  scheduling: {
    title: "Flight School Scheduling & Dispatch Software",
    description:
      "Lane-board aircraft scheduling with conflict detection, ramp-in close-out, and dispatch tools built for flight schools.",
  },
  "self-booking": {
    title: "Student Self-Booking for Flight Schools",
    description:
      "Let students and renters book aircraft and instructors online while your school keeps control of rules and availability.",
  },
  fleet: {
    title: "Aircraft Fleet Management Software",
    description:
      "Manage aircraft, simulators, and classrooms with rates, grounding, and schedule-aware fleet status.",
  },
  "people-roles": {
    title: "Flight School Staff & Student Management",
    description:
      "Roles, invites, and roster tools for owners, instructors, students, renters, and dispatchers.",
  },
  compliance: {
    title: "Pilot Currency & Compliance",
    description:
      "Block bookings when aircraft or members are not current. Medical, BFR, and grounding checks on the board.",
  },
  instruction: {
    title: "Flight Instruction Rates, Pairing & Availability",
    description:
      "Set dual and ground rates, pair CFIs with students, and publish weekly availability that booking respects. Syllabus and training records live on a separate page.",
  },
  training: {
    // Commercial intent ("software", "tracking"), so it does not compete with
    // /resources/flight-training-records, which owns the informational query
    // "what training records does a flight school have to keep".
    title: "Part 141 & Part 61 Syllabus and Training Records Software",
    description:
      "Track flight training against a versioned syllabus, with stages, lessons, graded tasks, hour requirements, AC 61-65K endorsements, and records that cannot be edited after signing.",
  },
  billing: {
    title: "Flight School Billing & Invoicing Software",
    description:
      "Turn closed-out flights into Stripe invoices or an account ledger, take cards online, auto-refill balances, and keep accounts receivable current.",
  },
  memberships: {
    // Commercial intent ("software", "billing"), so it does not compete with
    // /resources/flying-club-dues-and-fees, which owns the informational query
    // "how do flying clubs structure dues and initiation fees".
    title: "Flying Club Membership & Dues Billing Software",
    description:
      "Charge joining fees and recurring dues automatically. Membership tiers, monthly or annual billing, prorated first periods, and a record of every period billed, waived, or owed.",
  },
  maintenance: {
    title: "Aircraft Maintenance & Squawk Tracking Software",
    description:
      "Log squawks against a tail, ground an aircraft so nobody can book it, schedule downtime on the dispatch board, and run work orders on your own and customers' aircraft.",
  },
  "work-orders": {
    // Commercial intent. The help article "Run a work order" keeps the how-to query.
    title: "Aircraft Maintenance Work Order Software",
    description:
      "Work orders for your own fleet and for customers' aircraft: findings the owner approves, labor and parts at your rates, and one invoice paid by card or ACH.",
  },
  inspections: {
    // Commercial intent ("software", "tracking"). The three airworthiness guides
    // under /resources keep the informational queries (what 12 calendar months
    // means, what 91.417 requires, what AD tracking can and cannot do), so this
    // page and those three do not compete.
    title: "Aircraft Inspection Tracking Software",
    description:
      "Track annuals, 100-hours and the rest of the airworthiness set on hour or calendar intervals, with calendar months counted to the end of the month and optional grounding the day an inspection comes due.",
  },
  mobile: {
    title: "Flight School iOS and Android App",
    description:
      "The native AerScheduler app for booking, invoices, documents, and squawks. The same operation as the web desk.",
  },
  messages: {
    title: "Flight School Messaging and In-App Chat",
    description:
      "Students, instructors, the desk and the shop message each other in the console and the app, one to one, in groups or on a booking, with @ mentions of aircraft and bookings.",
  },
  reports: {
    // Deliberately commercial-intent ("reporting software", "dashboards") so it
    // doesn't compete with /resources/flight-school-reports, which owns the
    // informational query "what reports does a flight school need".
    title: "Flight School Reporting Software & Dashboards",
    description:
      "Built-in reports for revenue, aircraft utilization, instructor activity, and compliance. Each one is filterable and savable, plus a dashboard where every figure opens the report behind it.",
  },
  utilization: {
    // Commercial intent ("tracking software"). The informational query, "how do
    // you calculate aircraft utilization", stays with
    // /resources/aircraft-utilization-report.
    title: "Aircraft Utilization Tracking Software",
    description:
      "Booked, flown and billed hours side by side for every aircraft, simulator and room, with efficiency derived rather than averaged, zero-activity tails kept in, and a monthly email you set once.",
  },
  integrations: {
    title: "Flight School Software Integrations",
    description:
      "Stripe, Google Calendar, and QuickBooks Online available now. Integrations on every plan.",
  },
  logbook: {
    title: "Digital Pilot Logbook Software (ForeFlight & IACRA 8710-1)",
    description:
      "Career pilot logbook synced with flight school close-outs, ForeFlight and MyFlightbook CSV import/export, live 14 CFR §61.57 FAA currency, IACRA Form 8710-1, and digital CFI signatures.",
  },
};

export function generateStaticParams() {
  return FEATURE_LIST.filter((f) => f.slug !== "integrations").map((f) => ({
    slug: f.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeature(slug);
  if (!feature) return {};
  const seo = FEATURE_SEO[feature.slug];
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: `/features/${feature.slug}` },
    openGraph: {
      ...OG_DEFAULTS,
      title: seo.title,
      description: seo.description,
      url: `/features/${feature.slug}`,
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (slug === "integrations") notFound();
  const feature = getFeature(slug);
  if (!feature) notFound();
  return <FeaturePage feature={feature} />;
}
