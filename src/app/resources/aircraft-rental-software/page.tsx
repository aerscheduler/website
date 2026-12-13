import type { Metadata } from "next";
import { BuyerGuide, GuideLink, type GuideFaq } from "@/components/buyer-guide";
import { PRICE_PER_AIRCRAFT, signupUrl, SITE_NAME, TRIAL_DAYS, OG_DEFAULTS } from "@/lib/site";

/*
 * Owns "aircraft rental software" (2026-12-09). Where "aircraft scheduling
 * software" is about the calendar, this page is about the rental as a
 * transaction: who may rent which tail, what they owe for it, and collecting it.
 */

const PATH = "/resources/aircraft-rental-software";

export const metadata: Metadata = {
  title: "Aircraft Rental Software with Hobbs Billing",
  description: `Aircraft rental software that approves each renter per aircraft, bills wet or dry from Hobbs or tach, charges overnight minimums, and collects by card or prepaid account. $${PRICE_PER_AIRCRAFT} per aircraft a month, ${TRIAL_DAYS} days free.`,
  alternates: { canonical: PATH },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Aircraft Rental Software with Hobbs Billing",
    description:
      "Approve renters per aircraft, bill from Hobbs or tach, and collect by card or prepaid account.",
    url: PATH,
  },
};

const FAQS: GuideFaq[] = [
  {
    q: "What does aircraft rental software do?",
    a: "It lets approved pilots book your aircraft, keeps unapproved pilots and unairworthy aircraft apart, records the Hobbs or tach time each rental used, and turns that time into a bill the renter pays.",
  },
  {
    q: "Can I use AerScheduler if I only own one airplane?",
    a: `Yes. Pick "I own an airplane" at signup so AerScheduler skips school features like courses and instructors. You get online booking for your approved renters or co-owners, wet or dry Hobbs billing, Stripe card and ACH collection, currency checks, and maintenance grounding for $${PRICE_PER_AIRCRAFT}/month flat, with unlimited renters included.`,
  },
  {
    q: "Does AerScheduler find renters for me, or manage renters I approve?",
    a: "AerScheduler manages the renters you invite and approve, rather than listing your plane in a public peer-to-peer marketplace. You decide who is checked out on your aircraft, what their currency requirements are, and when they can book.",
  },
  {
    q: "Can I bill wet or dry?",
    a: "Yes. Each aircraft carries a wet or dry rate and bills by Hobbs or tach. Fuel is recorded at ramp-in.",
  },
  {
    q: "Can renters prepay?",
    a: "Yes. Put renters on an account they top up by card, with optional auto-refill, and you can stop someone booking or dispatching when their balance is too low.",
  },
  {
    q: "What does it cost?",
    a: `$${PRICE_PER_AIRCRAFT} per aircraft a month, with every renter included, after a ${TRIAL_DAYS}-day free trial.`,
  },
];

