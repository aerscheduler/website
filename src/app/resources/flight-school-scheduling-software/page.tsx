import type { Metadata } from "next";
import { BuyerGuide, GuideLink, GuideTable, type GuideFaq } from "@/components/buyer-guide";
import { PRICE_PER_AIRCRAFT, signupUrl, SITE_NAME, TRIAL_DAYS, OG_DEFAULTS } from "@/lib/site";

/*
 * The page that owns "flight school scheduling software" (rewritten 2026-12-09
 * as a buyer's guide). The home page owns "flight school management software";
 * /product, /features and /resources were retitled the same day so none of them
 * competes for either phrase.
 *
 * Competitor prices below were rechecked on 2026-12-09 against each company's
 * own site: flightcircle.com/blog/docs/about-flight-circle/pricing ("$10 per
 * month, per aircraft or sim", unlimited users, 60-day trial on the home page);
 * flightschedulepro.com/pricing ("simple per aircraft pricing", "Reach Out for
 * Your Custom Quote"); talonsystems.com (every CTA is "Request a Demo"; a demo
 * "typically runs about 1.5 hours per system"); flightlogger.net/packages
 * ("customized quote based on your training volume"). Re-verify before changing
 * a figure, and say "not published" rather than guess one.
 */

const PATH = "/resources/flight-school-scheduling-software";
const CHECKED = "December 2026";

export const metadata: Metadata = {
  title: "Flight School Scheduling Software: A Buyer's Guide",
  description: `How to choose flight school scheduling software: what it should check before a booking saves, what the main products cost (published prices compared), how long setup takes, and what to ask in a trial.`,
  alternates: { canonical: PATH },
  openGraph: {
    ...OG_DEFAULTS,
    title: "Flight School Scheduling Software: A Buyer's Guide",
    description:
      "What to look for, what it costs across the main products, and how long setup takes.",
    url: PATH,
  },
};

const FAQS: GuideFaq[] = [
  {
    q: "What is flight school scheduling software?",
    a: "Software that books aircraft, instructors, simulators and rooms for a flight training operation, checks that each booking is legal and possible before it saves, and usually carries the flight on into dispatch, billing and maintenance.",
  },
  {
    q: "How much does flight school scheduling software cost?",
    a: `Published prices run from $10 per aircraft a month (Flight Circle) to $${PRICE_PER_AIRCRAFT} per aircraft a month with every module included (${SITE_NAME}). Flight Schedule Pro, Talon Systems and FlightLogger quote each school after a sales conversation and do not publish a figure.`,
  },
  {
    q: "Can I use Google Calendar to schedule a flight school?",
    a: "For two or three aircraft and a handful of members, a shared calendar works. It cannot stop a double booking, check that a student is current or that an aircraft is airworthy, or bill the flight, so most schools outgrow it once more than one person takes bookings.",
  },
  {
    q: "How long does it take to switch scheduling software?",
    a: "With a self-serve product you can add aircraft, invite people and book a flight in an afternoon, then run both systems side by side for a week or two. Demo-led products add the sales cycle and a configuration project before anyone books.",
  },
  {
    q: "Do students need an app to book?",
    a: "They need something they will open on a phone. Native iOS and Android apps send push notifications and stay signed in; a home-screen web app is a website and behaves like one. Ask which one you are getting.",
  },
];

