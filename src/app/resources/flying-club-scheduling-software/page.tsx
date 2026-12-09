import type { Metadata } from "next";
import { BuyerGuide, GuideLink, type GuideFaq } from "@/components/buyer-guide";
import { PRICE_PER_AIRCRAFT, signupUrl, SITE_NAME, TRIAL_DAYS, OG_DEFAULTS } from "@/lib/site";

/*
 * Owns "flying club scheduling software" (2026-12-09). The club reader's two
 * real questions are "is it fair to members" (who can book what, for how long)
 * and "does the money take care of itself" (dues, flight bills). The dues
 * mechanics live in /resources/flying-club-dues-and-fees; link there, do not
 * repeat it.
 */

const PATH = "/resources/flying-club-scheduling-software";

export const metadata: Metadata = {
  title: "Flying Club Scheduling Software with Dues",
  description: `Flying club scheduling software: members book from their phones on the aircraft they are checked out in, booking limits keep it fair, and dues and flight bills collect themselves. $${PRICE_PER_AIRCRAFT} per aircraft a month, unlimited members.`,
  alternates: { canonical: PATH },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Flying Club Scheduling Software with Dues",
    description:
      "Members book from their phones, booking limits keep it fair, and dues and flight bills collect themselves.",
    url: PATH,
  },
};

const FAQS: GuideFaq[] = [
  {
    q: "What is the best scheduling software for a flying club?",
    a: "It depends on what the club needs beyond the calendar. If members only need to see and book the aircraft, a free booking calendar such as BookOurPlane does that. If the treasurer also needs flight bills, monthly dues and inspection tracking in one place, a paid system pays for itself in volunteer hours.",
  },
  {
    q: "Can we limit how many bookings a member holds?",
    a: `Yes. ${SITE_NAME} caps how far ahead members can book and how many upcoming bookings each can hold, and each membership plan can carry its own booking window.`,
  },
  {
    q: "Does it bill monthly dues?",
    a: "Yes. Each membership tier carries its own joining fee and recurring dues, billed monthly, quarterly or annually, with part months for members who join mid-cycle and pauses for the winter.",
  },
  {
    q: "How much does it cost for a club?",
    a: `$${PRICE_PER_AIRCRAFT} per aircraft a month, however many members are on the roster. A three-aircraft club pays $${PRICE_PER_AIRCRAFT * 3} a month. The first ${TRIAL_DAYS} days are free.`,
  },
];

export default function FlyingClubSchedulingSoftwarePage() {
  return (
    <BuyerGuide
      path={PATH}
      crumb="Flying club scheduling software"
      title="Flying club scheduling software with dues and billing"
      lede={
        <p>
          Flying club scheduling software has two jobs. It keeps the aircraft
          fair to share, so the same three members do not hold every Saturday.
          And it takes the money off the volunteer treasurer: flight bills from
          the Hobbs, and dues that collect themselves. {SITE_NAME} does both,
          for ${PRICE_PER_AIRCRAFT} per aircraft a month with unlimited members.
        </p>
      }
      cta={{ href: signupUrl("clubs"), label: "Start free trial" }}
      secondary={{ href: "/features/memberships", label: "Memberships and dues" }}
      sections={[
        {
          id: "fair",
          title: "Booking rules that keep the aircraft fair",
          body: (
            <>
              <p>
                Members book from the web or the iOS and Android apps. You decide
                how far ahead anyone can book and how many upcoming bookings each
                member can hold, and a membership plan can carry its own booking
                window, so full members can book further out than associates.
              </p>
              <p>
                Each member is approved on the aircraft they are checked out in.
                Currency is checked before the booking saves. Trips that span a
                weekend are one reservation with an overnight minimum, so a
                member who takes the club Cherokee to the coast for three days
                pays for the days the others could not fly it.
              </p>
              <p>
                When someone cancels, members who asked to hear about that slot
                are told, and the first to book it gets it.
              </p>
            </>
          ),
        },
        {
          id: "airworthy",
          title: "The aircraft looks after itself on the schedule",
          body: (
            <p>
              The maintenance officer records inspections against hours and
              calendar time. An aircraft that comes due grounds itself, and a
              squawk logged as grounding takes it off the line until it is fixed,
              so nobody books an airplane that is overdue its annual. See{" "}
              <GuideLink href="/features/inspections">inspection tracking</GuideLink>{" "}
              and the free{" "}
              <GuideLink href="/airworthiness-directives">AD library</GuideLink>.
            </p>
          ),
        },
        {
          id: "money",
          title: "Flight bills and dues without a spreadsheet",
          body: (
            <>
              <p>
                Close out a flight with the Hobbs or tach and the bill drafts from
                the club&apos;s rates. A membership plan can carry its own
                per-aircraft rates. Two members sharing a flight can each get
                their own bill.
              </p>
              <p>
                Dues are a plan per tier, with a joining fee and monthly,
                quarterly or annual dues. A member who joins on the 20th pays for
                the days they get, and a member paused for the winter stops
                being billed. Everything lands in the same invoice list, reports
                and QuickBooks sync. The{" "}
                <GuideLink href="/resources/flying-club-dues-and-fees">guide to flying club dues and fees</GuideLink>{" "}
                works through the setup.
              </p>
            </>
          ),
        },
        {
          id: "free-or-paid",
          title: "Free calendar or paid system?",
          body: (
            <p>
              If your club needs a shared calendar and nothing else, a free one
              is the right price, and{" "}
              <GuideLink href="/compare/bookourplane">BookOurPlane</GuideLink>{" "}
              has offered free booking to clubs since 2004. Clubs move to a paid
              system when the treasurer is chasing dues by email and the
              maintenance officer is tracking the annual in a notebook. More on
              that trade in{" "}
              <GuideLink href="/resources/free-aircraft-scheduling-software">free aircraft scheduling software</GuideLink>
              .
            </p>
          ),
        },
        {
          id: "price",
          title: "What it costs a club",
          body: (
            <p>
              ${PRICE_PER_AIRCRAFT} per aircraft a month, with every member
              included. Two aircraft is ${PRICE_PER_AIRCRAFT * 2} a month whether
              the roster has twenty names or two hundred. The first {TRIAL_DAYS}{" "}
              days are free and need no card. For rental lines and FBOs, see{" "}
              <GuideLink href="/resources/aircraft-scheduling-software">aircraft scheduling software</GuideLink>
              .
            </p>
          ),
        },
      ]}
      faqs={FAQS}
    />
  );
}