export default function AircraftRentalSoftwarePage() {
  return (
    <BuyerGuide
      path={PATH}
      crumb="Aircraft rental software"
      title="Aircraft rental software: checkouts, Hobbs billing and payments"
      lede={
        <p>
          Aircraft rental software runs the rental from booking to payment: only
          pilots you have checked out can book a given aircraft, the Hobbs or
          tach at ramp-in becomes the bill, and the money is collected without
          anyone at the desk chasing it. {SITE_NAME} does this whether you own
          one personal airplane you rent to approved pilots or run a rental
          line, FBO or flight school, at ${PRICE_PER_AIRCRAFT} per aircraft a
          month.
        </p>
      }
      cta={{ href: signupUrl("billing"), label: "Start free trial" }}
      secondary={{ href: "/features/billing", label: "Billing and payments" }}
      sections={[
        {
          id: "single-aircraft-owners",
          title: "Renting out one personal airplane",
          body: (
            <>
              <p>
                You do not need a flight school, a dispatcher or a fleet to run
                a clean rental operation. Choose <strong>I own an airplane</strong>{" "}
                during signup and {SITE_NAME} sets up a private-owner account
                without school clutter like training courses or instructor
                rosters. Add your Cessna, Piper or Cirrus, set wet or dry hourly
                rates (or $0 if you share the tail with co-owners), invite your
                approved pilots, and let them book from the iOS, Android or web
                apps while maintenance intervals and FAA ADs stay tracked in the
                same place.
              </p>
              <p>
                Step-by-step setup is in{" "}
                <GuideLink href="/docs/getting-started/set-up-a-privately-owned-airplane">
                  Set up a privately owned airplane
                </GuideLink>
                , and if you are still setting your hourly rate, run your
                numbers through the{" "}
                <GuideLink href="/aircraft/rental-rate-calculator">
                  aircraft rental rate calculator
                </GuideLink>
                .
              </p>
            </>
          ),
        },
        {
          id: "who-can-rent",
          title: "Who can rent which aircraft",
          body: (
            <p>
              Approve each renter on each aircraft after their checkout. A renter
              sees and books only the aircraft they are approved on, and
              currency is checked before the booking saves. Ground a renter and
              they cannot book at all until you lift it. Grounded aircraft and
              aircraft due an inspection come off the schedule by themselves.
            </p>
          ),
        },
        {
          id: "booking",
          title: "Booking a rental",
          body: (
            <p>
              Renters book from the iOS and Android apps or the web, inside the
              limits you set: how far ahead, how many bookings at once, and
              whether a booking needs staff approval first. A multi-day trip is
              one reservation that holds the aircraft for the whole trip. The{" "}
              <GuideLink href="/resources/aircraft-scheduling-software">aircraft scheduling software</GuideLink>{" "}
              page covers the schedule itself.
            </p>
          ),
        },
        {
          id: "billing",
          title: "Billing the rental from Hobbs or tach",
          body: (
            <>
              <p>
                Ramp the aircraft out and in with Hobbs, tach and fuel. The bill
                drafts from the wet or dry rate on the aircraft, plus instruction
                if an instructor flew. A weekend trip bills an overnight minimum
                per night if you set one, so an aircraft away for three days
                earns more than its 2.5 hours on the Hobbs. Two pilots sharing a
                rental can each be billed their part.
              </p>
              <p>
                Worked examples in{" "}
                <GuideLink href="/resources/overnight-and-multi-day-rentals">overnight and multi-day rentals</GuideLink>{" "}
                and{" "}
                <GuideLink href="/resources/split-billing-shared-flights">split billing for shared flights</GuideLink>
                .
              </p>
            </>
          ),
        },
        {
          id: "payment",
          title: "Getting paid",
          body: (
            <p>
              Choose per rental invoices, paid online by card or ACH, or an
              account each renter tops up, with cards on file, auto-refill and
              late fees. On accounts you can stop a renter booking or dispatching
              when their balance is too low. Paid invoices sync to{" "}
              <GuideLink href="/resources/quickbooks-integration">QuickBooks Online</GuideLink>
              .
            </p>
          ),
        },
        {
          id: "price",
          title: "What it costs",
          body: (
            <p>
              ${PRICE_PER_AIRCRAFT} per aircraft a month, with every renter,
              instructor and staff member included. One personal airplane is $
              {PRICE_PER_AIRCRAFT} a month; a three-aircraft rental line pays $
              {PRICE_PER_AIRCRAFT * 3} a month. The first {TRIAL_DAYS} days are
              free and need no card. Comparing products? See{" "}
              <GuideLink href="/compare/flight-circle">
                AerScheduler vs Flight Circle
              </GuideLink>
              ,{" "}
              <GuideLink href="/compare/coflyt">
                AerScheduler vs Coflyt
              </GuideLink>{" "}
              and{" "}
              <GuideLink href="/compare/aviatize">
                AerScheduler vs Aviatize
              </GuideLink>
              , or read the{" "}
              <GuideLink href="/resources/flight-school-scheduling-software">
                flight school scheduling software
              </GuideLink>{" "}
              buyer&apos;s guide.
            </p>
          ),
        },
      ]}
      faqs={FAQS}
    />
  );
}