export default function SchedulingSoftwareGuidePage() {
  return (
    <BuyerGuide
      path={PATH}
      crumb="Scheduling software"
      title="Flight school scheduling software: a buyer's guide"
      lede={
        <p>
          Flight school scheduling software decides who flies which aircraft,
          with which instructor, and when. This guide covers what it should check
          before a booking saves, what the main products cost, how long setup
          takes, and the questions worth asking in a trial. It is written by{" "}
          {SITE_NAME}, so where we describe our own product we say so.
        </p>
      }
      cta={{ href: signupUrl("scheduling"), label: "Start free trial" }}
      secondary={{ href: "/features/scheduling", label: "Scheduling features" }}
      sections={[
        {
          id: "what-it-does",
          title: "What flight school scheduling software does",
          body: (
            <>
              <p>
                At its simplest it is a calendar with aircraft for rows. What
                separates scheduling software built for flight training from a
                shared calendar is what happens before and after the booking.
                Before: the software checks that the aircraft, the instructor and
                the student are all free at once, that the student is current and
                checked out on that aircraft, and that the aircraft is not
                grounded or overdue an inspection. After: the flight is
                dispatched, flown, closed out with Hobbs or tach, and billed.
              </p>
              <p>
                A school with two aircraft and one instructor can hold most of
                that in someone&apos;s head. At five aircraft, three instructors
                and forty students, the checks either live in the software or
                they live in a dispatcher who is having a bad day.
              </p>
            </>
          ),
        },
        {
          id: "what-to-look-for",
          title: "What to look for in flight school scheduling software",
          body: (
            <>
              <h3 className="font-semibold text-foreground">
                Times that work for the aircraft, the instructor and the student together
              </h3>
              <p>
                The most common scheduling failure is a booking that fits the
                aircraft but not the instructor, or the instructor but not the
                student. Good software only offers the times when all three are
                free, so the person booking never has to cross-check three
                calendars. Ask whether instructor availability is part of the
                search or only a warning after you pick a time.
              </p>
              <h3 className="font-semibold text-foreground">Rules checked before the booking saves</h3>
              <p>
                Currency, aircraft checkouts, grounded aircraft and inspections
                that have come due should block the booking, not show up as a
                note the dispatcher has to notice. The test is simple: ground an
                aircraft in the trial and try to book it as a student.
              </p>
              <h3 className="font-semibold text-foreground">Self-booking for students and renters, inside your rules</h3>
              <p>
                Every booking the front desk takes by phone is time nobody is
                paid for. Students and renters should book themselves, with
                limits you set: how far ahead, how many bookings at once, which
                aircraft each person is approved on, and whether some bookings
                need a staff member to approve them first.
              </p>
              <h3 className="font-semibold text-foreground">A board the desk can dispatch from</h3>
              <p>
                The front desk needs a day view of every aircraft, simulator and
                room, updated the moment anyone books, moves or cancels. A board
                that needs a refresh is how two people end up promised the same
                airplane.
              </p>
              <h3 className="font-semibold text-foreground">Close-out that bills the flight</h3>
              <p>
                When the aircraft comes back, the Hobbs or tach reading should
                turn into a bill using the rates already on the aircraft and the
                instructor. If the scheduling product hands off to a separate
                billing tool, someone retypes every flight, and that is where
                hours go missing.
              </p>
              <h3 className="font-semibold text-foreground">Phone apps people will actually open</h3>
              <p>
                Instructors and students live on their phones. Native iOS and
                Android apps send push notifications when a booking changes and
                stay signed in. A web app saved to the home screen is cheaper to
                build and works, but it behaves like a website.
              </p>
              <h3 className="font-semibold text-foreground">Maintenance on the same record</h3>
              <p>
                An aircraft that comes due for its 100-hour should come off the
                schedule by itself. That only happens when inspections and
                squawks live in the same system as the bookings.
              </p>
              <h3 className="font-semibold text-foreground">A price you can predict</h3>
              <p>
                Per-aircraft pricing tracks the size of your fleet. Per-student
                or per-flight pricing goes up as the school grows, which is the
                opposite of what you want from a fixed cost. Ask what is
                included and what is an add-on module.
              </p>
            </>
          ),
        },
        {
          id: "cost",
          title: "What flight school scheduling software costs",
          body: (
            <>
              <p>
                Prices below are what each company publishes on its own site.
                Where a company quotes privately, we say so rather than guess.
              </p>
              <GuideTable
                head={["Product", "Published price", "How you start"]}
                rows={[
                  [
                    SITE_NAME,
                    `$${PRICE_PER_AIRCRAFT} per aircraft a month. Unlimited users; simulators and classrooms free; every module included.`,
                    `Self-serve signup, ${TRIAL_DAYS}-day trial, no card.`,
                  ],
                  [
                    <GuideLink key="fc" href="/compare/flight-circle">Flight Circle</GuideLink>,
                    "$10 per aircraft or simulator a month. Unlimited users.",
                    "Self-serve signup, 60-day trial.",
                  ],
                  [
                    <GuideLink key="fsp" href="/compare/flight-schedule-pro">Flight Schedule Pro</GuideLink>,
                    "Not published. Per-aircraft pricing by custom quote.",
                    "Request a demo or a quote.",
                  ],
                  [
                    <GuideLink key="talon" href="/compare/talon-systems">Talon Systems (ETA)</GuideLink>,
                    "Not published.",
                    "Request a demo. Demos run about 1.5 hours per system.",
                  ],
                  [
                    <GuideLink key="fl" href="/compare/flightlogger">FlightLogger</GuideLink>,
                    "Not published. Quoted on training volume.",
                    "Book a demo.",
                  ],
                ]}
                caption={`Checked against each company's website in ${CHECKED}. Prices change; confirm with the vendor before you decide.`}
              />
              <p>
                For a sense of scale: a school with six aircraft pays $
                {PRICE_PER_AIRCRAFT * 6} a month on {SITE_NAME} and $60 a month on
                Flight Circle, with every user included on both. Price is not the
                only difference; the{" "}
                <GuideLink href="/compare/flight-circle">Flight Circle comparison</GuideLink>{" "}
                sets out the rest. If you are comparing a quoted product, ask for
                the price at your current fleet size and at the size you expect
                in two years.
              </p>
            </>
          ),
        },
        {
          id: "setup",
          title: "How long setup takes",
          body: (
            <>
              <p>
                There are two ways these products are sold. Self-serve products
                let you sign up, add aircraft and invite people the same day, and
                you judge the software on your own fleet. Demo-led products start
                with a sales call, then a demo, then a quote, then a
                configuration project with the vendor. The second route suits a
                university or a large academy with procurement rules. For an
                independent school, it mostly adds weeks.
              </p>
              <p>
                Whichever you choose, the move itself looks the same: load the
                fleet with its rates, invite instructors, students and renters,
                book real flights in the new system while the old one is still
                running, and cut over once a week of flights has closed out and
                billed correctly.
              </p>
            </>
          ),
        },
        {
          id: "trial-questions",
          title: "Questions to ask in a trial or demo",
          body: (
            <ol className="list-decimal space-y-2 pl-5">
              <li>As a student, can I book a time when my instructor is busy?</li>
              <li>If I ground an aircraft, what happens to the bookings already on it?</li>
              <li>Does a lapsed currency or missing checkout block the booking or only warn?</li>
              <li>When I close out a flight, what do I retype to bill it?</li>
              <li>Is the phone app native, and does it send push notifications?</li>
              <li>What does it cost at my fleet size today, and at twice that?</li>
              <li>Which features are add-on modules?</li>
              <li>Can I export my data if I leave?</li>
            </ol>
          ),
        },
        {
          id: "aerscheduler",
          title: `Where ${SITE_NAME} fits`,
          body: (
            <>
              <p>
                {SITE_NAME} is built for independent flight schools, flying clubs
                and rental operations in the United States. When anyone books,
                only the times when the aircraft, instructor and student are all
                free are offered; currency, checkouts and grounded aircraft are
                checked before the booking saves; and every screen updates the
                moment a booking moves. Students, renters and instructors book
                from native iOS and Android apps. Close-out drafts the bill from
                Hobbs or tach, and inspections that come due take the aircraft
                off the schedule.
              </p>
              <p>
                It is ${PRICE_PER_AIRCRAFT} per aircraft a month with every user
                and module included, and you can set it up yourself today. It is
                not built for EASA training organisations or for corporate flight
                departments, and if price is your only test, Flight Circle is
                cheaper.
              </p>
              <p>
                More on the{" "}
                <GuideLink href="/">flight school management software</GuideLink>{" "}
                as a whole, or for other operations:{" "}
                <GuideLink href="/resources/aircraft-scheduling-software">aircraft scheduling software</GuideLink>{" "}
                for rental and FBO fleets,{" "}
                <GuideLink href="/resources/flying-club-scheduling-software">flying club scheduling software</GuideLink>
                , and{" "}
                <GuideLink href="/resources/aircraft-rental-software">aircraft rental software</GuideLink>.
              </p>
            </>
          ),
        },
      ]}
      faqs={FAQS}
    />
  );
}
