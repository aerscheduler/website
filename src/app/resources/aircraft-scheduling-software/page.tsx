import type { Metadata } from "next";
import { BuyerGuide, GuideLink, type GuideFaq } from "@/components/buyer-guide";
import { PRICE_PER_AIRCRAFT, signupUrl, SITE_NAME, TRIAL_DAYS, OG_DEFAULTS } from "@/lib/site";

/*
 * Owns "aircraft scheduling software" (2026-12-09). The searcher is usually a
 * rental operation, an FBO or a club rather than a training school, so the page
 * leads with the aircraft and the renter and leaves training to the scheduling
 * buyer's guide, which owns "flight school scheduling software".
 */

const PATH = "/resources/aircraft-scheduling-software";

export const metadata: Metadata = {
  title: "Aircraft Scheduling Software for Rentals and FBOs",
  description: `Aircraft scheduling software that books each tail only when it is free and airworthy, checks renter checkouts, holds multi-day trips, and bills from Hobbs or tach. $${PRICE_PER_AIRCRAFT} per aircraft a month, ${TRIAL_DAYS} days free.`,
  alternates: { canonical: PATH },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Aircraft Scheduling Software for Rentals and FBOs",
    description:
      "Book each aircraft only when it is free and airworthy, check renter checkouts, and bill from Hobbs or tach.",
    url: PATH,
  },
};

const FAQS: GuideFaq[] = [
  {
    q: "What is aircraft scheduling software?",
    a: "Software that books aircraft for pilots, renters and instructors, stops two people booking the same tail, keeps grounded or overdue aircraft off the schedule, and records the Hobbs or tach time each flight used.",
  },
  {
    q: "Can renters book an aircraft without calling?",
    a: `Yes. In ${SITE_NAME}, renters book from the web or the iOS and Android apps, but only on the aircraft they are approved on, and only within the booking limits you set.`,
  },
  {
    q: "Does it handle overnight and multi-day rentals?",
    a: "Yes. A trip that runs from Friday to Sunday is one reservation that holds the aircraft the whole time, with an overnight minimum you can set per aircraft or for the whole operation.",
  },
  {
    q: "What does it cost?",
    a: `$${PRICE_PER_AIRCRAFT} per aircraft a month after a ${TRIAL_DAYS}-day free trial. Every user is included, and simulators and rooms are free.`,
  },
];

export default function AircraftSchedulingSoftwarePage() {
  return (
    <BuyerGuide
      path={PATH}
      crumb="Aircraft scheduling software"
      title="Aircraft scheduling software for rentals, FBOs and clubs"
      lede={
        <p>
          Aircraft scheduling software books your fleet for the pilots who fly
          it. The job is the same whether you run a rental line, an FBO or a
          club: never promise one tail to two people, never let someone take an
          aircraft that is grounded or due an inspection, and know what each
          flight used when it comes back. Here is what to look for, and how{" "}
          {SITE_NAME} does it.
        </p>
      }
      cta={{ href: signupUrl("scheduling"), label: "Start free trial" }}
      secondary={{ href: "/demo", label: "Open the live demo" }}
      sections={[
        {
          id: "one-tail-one-pilot",
          title: "One aircraft, one booking, no double bookings",
          body: (
            <>
              <p>
                The schedule is a row per aircraft. A booking that overlaps
                another on the same tail is refused when it is made, on the web
                and in the apps, so a conflict never reaches the ramp. When a
                pilot moves or cancels, every screen updates at once: the counter,
                the hangar and the phone in the pilot&apos;s pocket.
              </p>
              <p>
                If a flight needs an instructor, only the times when both the
                aircraft and the instructor are free are offered. Simulators and
                rooms book the same way, and they are free on your bill.
              </p>
            </>
          ),
        },
        {
          id: "airworthy",
          title: "Only airworthy aircraft can be booked",
          body: (
            <>
              <p>
                Ground an aircraft with a reason and it comes off the schedule
                straight away. Inspections are tracked against hours and calendar
                time, and an aircraft that comes due grounds itself, so nobody
                takes a plane past its 100-hour because the desk missed a note.
                Squawks sit next to the schedule, and returning the aircraft to
                service puts it back.
              </p>
              <p>
                More on{" "}
                <GuideLink href="/features/maintenance">maintenance and squawks</GuideLink>{" "}
                and{" "}
                <GuideLink href="/features/inspections">inspection due dates</GuideLink>.
              </p>
            </>
          ),
        },
        {
          id: "renters",
          title: "Renters book themselves, on the aircraft they are checked out in",
          body: (
            <>
              <p>
                You approve each renter on each aircraft. A pilot checked out in
                the 172 can book the 172 and not the Arrow. Currency is checked
                before the booking saves. You decide how far ahead people can
                book, how many bookings each can hold, and whether some bookings
                wait for a staff member to approve them.
              </p>
              <p>
                Pilots book from native iOS and Android apps or the web, and get
                a push notification when a booking they hold changes.
              </p>
            </>
          ),
        },
        {
          id: "trips",
          title: "Trips that span days",
          body: (
            <p>
              Out Friday, back Sunday is one reservation, and the aircraft is
              gone in between. Set an overnight minimum per aircraft or for the
              whole operation, so a weekend away bills for the nights and not
              only for the Hobbs. The{" "}
              <GuideLink href="/resources/overnight-and-multi-day-rentals">guide to overnight and multi-day rentals</GuideLink>{" "}
              works through an example.
            </p>
          ),
        },
        {
          id: "billing",
          title: "Hobbs or tach in, bill out",
          body: (
            <p>
              Ramp the aircraft out and in with Hobbs, tach and fuel, and the
              bill drafts from the wet or dry rate already on the aircraft. Bill
              each flight with an invoice, or keep each pilot on an account they
              top up, with cards on file and auto-refill. More on{" "}
              <GuideLink href="/resources/aircraft-rental-software">aircraft rental software</GuideLink>{" "}
              and{" "}
              <GuideLink href="/features/billing">billing and payments</GuideLink>.
            </p>
          ),
        },
        {
          id: "price",
          title: "What it costs",
          body: (
            <>
              <p>
                ${PRICE_PER_AIRCRAFT} per aircraft a month, with every pilot,
                instructor and staff member included. A four-aircraft rental line
                pays ${PRICE_PER_AIRCRAFT * 4} a month. The first {TRIAL_DAYS}{" "}
                days are free and need no card.
              </p>
              <p>
                Running a training school? The{" "}
                <GuideLink href="/resources/flight-school-scheduling-software">
                  flight school scheduling software
                </GuideLink>{" "}
                buyer&apos;s guide compares prices across products. Running a
                club? See{" "}
                <GuideLink href="/resources/flying-club-scheduling-software">
                  flying club scheduling software
                </GuideLink>
                .
              </p>
            </>
          ),
        },
      ]}
      faqs={FAQS}
    />
  );
}
