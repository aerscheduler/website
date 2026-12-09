import type { Metadata } from "next";
import { BuyerGuide, GuideLink, GuideTable, type GuideFaq } from "@/components/buyer-guide";
import { PRICE_PER_AIRCRAFT, signupUrl, SITE_NAME, TRIAL_DAYS, OG_DEFAULTS } from "@/lib/site";

/*
 * Owns "free aircraft scheduling software" (2026-12-09). AerScheduler is NOT
 * free, and this page says so in the first paragraph: the searcher wants free,
 * and a page that pretends otherwise loses them and the click. What it offers is
 * an honest map of the free options and the point at which a club or school
 * outgrows them, with our 90-day trial as one option among several.
 *
 * BookOurPlane facts: bookourplane.com, "100% Free" since 2004, unlimited users
 * (see the competitor registry). Flight Circle: 60-day trial on its home page,
 * rechecked 2026-12-09.
 */

const PATH = "/resources/free-aircraft-scheduling-software";

export const metadata: Metadata = {
  title: "Free Aircraft Scheduling Software: Your Options",
  description: `The free ways to schedule an aircraft (a shared calendar, BookOurPlane, free trials) and when each stops being enough. ${SITE_NAME} is free for ${TRIAL_DAYS} days, then $${PRICE_PER_AIRCRAFT} per aircraft a month.`,
  alternates: { canonical: PATH },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Free Aircraft Scheduling Software: Your Options",
    description:
      "A shared calendar, a free booking site, or a free trial: what each does and when you outgrow it.",
    url: PATH,
  },
};

const FAQS: GuideFaq[] = [
  {
    q: "Is there free aircraft scheduling software?",
    a: "Yes. A shared Google or Outlook calendar costs nothing, and BookOurPlane offers free aircraft booking for flying clubs. Paid products, including AerScheduler, offer free trials.",
  },
  {
    q: "Is AerScheduler free?",
    a: `For the first ${TRIAL_DAYS} days, with every feature and no card. After that it is $${PRICE_PER_AIRCRAFT} per aircraft a month, with unlimited users. There is no free plan.`,
  },
  {
    q: "What do free scheduling tools leave out?",
    a: "Usually the money and the maintenance: billing a flight from the Hobbs, collecting dues, and keeping an aircraft that is overdue an inspection off the schedule. Most also leave out checks on who is allowed to fly which aircraft.",
  },
  {
    q: "Can I move from a free calendar later?",
    a: "Yes. Moving from a calendar is mostly adding your aircraft and inviting your members by email, which takes an afternoon.",
  },
];

export default function FreeAircraftSchedulingSoftwarePage() {
  return (
    <BuyerGuide
      path={PATH}
      crumb="Free aircraft scheduling software"
      title="Free aircraft scheduling software: your options"
      lede={
        <p>
          You can schedule an aircraft for free. A shared calendar works for a
          partnership, and free booking sites exist for clubs. {SITE_NAME} is
          not free: it is free for {TRIAL_DAYS} days and then $
          {PRICE_PER_AIRCRAFT} per aircraft a month. This page sets out the free
          options honestly, what each leaves out, and when paying starts to save
          more than it costs.
        </p>
      }
      cta={{ href: signupUrl("scheduling"), label: `Try it free for ${TRIAL_DAYS} days` }}
      secondary={{ href: "/demo", label: "Open the live demo" }}
      sections={[
        {
          id: "options",
          title: "The free ways to schedule an aircraft",
          body: (
            <>
              <GuideTable
                head={["Option", "Cost", "Good for", "Leaves out"]}
                rows={[
                  [
                    "Shared Google or Outlook calendar",
                    "Free",
                    "Two to four partners sharing one aircraft",
                    "Double-booking checks, who may fly what, billing, maintenance",
                  ],
                  [
                    <GuideLink key="bop" href="/compare/bookourplane">BookOurPlane</GuideLink>,
                    "Free",
                    "Clubs that need a booking calendar",
                    "Invoicing, dues, inspection tracking",
                  ],
                  [
                    "Flight Circle trial",
                    "Free for 60 days, then $10 per aircraft a month",
                    "Trying a full system",
                    "Native phone apps",
                  ],
                  [
                    `${SITE_NAME} trial`,
                    `Free for ${TRIAL_DAYS} days, then $${PRICE_PER_AIRCRAFT} per aircraft a month`,
                    "Trying a full system on your own fleet",
                    "Nothing during the trial; every feature is on",
                  ],
                ]}
                caption="Free options checked December 2026."
              />
            </>
          ),
        },
        {
          id: "calendar",
          title: "When a shared calendar is enough",
          body: (
            <p>
              A partnership of a few pilots sharing one airplane rarely needs
              more than a calendar everyone can see and a group chat. The trouble
              starts when more people book than talk to each other: two partners
              book the same Saturday, nobody remembers whose turn it was to log
              the tach, and the annual creeps up because it lived in one
              person&apos;s head.
            </p>
          ),
        },
        {
          id: "outgrow",
          title: "Signs you have outgrown free",
          body: (
            <ul className="list-disc space-y-2 pl-5">
              <li>Someone is chasing members for flight money or dues every month.</li>
              <li>A booking clash has cost a flight, or a lesson.</li>
              <li>An aircraft was booked while it was overdue an inspection or waiting on a squawk.</li>
              <li>You are not sure who is checked out in which aircraft.</li>
              <li>More than one person is answering &quot;is the plane free on Sunday?&quot;</li>
            </ul>
          ),
        },
        {
          id: "what-you-pay-for",
          title: "What the paid version buys",
          body: (
            <>
              <p>
                In {SITE_NAME}, a booking is refused if the aircraft is taken,
                grounded or due an inspection, or if the pilot is not approved on
                it. Flights bill themselves from the Hobbs or tach. Club dues
                collect themselves. Everyone books from native iOS and Android
                apps. For a three-aircraft club that is $
                {PRICE_PER_AIRCRAFT * 3} a month, with every member included.
              </p>
              <p>
                More for{" "}
                <GuideLink href="/resources/flying-club-scheduling-software">flying club scheduling software</GuideLink>{" "}
                and{" "}
                <GuideLink href="/resources/aircraft-scheduling-software">aircraft scheduling software</GuideLink>
                , or{" "}
                <GuideLink href="/pricing">see pricing</GuideLink>.
              </p>
            </>
          ),
        },
      ]}
      faqs={FAQS}
    />
  );
}
