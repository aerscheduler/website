/**
 * The help documentation registry.
 *
 * Structure lives here; prose lives in `src/content/docs/<section>/<slug>.mdx`.
 * Splitting them that way is what makes the sticky nav, the breadcrumbs, the
 * sitemap, the prev/next links, and the JSON-LD impossible to drift from each
 * other: they all read this one array, and `scripts/check-docs.mjs` fails the
 * build if an entry has no MDX file or an MDX file has no entry.
 *
 * These pages are a THIRD kind of page, distinct from the two the marketing
 * site already has, and the distinction is deliberate:
 *
 *   /features/[slug]   commercial intent  "flight school scheduling software"
 *   /resources/[slug]  informational      "what training records must I keep"
 *   /docs/[section]    support intent     "how do I enroll a student in a course"
 *
 * They do not compete for the same queries, so they do not cannibalise each
 * other. A docs page answers "how do I do this in AerScheduler", always names
 * the real screen and the real button, and never sells.
 */

export type DocKind = "overview" | "task" | "reference" | "troubleshooting";

export type DocAudience =
  | "Owners"
  | "Admins"
  | "Dispatchers"
  | "Instructors"
  | "Students"
  | "Renters"
  | "Technicians"
  /** Owners of an aircraft in a maintenance shop, signed in from outside the organization. */
  | "Aircraft owners";

export type DocArticle = {
  slug: string;
  title: string;
  /** Shown under the title, in the nav tooltip, and as the meta description seed. */
  description: string;
  kind: DocKind;
  audience: DocAudience[];
  /** The search query this page should win. Feeds keywords, not copy. */
  seoQuery?: string;
  keywords?: string[];
  /**
   * Rendered at the foot of the article AND emitted as FAQPage JSON-LD.
   * Kept out of the MDX so the structured data cannot disagree with the prose.
   */
  faqs?: { q: string; a: string }[];
  /** Hrefs of related pages anywhere on the site (docs, resources, or features). */
  related?: string[];
};

export type DocSection = {
  slug: string;
  title: string;
  navLabel: string;
  /** One sentence for the docs hub card and the section hero. */
  blurb: string;
  /** Longer orientation paragraph for the section landing page. */
  intro: string;
  /** lucide-react icon name, resolved in the hub. */
  icon: "Compass" | "CalendarDays" | "CreditCard" | "Wrench" | "GraduationCap" | "BarChart3";
  articles: DocArticle[];
};

export const DOC_SECTIONS: DocSection[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    navLabel: "Getting started",
    blurb: "Set the school up, get everyone in, and learn the vocabulary.",
    intro:
      "The first week: what AerScheduler is, how to get your fleet and people in, what each role can do, and where everything lives.",
    icon: "Compass",
    articles: [
      {
        slug: "what-is-aerscheduler",
        title: "What AerScheduler is",
        description:
          "The three things everything else hangs off, and how the web console and the mobile app divide the work.",
        kind: "overview",
        audience: ["Owners", "Admins"],
        seoQuery: "what is AerScheduler",
      },
      {
        slug: "set-up-your-school",
        title: "Set up your school on day one",
        description:
          "The wizard (operation, first aircraft, first booking, and optional billing), what you want working first, then the dashboard checklist that tells you what is still missing.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "flight school software setup first day",
      },
      {
        slug: "set-up-a-privately-owned-airplane",
        title: "Set up a privately owned airplane",
        description:
          "Choose I own an airplane, name the hangar, pick the home airport, add the tail. You get owner, admin and renter, not student, and the rate can stay at zero.",
        kind: "task",
        audience: ["Owners"],
        seoQuery: "schedule a privately owned airplane AerScheduler",
        faqs: [
          {
            q: "Will the booking form ask me which student I am?",
            a: "No. That happened when every founder was also given the student role. A private-owner signup now gets renter instead, so you book the airplane as yourself.",
          },
          {
            q: "Do I have to enter an hourly rate?",
            a: "No. Leave it at zero if you do not bill hours. You can fill it in later on Aircraft.",
          },
        ],
      },
      {
        slug: "set-up-a-maintenance-shop",
        title: "Set up a maintenance shop",
        description:
          "Already on AerScheduler: set your shop rates, sales tax and technicians, then open a job on a customer's aircraft. New: choose I run a maintenance shop at signup, set your rates, add the aircraft with its owner, and open its first work order.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "aircraft maintenance shop software setup",
        faqs: [
          {
            q: "Do customer aircraft count toward what I pay?",
            a: "No. A customer's aircraft is never counted on your plan. Only aircraft your organization operates itself are.",
          },
          {
            q: "Why am I a technician and not an instructor?",
            a: "Only people with the technician role can be put on a work order or a labor line. A shop signup gets it so you can assign your first job to yourself. Instructor is not given, because a shop teaches nobody.",
          },
          {
            q: "Does the owner hear from AerScheduler when I add them?",
            a: "Not when you add them. Once there is a job on their aircraft, they get a short email when it is booked in, when it arrives and when it is ready, plus the findings you send them to approve and the invoice. An owner who has not signed up gets these at the email you recorded.",
          },
        ],
      },
      {
        slug: "roles-and-permissions",
        title: "Roles, and what each one can do",
        description:
          "Owner, admin, dispatcher, instructor, student, renter and technician. One person can hold several, and the roles decide what they see, what they can book, and whose money they can look at.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "flight school software user roles permissions",
      },
      {
        slug: "permissions-and-grants",
        title: "Give one person an extra permission",
        description:
          "Roles say what somebody is to your school. Permissions say what they may do. Give a bookkeeper the invoice list without making them an admin, or let one instructor bill their own ground time, from that person's record.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "flight school software give staff member permission without admin",
        faqs: [
          {
            q: "Do I have to give everybody permissions now?",
            a: "No. Every role already carries the permissions it has always had, so a school that never opens this screen behaves exactly as it did before. Permissions only ever add.",
          },
          {
            q: "Can I use a permission to take something away?",
            a: "No, they only widen. If somebody can do something because of a role they hold, the switch for it is shown on and locked. To take it away, remove the role in Edit roles.",
          },
          {
            q: "Should a treasurer be a new role?",
            a: "No. Give them See invoices and balances, See revenue reports and Raise an invoice, and leave them off admin. That is the whole point of permissions: a job title becomes a set of switches rather than a new kind of person.",
          },
        ],
      },
      {
        slug: "invite-people",
        title: "Invite people to your school",
        description:
          "Email an invitation with roles already attached, or share your join code and approve the requests as they arrive.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "invite students and instructors to flight school software",
      },
      {
        slug: "join-a-school",
        title: "Join a school with a code",
        description:
          "What to do with the code or the invitation email you were sent, and what happens if your school has to approve you first.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors", "Technicians"],
        seoQuery: "join flight school with a code AerScheduler",
      },
      {
        slug: "add-an-aircraft",
        title: "Add an aircraft",
        description:
          "Tail, make, model, year, category and class, meters, rates and a home base. Get the rates and meters right now, because billing and maintenance both read them.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "add an aircraft to flight school scheduling software",
      },
      {
        slug: "aircraft-categories-and-meters",
        title: "Categories, classes and meters",
        description:
          "What each field on an aircraft means: category and class in the same words a certificate uses, and which meters the aircraft has. Meters decide whether its flights are invoiced automatically.",
        kind: "reference",
        audience: ["Owners", "Admins"],
        seoQuery: "flight school software helicopter glider category class",
      },
      {
        slug: "add-a-simulator-or-classroom",
        title: "Add a simulator or a classroom",
        description:
          "Simulators and rooms are bookable resources like aircraft, and they are free on your bill. Only aircraft count toward what you pay.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "add a simulator or classroom to flight school software",
      },
      {
        slug: "approve-a-member-on-an-aircraft",
        title: "Check someone out on an aircraft",
        description:
          "Approve a student or renter from the aircraft or from their profile. With the approved-resources rule on, that checkout is also what lets them book it.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "how to approve a student or renter on an aircraft flight school",
        faqs: [
          {
            q: "Approve members only lists renters. Where are the students?",
            a: "The sheet lists students and renters. If someone is missing, they do not have either role yet. Grant one from People → their ⋯ menu → Edit roles. Instructors are left off on purpose, they are never held to the approved list.",
          },
          {
            q: "Can I approve someone from their profile?",
            a: "Yes. Open People → the person → Compliance. The Approved aircraft card has a switch per tail. That is the same checkout as Aircraft → Approve members.",
          },
          {
            q: "Is this people groups?",
            a: "No. Groups (Settings → School → Groups) scope currency rules such as medicals and flight reviews. Checkouts are per person, per tail.",
          },
        ],
      },
      {
        slug: "ground-archive-or-remove-a-member",
        title: "Ground, archive or remove a member",
        description:
          "Three different things that all look like taking somebody off the roster. Grounding stops them flying and emails them, archiving just tidies the list, and removing is permanent.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "ground a pilot or remove a member flight school software",
      },
      {
        slug: "member-documents",
        title: "Track medicals, certificates and other documents",
        description:
          "Set the document types your school requires, upload on somebody's behalf, and get told before one expires.",
        kind: "task",
        audience: ["Owners", "Admins", "Instructors", "Students", "Renters"],
        seoQuery: "track pilot medical certificate expiry flight school",
      },
      {
        slug: "notifications-and-emails",
        title: "Choose which emails and push alerts you get",
        description:
          "Notifications come by email and push to the iOS and Android apps, grouped by category so you can turn off the ones you do not need without losing the ones you do.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "turn off flight school software email notifications",
      },
      {
        slug: "whats-new",
        title: "See what's new in AerScheduler",
        description:
          "New features show up as a What's new card in the console's left rail and on Home in the app, chosen for your roles. Open it for the whole story, or close it and it stays closed on every device.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "AerScheduler new features",
      },
      {
        slug: "messages",
        title: "Message people in your organization",
        description:
          "Message anyone in your organization one to one, start a group, or talk on a booking. Type @ to point at a person, an aircraft, a booking or a work order, and each reader sees only what they are allowed to open.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "message instructor in flight school app",
        faqs: [
          {
            q: "Can an admin read my direct messages?",
            a: "No. A direct message or a group is read only by the people in it, admins and owners included. A conversation on a booking is different: everyone on the booking and your organization's staff (owners, admins and dispatchers) can read it.",
          },
          {
            q: "Why does a mention show as \"a work order\" instead of a link?",
            a: "Each person sees a mention only if they could open that record themselves. A student who is mentioned alongside a work order sees the words \"a work order\", because students cannot open work orders.",
          },
          {
            q: "Can I turn off message notifications?",
            a: "Yes. Messages has its own row under Push and under Email in your notification settings. Push is on and email is off to start. Email is one roundup of what you have not read after 15 minutes, never an email per message. To quiet one busy conversation instead, open it and choose Mute.",
          },
          {
            q: "Can I delete a message?",
            a: "You can delete your own messages, and they disappear for everyone right away. In the console you can also edit a message for 15 minutes after you send it.",
          },
          {
            q: "Can people tell when I have read their message?",
            a: "Yes. Under somebody's newest message they see Seen once you have read it, and in a group who has read it. A reaction never sends a notification, so reacting is a quiet way to say you saw it.",
          },
        ],
      },
      {
        slug: "find-anything",
        title: "Find anything with search",
        description:
          "One search box reaches people, aircraft, bookings and pages. What it returns depends on your role, so two people searching the same word see different things.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "search in AerScheduler",
      },
      {
        slug: "your-profile-and-time-zone",
        title: "Your profile, photo, appearance, PIN and time zone",
        description:
          "Your details and profile photo, light or dark appearance, the PIN you sign close-outs with, and why the schedule shows airport time rather than the time on your phone.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "set dark mode PIN and time zone AerScheduler",
      },
      {
        slug: "switch-between-schools",
        title: "Fly at more than one school",
        description:
          "One login can belong to several organizations. The switcher changes everything on screen, including which roles you hold.",
        kind: "task",
        audience: ["Instructors", "Students", "Renters"],
        seoQuery: "one account multiple flight schools",
      },
      {
        slug: "the-mobile-app",
        title: "What the mobile app does",
        description:
          "The app is built for pilots away from a desk. It does some things the console cannot, and the console does a great deal the app does not.",
        kind: "reference",
        audience: ["Owners", "Admins", "Instructors", "Students", "Renters"],
        seoQuery: "AerScheduler iPhone app features",
      },
      {
        slug: "post-an-announcement",
        title: "Post an announcement",
        description:
          "Owners and admins post a school notice from Operations → Announcements. Members see it on Home until they tap Got it, then find it again on the announcements page.",
        kind: "task",
        audience: ["Owners", "Admins", "Instructors", "Students", "Renters"],
        seoQuery: "post flight school announcement AerScheduler",
        faqs: [
          {
            q: "How do I hide an announcement from Home?",
            a: "Tap Got it on the notice. It leaves Home for you only. The school still has it on Operations → Announcements, and in the app under Announcements, until an admin deletes it or it expires.",
          },
          {
            q: "Does Got it delete the announcement for everyone?",
            a: "No. Got it is only for you. Other members still see it on Home until they mark it themselves. Deleting from the board removes it for the whole school.",
          },
        ],
      },
      {
        slug: "delete-your-school",
        title: "Delete your school (30-day countdown)",
        description:
          "An owner schedules permanent deletion from Settings → Security. The school stays for 30 days, every admin and owner is notified, and any of them can cancel before the date.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "delete flight school AerScheduler organization",
        faqs: [
          {
            q: "Is deleting a school immediate?",
            a: "No. Scheduling deletion starts a 30-day countdown. The school keeps working until that date, and any admin or owner can cancel from Settings → Security.",
          },
          {
            q: "Who is told when a school is scheduled for deletion?",
            a: "Every admin and owner gets an email and an in-app notification with the deletion date and a link back to Settings.",
          },
          {
            q: "Who can cancel a scheduled deletion?",
            a: "Any admin or owner. Cancelling clears the countdown. Nothing has been removed yet.",
          },
          {
            q: "Why won't it let me schedule deletion?",
            a: "Every invoice for the school must be settled first. The server refuses while anything is unpaid.",
          },
        ],
      },
      {
        slug: "settings-reference",
        title: "Every setting, and what it changes",
        description:
          "A map of the Settings screen: what lives on each tab, who can open it, and which other part of the product each setting affects.",
        kind: "reference",
        audience: ["Owners", "Admins"],
        seoQuery: "AerScheduler settings reference",
      },
    ],
  },
  {
    slug: "scheduling",
    title: "Scheduling and dispatch",
    navLabel: "Scheduling",
    blurb: "Book, move, cancel and close out flights, for the front desk and for members.",
    intro:
      "The dispatch board, the booking form behind it, and the self-serve version members use. Everything from putting a flight on the schedule to closing it out and handing it to billing.",
    icon: "CalendarDays",
    articles: [
      {
        slug: "how-scheduling-works",
        title: "How scheduling works in AerScheduler",
        description:
          "The dispatch board, the five ways to look at it, and the life of a booking from booked through ramp out, ramp in, sign-off and invoice. Read this first if the rest of the section assumes something you have not seen yet.",
        kind: "overview",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "how does the AerScheduler dispatch board work",
      },
      {
        slug: "sync-your-personal-calendar",
        title: "Sync flights to Google, Apple Calendar or Outlook",
        description:
          "Connect Google Calendar for a live push, or subscribe with a private ICS link for Apple Calendar and Outlook. One-way from AerScheduler into your calendar.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "sync AerScheduler to Google Apple Outlook calendar",
        faqs: [
          {
            q: "Does AerScheduler sync both ways with Google Calendar?",
            a: "No. Flights go from AerScheduler into your calendar. Editing or deleting an event in Google, Apple Calendar or Outlook does not change the booking in AerScheduler.",
          },
          {
            q: "What if someone gets my subscription link?",
            a: "They can see your upcoming flights. Open Profile → Calendar (or Settings → Calendars in the app) and regenerate the link. The old one stops working.",
          },
        ],
      },
      {
        slug: "reservation-types",
        title: "Which reservation type should I use?",
        description:
          "Dual, solo, shared flight, rental, guest, ground, sim and maintenance. The type decides what resource is booked, who may be on it, how many, and who gets the invoice, so picking the wrong one is the most common reason a booking is refused.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "difference between dual solo and shared flight reservation",
      },
      {
        slug: "book-a-reservation",
        title: "Book a reservation from the dispatch board",
        description:
          "How the front desk books a flight, a lesson, a sim session or a room for somebody else, and what happens the moment you press Book reservation.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers"],
        seoQuery: "how to book a flight for a student",
      },
      {
        slug: "book-a-solo-flight",
        title: "Book your own flight or lesson",
        description:
          "Pick Solo, choose the aircraft, then pick a start time from the list. Only times when you and the aircraft are both free are offered.",
        kind: "task",
        audience: ["Students", "Instructors"],
        seoQuery: "book a solo flight in AerScheduler",
      },
      {
        slug: "set-up-a-repeating-booking",
        title: "Set up a lesson that repeats every week",
        description:
          "A repeat creates a real, separate booking for every date, so each one can be ramped, reviewed and invoiced on its own. Every repeat has an end, and if one date conflicts none of them are booked.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "how to schedule a recurring weekly flight lesson",
      },
      {
        slug: "overnight-and-multi-day-trips",
        title: "Book a trip that keeps the aircraft overnight",
        description:
          "Multi-day bookings are off until an admin turns them on, and they cannot be turned on until the school has a time zone, because the number of nights decides the bill.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Renters", "Instructors"],
        seoQuery: "book an aircraft overnight multi day rental",
      },
      {
        slug: "reschedule-a-booking",
        title: "Move a booking to a new time or a different aircraft",
        description:
          "Three ways to move a booking: edit it, drag it on the board, or nudge it with the arrow keys. Dragging up or down on the day board swaps the aircraft.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "how to reschedule a flight booking",
      },
      {
        slug: "change-or-cancel-your-booking",
        title: "Change or cancel your booking",
        description:
          "Open the booking and press Edit reservation. On the web, cancelling is limited to staff, technicians, and the instructor on the flight, so students and renters cancel from the iOS app or ask the front desk.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors", "Technicians"],
        seoQuery: "cancel a flight reservation in AerScheduler",
      },
      {
        slug: "cancel-a-reservation",
        title: "Cancel a booking and record why",
        description:
          "Cancelling needs a reason type and a short note, both required, because that is what the cancellation report counts. A no-show is recorded by cancelling with the No-show reason after the start time.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "how to cancel a reservation and record a no show",
      },
      {
        slug: "booking-approval-requests",
        title: "Require approval before members book",
        description:
          "Students, renters, or instructors in selected roles or groups submit booking requests. Staff approve or decline from the calendar or Home, and approval creates the reservation. Undecided requests expire when the requested time passes.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Students", "Renters", "Instructors"],
        seoQuery: "require approval before students book flight school scheduling",
        faqs: [
          {
            q: "Can dispatchers still book walk-ups without a request?",
            a: "Yes. Owners, admins, and dispatchers book directly on the calendar. Approval only gates members booking themselves when your policy says so.",
          },
          {
            q: "Do booking requests skip calendar rules like minimum notice?",
            a: "Members must pick a valid slot when they submit. At approval time, desk staff can bypass minimum notice and horizon, but conflicts, grounding, and the rest of the booking checks still apply.",
          },
          {
            q: "What happens if nobody approves before the flight time?",
            a: "When the requested end time passes, the request is marked Expired, the member is notified, and it drops off the pending queue.",
          },
          {
            q: "Where do members see their pending requests?",
            a: "On the web, open You → Schedule → Requests. In the mobile app, open Booking requests. Staff open Calendar → Booking requests, or tap Booking requests on Home when Needs you shows a count.",
          },
        ],
      },
      {
        slug: "public-booking-requests",
        title: "Let guests request a discovery flight without an account",
        description:
          "Turn on public booking under Settings → Booking links, configure each public page under More → Booking links, and approve guest requests from the same Booking requests queue. Guests confirm by email first. Members keep booking as they do today.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers"],
        seoQuery: "public discovery flight booking link flight school",
        faqs: [
          {
            q: "Do I have to create an offering before guests can request a flight?",
            a: "No. Every school starts with a Discovery flight offering. Open More → Booking links, add aircraft if the list is empty, turn on Allow public requests under Settings → Booking links, and share the link. You can edit, pause, or add more offerings.",
          },
          {
            q: "Does this replace Solo, Dual, and the other booking types for members?",
            a: "No. Members still book the way they always have. Offerings and public links are for guests who do not have an account.",
          },
          {
            q: "Does submitting a request hold the aircraft?",
            a: "Only when the offering lets the guest pick an aircraft. That tail is held until the request expires, is declined, or you approve it, and it shows on the Calendar. Without pick-aircraft, the desk assigns a plane at approval. Unlabeled times are not reserved one-for-one; once as many pending requests as free tails cover a slot, guests stop seeing it.",
          },
          {
            q: "Why is phone required on the guest form?",
            a: "So the front desk can call about the request. Expired, declined, and cancelled public requests that never became a reservation have the guest's name, email, phone, and notes removed.",
          },
          {
            q: "When does the front desk see a guest request?",
            a: "After the guest confirms the email link. Unconfirmed requests stay off the pending queue and expire after 24 hours.",
          },
          {
            q: "Can I invite a public guest as a student or renter?",
            a: "Yes, after you approve the request. Calendar → Booking requests keeps approved public guests for 30 days with Invite as student and Invite as renter. That sends a normal invitation to the email they used.",
          },
          {
            q: "Can the public page charge a discovery price?",
            a: "Yes, by using the same Charge a package price when booked style as a calendar booking. Set it on the offering. It is not a separate checkout only for /book, and it is not a percentage deposit.",
          },
          {
            q: "Can I embed the request page on our school website?",
            a: "Yes. Add your site under Websites that may embed on Settings → Booking links, then use Copy embed code or Copy modal embed from the offering menu on More → Booking links. Open the public link from that menu to see the same page guests get. List both www.yourschool.com and yourschool.com if both serve the site. An empty list keeps the share link only. If a CMS embed block strips scripts, paste into an HTML block or use the public link. The embed does not set AerScheduler analytics or advertising cookies, and it does not show a cookie banner. Guests still confirm by email, and the desk still approves. This is not instant booking.",
          },
          {
            q: "How do I see what guests will see before I share the link?",
            a: "On More → Booking links, open the offering menu and choose Open public link. That is the same page guests get. You can also copy the link and paste it into a new tab. Turn on Allow public requests first under Settings → Booking links.",
          },
        ],
        related: [
          "/docs/scheduling/booking-approval-requests",
          "/docs/scheduling/booking-rules-and-settings",
          "/docs/scheduling/calendar-visibility",
          "/docs/billing/charge-a-package-price-when-booked",
        ],
      },
      {
        slug: "calendar-visibility",
        title: "How much of the schedule guests and members see",
        description:
          "Calendar visibility under Booking links sets how much of the schedule each audience sees when picking a time. It does not change the staff Calendar. Open slots only is the usual guest setting.",
        kind: "reference",
        audience: ["Owners", "Admins"],
        seoQuery: "calendar visibility public booking guests see schedule flight school",
        faqs: [
          {
            q: "Does this hide names on the staff Calendar?",
            a: "No. Owners, admins, and dispatchers always see the full board. These dropdowns only apply when someone is picking a time on a public /book page or an offering.",
          },
          {
            q: "What should guests be set to?",
            a: "Open slots only. They see times they can request, not who is already flying. Occupied times are omitted rather than shown as a named flight.",
          },
          {
            q: "Why do Open slots only and Blocked, no names look the same on the public page?",
            a: "The public page lists open start times. Occupied times are left off either way, so guests do not see a named busy block. If the offering lets them pick an aircraft, those free times include the tail even on Open slots only.",
          },
        ],
        related: [
          "/docs/scheduling/public-booking-requests",
          "/docs/scheduling/who-can-do-what-on-the-schedule",
        ],
      },
      {
        slug: "standby-and-slot-offers",
        title: "Standby and suggested slots",
        description:
          "Get offered a cancelled slot: stand by for a booking, set standing preferences or an open window, or be suggested a slot that fits how you fly. Accept the time-limited offer to book it. The desk can offer canceled slots and withdraw pending offers.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors", "Owners", "Admins", "Dispatchers"],
        seoQuery: "how standby and suggested slot offers work in AerScheduler",
        keywords: [
          "standby",
          "suggested slots",
          "suggested for you",
          "stop suggesting slots",
          "slot offers",
          "first dibs",
          "cancelled slot",
          "waitlist",
          "standing preference",
          "open window",
        ],
        faqs: [
          {
            q: "Does AerScheduler rebook me automatically when a slot opens?",
            a: "No. You get a time-limited offer to accept. Decline or expiry can move the offer to the next eligible member.",
          },
          {
            q: "Can I accept or decline from the iPhone notification?",
            a: "Yes. Offer pushes include Accept, Decline, and View. Pull down the banner or open Notification Center to use them. Turn on Offers and standby under push notification settings.",
          },
          {
            q: "Where do I set days and types I want, not just one booking?",
            a: "On the web, open You → Profile → Standby. On iOS, open Settings → Standby. You can also reach it from Schedule → Offers → Manage standby. If your school requires checkouts, the aircraft list is limited to what you are approved on.",
          },
          {
            q: "Why did I not get an offer for a dual I was standing by for?",
            a: "Eligibility still applies. Your roles, checkouts, grounding, and schedule clashes filter candidates. On duals the instructor must confirm first. A renter-only account will not receive a dual offer. Slots that start in under 30 minutes are not offered by default.",
          },
          {
            q: "Why was I offered a slot I never stood by for?",
            a: "When nobody on standby can take a cancelled slot, AerScheduler suggests it to up to three members whose flying fits it best: the same aircraft, instructor, weekday and time. The first to accept books it. The offer is marked Suggested for you and says why. You get at most 3 a week.",
          },
          {
            q: "How do I stop suggested slots?",
            a: "Press Stop suggesting slots on any suggested offer, or turn off Suggest open slots to me on the Standby screen. Offers for slots you stand by for yourself keep coming.",
          },
        ],
      },
      {
        slug: "ramp-out-and-ramp-in",
        title: "Ramp out and ramp in a flight",
        description:
          "Ramp out records the departure Hobbs and tach and takes the aircraft off the line. Ramp in records the return readings, puts it back, and moves the booking to Awaiting review. These two steps are what turn a plan into a billable flight.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "how to record hobbs and tach time on a flight",
      },
      {
        slug: "sign-off-with-your-pin",
        title: "Sign off a flight with your PIN",
        description:
          "Every pilot on a booking confirms the close-out with their own four character PIN. The invoice is raised automatically when the last person signs off, so a flight nobody signs off is a flight nobody is billed for.",
        kind: "task",
        audience: ["Instructors", "Students", "Renters"],
        seoQuery: "confirmation PIN sign off flight reservation",
      },
      {
        slug: "auto-ground-incomplete-flights",
        title: "Automatically ground pilots for incomplete flights",
        description:
          "Turn on automatic grounding so students and renters with an unclosed or unsigned flight cannot book another aircraft until close-out is completed. Instructors and manual groundings are never affected.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Students", "Renters"],
        seoQuery: "automatically ground students with incomplete flight close out",
        keywords: [
          "auto ground",
          "incomplete flight",
          "grounding",
          "awaiting sign-off",
          "awaiting close-out",
          "unclosed flight",
        ],
        faqs: [
          {
            q: "Does this ever ground instructors?",
            a: "No. Only students and renters seated on an incomplete reservation are grounded by this rule. An instructor flying dual with a student is never grounded, even if the instructor has not signed off yet.",
          },
          {
            q: "What if a pilot was already grounded manually or for unpaid invoices?",
            a: "Manual groundings and unpaid-invoice groundings are preserved. Automatic grounding only applies when a member is not already grounded, and automatic release only clears the incomplete-flight reason. When that restriction clears, AerScheduler re-checks your unpaid-invoice threshold so overdue accounts stay grounded.",
          },
          {
            q: "Does this block a grounded pilot from ground school or simulator sessions?",
            a: "No. Member grounding only blocks aircraft bookings. A grounded student or renter can still be scheduled for classroom ground lessons, simulator sessions, or bookings with no resource.",
          },
          {
            q: "What happens if we turn the setting off?",
            a: "Turning off Ground students and renters for incomplete flights immediately lifts the incomplete-flight restriction for every member grounded by it. Manual groundings stay untouched, and unpaid-invoice thresholds are re-checked for each released member.",
          },
          {
            q: "What if a flight was scrubbed with zero Hobbs time and the pilot is no longer around to sign off?",
            a: "An owner, admin, or dispatcher can open the closed-out zero-charge booking and click Complete (no charge). That finishes the flight without waiting for pilot PIN sign-offs and clears any incomplete-flight grounding right away.",
          },
        ],
        related: [
          "/docs/billing/zero-charge-closeout",
          "/docs/scheduling/booking-rules-and-settings",
          "/docs/getting-started/ground-archive-or-remove-a-member",
          "/docs/billing/chase-unpaid-invoices",
        ],
      },
      {
        slug: "close-out-a-ground-lesson",
        title: "Close out a ground lesson or a booking with no aircraft",
        description:
          "Nothing ramps in a classroom. A ground lesson goes straight from Not started to Awaiting review in one step, the button reads Review times instead of Ramp out, and instruction time is the only figure recorded.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students"],
        seoQuery: "how to close out a ground lesson flight school",
      },
      {
        slug: "schedule-colors",
        title: "Change the colors on the schedule",
        description:
          "An admin picks each reservation type's color from a menu under Settings, Schedule colors. It saves at once and everyone in the organization sees it, on the web console and in the app.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "change reservation colors flight school calendar",
        faqs: [
          {
            q: "Why won't it take my color?",
            a: "The booking's title is written in the type's color on a light tint of it, so a color has to be dark enough to read on white. Pale yellows and light greys are refused. Pick a darker shade.",
          },
          {
            q: "Can each instructor pick their own colors?",
            a: "No. The colors are one setting for the whole organization, so a red block means the same thing to everybody looking at the board.",
          },
        ],
      },
      {
        slug: "remote-ground-lessons",
        title: "Hold a ground lesson over Zoom or Google Meet",
        description:
          "Choose Video call on a ground lesson and a Google Meet or Zoom meeting is made, hosted by the instructor. A lesson with a call needs no room, and everyone on it gets a Join button.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students"],
        seoQuery: "schedule a remote ground school lesson zoom",
        faqs: [
          {
            q: "Do I still need to book a classroom?",
            a: "No. Once a ground lesson has a video call, the Room field offers No room. Pick a room as well if some students are coming in person.",
          },
          {
            q: "Why is Add Google Meet greyed out?",
            a: "The meeting is made on your own Google Calendar, so it needs Google Calendar connected first: Profile & account, Calendar on the web, or Settings, Calendars in the app.",
          },
          {
            q: "Does the link show up in students' calendars?",
            a: "Yes. The Google Calendar sync and the Apple Calendar or Outlook subscription both carry the link, and it becomes the event's location when the lesson has no room.",
          },
        ],
      },
      {
        slug: "close-out-a-guest-flight",
        title: "Close out and bill a discovery or guest flight",
        description:
          "A guest has no account and no PIN, so an admin or the instructor on the flight closes it out for them. The guest is emailed a secure link and pays by card.",
        kind: "task",
        audience: ["Owners", "Admins", "Instructors"],
        seoQuery: "how to bill a discovery flight to a guest",
      },
      {
        slug: "split-a-booking-between-payers",
        title: "Split a flight between two or more people",
        description:
          "The Who pays what panel divides one flight into a stake per person, and the booking mints one invoice per payer. Fill it in after the flight is back and before it is invoiced.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "split flight cost between two pilots",
      },
      {
        slug: "set-your-weekly-availability",
        title: "Set your weekly availability",
        description:
          "Set the hours you can be booked under Profile then Availability. The iOS app honors these hours when someone books you, and the web console does not.",
        kind: "task",
        audience: ["Instructors", "Admins"],
        seoQuery: "set instructor availability hours flight school",
      },
      {
        slug: "check-your-currency-status",
        title: "Check your currencies and fix one that blocks booking",
        description:
          "Your Currencies page shows medicals, flight reviews, and checkouts. Anything not current can stop you booking an aircraft, including one that has simply never been signed off.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors"],
        seoQuery: "flight review currency expired cannot book aircraft",
      },
      {
        slug: "manage-a-currency-rule",
        title: "Review and manage a currency rule",
        description:
          "Open a rule from Go / No-Go to see who it covers, who is current or lapsed, which documents are attached or missing, and who may sign it off.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers"],
        seoQuery: "manage pilot currency rules and documents AerScheduler",
      },
      {
        slug: "filter-and-search-the-schedule",
        title: "Find a booking on the schedule",
        description:
          "Search matches titles, notes, tail numbers, people and guests. Resource and Location remove lanes from the board. Every other filter dims what does not match instead of hiding it, on purpose.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "why does the schedule filter not hide other bookings",
      },
      {
        slug: "booking-rules-and-settings",
        title: "Booking rules: the settings that change how booking works",
        description:
          "Flying day, multi-day trips, payment-method gate, cancel/edit lock, late-cancel fee, max upcoming bookings, max reservation length, minimum notice, booking horizon, start interval, fixed duration, buffers, and account-ledger book/dispatch gates. What each does and where it lives.",
        kind: "reference",
        audience: ["Owners", "Admins"],
        seoQuery: "flight school booking rules and settings",
      },
      {
        slug: "who-can-do-what-on-the-schedule",
        title: "Who can book, edit and cancel: scheduling by role",
        description:
          "Everyone in the school sees the whole schedule. What changes by role is which lanes are drawn, what you can create, and what you can act on.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "flight school scheduling permissions by role",
      },
      {
        slug: "airport-time-and-time-zones",
        title: "Why the schedule shows airport time, and how to change it",
        description:
          "Every time on the schedule is drawn in the airport's own zone, not your device's, so a 9:00 AM lesson stays 9:00 AM wherever you check it from. You can switch to your own zone for yourself.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "flight school schedule showing wrong time zone",
      },
      {
        slug: "why-was-my-booking-refused",
        title: "Why was my booking refused?",
        description:
          "Every message AerScheduler gives when it will not create a booking, what it means, and the shortest way past it.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "does not meet currency requirements booking error flight school",
      },
      {
        slug: "personal-flight-log-and-foreflight-export",
        title: "Personal flight log and ForeFlight export",
        description:
          "View your completed AerScheduler flights, hour totals by type and aircraft, and export a ForeFlight or MyFlightbook CSV.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors"],
        seoQuery: "export flight school hours to foreflight csv logbook",
        faqs: [
          {
            q: "Does my school need to enable Training for my flight log to work?",
            a: "No. Your personal flight log builds automatically from completed flights where Hobbs, tach, or briefing time was recorded.",
          },
          {
            q: "Can I import the CSV directly into ForeFlight or MyFlightbook?",
            a: "Yes. Choose ForeFlight CSV or MyFlightbook CSV from Flight Log on the web console or share straight into ForeFlight on iOS.",
          },
        ],
      },
      {
        slug: "find-open-flight-slots",
        title: "Find open flight slots with your instructor",
        description:
          "Find ready-to-book windows where your instructor and an approved aircraft are both free, see an estimated cost, and book in one tap.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors"],
        seoQuery: "find open flight training slot with instructor and aircraft",
        faqs: [
          {
            q: "Which instructors and aircraft appear in Find open slots?",
            a: "Dual, sim, and ground searches prioritize your assigned instructor and respect weekly recurring availability. Aircraft are filtered to active, airworthy tails you are approved to fly.",
          },
        ],
      },
      {
        slug: "preflight-and-postflight-briefing",
        title: "Pre-flight and post-flight briefing card",
        description:
          "Review aircraft squawks, POH and Weight & Balance files, next syllabus lesson tasks, and estimated cost before flying, plus a debrief receipt after landing.",
        kind: "reference",
        audience: ["Students", "Renters", "Instructors", "Dispatchers"],
        seoQuery: "flight school preflight squawks poh briefing card",
      },
      {
        slug: "flight-sign-off-and-pin",
        title: "Sign off a flight with Face ID, Touch ID, or PIN",
        description:
          "Confirm your flight close-out without PIN errors, enable Face ID or Touch ID on mobile, and reset a forgotten PIN directly from the sign-off screen.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors"],
        seoQuery: "flight close out sign off pin face id reset",
      },
      {
        slug: "why-cant-i-edit-move-or-cancel",
        title: "Why can't I edit, move or cancel this booking?",
        description:
          "Bookings lock as they move through the day, and a few actions are narrower than they look. This page says which rule caught you and what to do instead.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "you are unauthorized to make this request cancel reservation",
      },
    ],
  },
  {
    slug: "billing",
    title: "Billing and payments",
    navLabel: "Billing",
    blurb: "Price a flight, split it between the people on it, and get paid.",
    intro:
      "Rates, invoices or an account ledger, split billing, memberships and dues, and the Stripe and QuickBooks connections. What a booking costs and who pays it.",
    icon: "CreditCard",
    articles: [
      {
        slug: "how-billing-works",
        title: "How billing works in AerScheduler",
        description:
          "Invoice each booking or Account ledger: the path from booking to bill, what you set up first, where money shows up, and ledger-only tools like auto-refill and late fees.",
        kind: "overview",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "how does flight school billing work in AerScheduler",
        faqs: [
          {
            q: "Do we have to use invoices?",
            a: "No. Under Settings → Billing → How members pay, the owner can switch the school to Account ledger. Member flights then post to a balance instead of a Stripe invoice. Guests still get a pay-this-visit invoice.",
          },
          {
            q: "Can some members use invoices and others use a ledger?",
            a: "No. How members pay is school-wide. Guests are the exception: they always get a visit invoice even when members are on the ledger.",
          },
          {
            q: "Where do members add money on Account ledger?",
            a: "Billing under You (Add funds), or Profile → Payment methods. Admins can also desk-credit cash or check from People → the member → Ledger.",
          },
        ],
      },
      {
        slug: "who-can-do-what-in-billing",
        title: "Who can see and do what in billing",
        description:
          "Every billing action by role, including invoices, the account ledger, auto-refill, and the places being an admin is not enough.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "flight school billing permissions by role",
      },
      {
        slug: "turn-on-invoicing-and-card-payments",
        title: "Turn on invoicing and card payments",
        description:
          "Connect Stripe so the school can take card payments, switch billing on, pick invoice or account ledger, and set the rates and fees every bill is built from.",
        kind: "task",
        audience: ["Owners"],
        seoQuery: "how to accept card payments at a flight school with Stripe",
        faqs: [
          {
            q: "Can I switch to a different Stripe account?",
            a: "Yes. Settle any open invoices, click Disconnect Stripe in Settings, Billing, then connect the other account. Your members, aircraft and balances stay. Members add their cards again once the new account is connected.",
          },
          {
            q: "Can I use a Stripe account I already have?",
            a: "Yes. Click Use an existing Stripe account in Settings, Billing, sign in to Stripe and choose the account. It keeps its own history and payout settings.",
          },
        ],
      },
      {
        slug: "choose-your-billing-currency",
        title: "Choose your billing currency",
        description:
          "Bill in US, Canadian, Australian or New Zealand dollars, British pounds or euros. Set from your Stripe account when you connect, changeable by the owner until the first bill, then fixed.",
        kind: "task",
        audience: ["Owners"],
        seoQuery: "flight school billing in australian dollars or pounds",
        faqs: [
          {
            q: "Can I change the currency after I have billed people?",
            a: "No. Every amount on an invoice or an account balance is stored as a number in your currency, so changing it would reprice everything already billed. Contact support if it was set wrong.",
          },
          {
            q: "My Stripe account pays out in a different currency. Does that matter?",
            a: "It works, but Stripe converts every payment and charges for the conversion. Settings shows a note when the two differ. Billing in your payout currency avoids it.",
          },
          {
            q: "What does my AerScheduler subscription cost in my currency?",
            a: "Your AerScheduler plan is priced and billed in US dollars, whatever your members are billed in.",
          },
        ],
      },
      {
        slug: "sell-prepaid-blocks",
        title: "Sell prepaid blocks with a bonus",
        description:
          "Block time: members pay up front and get extra credit, for example pay 1,700 and get 1,800. Set up blocks, let members buy them by card, sell them at the desk, and how refunds treat the bonus.",
        kind: "task",
        audience: ["Owners", "Admins", "Students", "Renters"],
        seoQuery: "flight school block time prepaid bonus credit",
        faqs: [
          {
            q: "Can a member get the bonus back as cash?",
            a: "No. The bonus is credit to fly with. A refund can return what the member paid, never the bonus, and a refund that leaves only bonus on the account removes it.",
          },
          {
            q: "Does the bonus expire?",
            a: "Not in AerScheduler. If your organization's terms say it does, remove it with a ledger adjustment when it lapses.",
          },
          {
            q: "Do blocks lock in today's rates?",
            a: "No. A block adds money to the account, and each flight is charged at the rates on the day it is flown.",
          },
        ],
      },
      {
        slug: "choose-invoice-or-account-ledger",
        title: "Choose invoice or account ledger",
        description:
          "Bill members with a new invoice for each booking, or with a prepaid account balance (auto-refill, late fees, book/dispatch gates). Guests always get a pay-this-visit invoice.",
        kind: "task",
        audience: ["Owners"],
        seoQuery: "flight school account ledger vs invoice billing",
      },
      {
        slug: "set-a-card-fee-on-account-top-ups",
        title: "Set a card fee on account top-ups",
        description:
          "Optionally recover card processing when members add funds to a ledger balance. Cash and check at the desk are credited in full.",
        kind: "task",
        audience: ["Owners"],
        seoQuery: "card surcharge on flight school account top up",
      },
      {
        slug: "charge-a-flight-to-the-account-ledger",
        title: "Charge a flight to the account ledger",
        description:
          "When the school uses Account ledger, close-out posts a balance charge for members instead of a Stripe invoice. Guests still get a pay-this-visit invoice.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "charge flight to prepaid account balance AerScheduler",
        faqs: [
          {
            q: "Why is there no invoice after I closed out a member flight?",
            a: "If Settings → Billing is set to Account ledger, member flights post to the account balance. Look for Charged to account ledger on the booking, or a Flight row on the member's Billing tab.",
          },
          {
            q: "Do guest flights go on the ledger too?",
            a: "No. Guests always get a pay-this-visit invoice, even when the school uses Account ledger for members.",
          },
        ],
      },
      {
        slug: "manage-a-member-account-ledger",
        title: "Manage a member's account ledger",
        description:
          "Read the balance, add funds or desk credit, set auto-refill, late fees, statements, print a receipt, refund prepaid money, and reassign a flight charge.",
        kind: "task",
        audience: ["Owners", "Admins", "Students", "Renters"],
        seoQuery: "flight school member account ledger receipt reassign charge auto-refill",
        faqs: [
          {
            q: "Can I edit a ledger charge that was posted wrong?",
            a: "No. Reverse it (or reassign a flight charge) so both the mistake and the fix stay on the account. There is no edit-in-place.",
          },
          {
            q: "Who can reassign a flight charge?",
            a: "Owners and admins only, from People → the member → Billing, on a live Flight row that has not already been reversed.",
          },
          {
            q: "What does auto-refill do?",
            a: "It charges the member's default card on a schedule to add credit: when the balance drops under a floor, to pay what they owe, or a fixed amount. Three failed charges pause it and email the member; a successful charge emails the new balance. The card is not deleted.",
          },
          {
            q: "Do members get a late-fee email?",
            a: "Yes. A reminder about a week before grace (when grace is longer than 7 days), then a receipt email and in-app notice when the monthly fee posts. Open Receipt on the Fee row.",
          },
        ],
      },
      {
        slug: "review-account-balances-and-who-owes",
        title: "Review account balances and who owes",
        description:
          "On Account ledger, Operations Billing lists every member's balance. Filter who owes, open a ledger, and use Reports for aging.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "flight school accounts receivable ledger balances who owes",
        faqs: [
          {
            q: "Why do I still see an Invoices tab in ledger mode?",
            a: "Guests always get pay-this-visit invoices, and leftover invoices from before you switched still need a home. Member flights post to the Accounts tab.",
          },
          {
            q: "Where is aging, like 30 60 90 days?",
            a: "Operations Billing shows days owing on each row. The Accounts receivable report under Reports groups those balances (or unpaid invoices, in invoice mode) into age buckets and exports.",
          },
        ],
        related: [
          "/docs/billing/manage-a-member-account-ledger",
          "/docs/billing/choose-invoice-or-account-ledger",
          "/docs/reports/run-a-report",
        ],
      },
      {
        slug: "set-aircraft-and-instruction-rates",
        title: "Set your aircraft and instruction rates",
        description:
          "What an aircraft costs per hour, which meter it bills on, and what instruction costs, which together decide every number on a flight invoice.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "set hourly aircraft rate wet or dry hobbs or tach",
      },
      {
        slug: "close-out-a-flight-and-bill-it",
        title: "Close out a flight so it invoices",
        description:
          "Ramp out, ramp in, then every pilot confirms with their PIN. The bill posts when the last person signs off: a Stripe invoice, or a ledger charge when Account ledger is on.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "how to close out a flight and create the invoice",
      },
      {
        slug: "zero-charge-closeout",
        title: "Complete zero-charge flights and read flight billing statuses",
        description:
          "Close out a scrubbed or $0 flight with Complete (no charge) without waiting for pilot PIN sign-offs, and read the eight Billing status values in the Flight log report.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors"],
        seoQuery: "complete zero charge scrubbed flight without PIN sign off flight billing status",
        keywords: [
          "complete no charge",
          "zero-charge",
          "zero balance",
          "scrubbed flight",
          "billing status",
          "flight log",
          "flown not invoiced",
          "voided canceled",
          "awaiting sign-off",
        ],
        faqs: [
          {
            q: "Who can use Complete (no charge)?",
            a: "Owners, admins, and dispatchers. Instructors, students, and renters cannot administratively complete a reservation.",
          },
          {
            q: "Can I use Complete (no charge) on a flight that logged real Hobbs time?",
            a: "Only if the total billable charges are strictly $0 (for example, every payer was waived or rates were overridden to $0). If any positive charge is owed or a live invoice or ledger charge exists, the server refuses the action so billable time is never silently written off.",
          },
          {
            q: "Why don't I see Complete (no charge) on a ramped-out aircraft?",
            a: "Ramp the aircraft in first with matching Hobbs and tach readings (or enter 0 instruction time on a ground lesson). Complete (no charge) appears once the reservation is closed out with zero billable charges and waiting on sign-offs.",
          },
          {
            q: "Does Complete (no charge) create a $0 invoice or ledger charge?",
            a: "No. No Stripe invoice and no ledger charge are created. The booking shows Completed (no charge) with your name and optional note, appears as No Charge in the Flight log report, and clears any incomplete-flight grounding on rostered students or renters.",
          },
          {
            q: "Why did a flight with a voided invoice stop showing up under Flown, not invoiced?",
            a: "In the Flight log report, a flight whose invoice was voided or whose ledger charge was reversed now carries the Voided / Canceled billing status instead of Not Invoiced. That keeps Flown, not invoiced focused on signed-off flights with unbilled revenue. Filter Flight log by Billing status = Voided / Canceled whenever you want to audit voided flights.",
          },
        ],
        related: [
          "/docs/billing/close-out-a-flight-and-bill-it",
          "/docs/billing/why-a-flight-was-not-invoiced",
          "/docs/reports/needs-attention",
          "/docs/scheduling/auto-ground-incomplete-flights",
        ],
      },
      {
        slug: "why-a-flight-was-not-invoiced",
        title: "Why a flight was not invoiced",
        description:
          "Work through the six reasons a completed flight produced no invoice, starting with the one that is true nine times out of ten.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Instructors"],
        seoQuery: "flight closed out but no invoice was created",
      },
      {
        slug: "set-up-cost-splitting",
        title: "Split a booking's cost between several people",
        description:
          "Set one rule per booking type deciding how the aircraft time and the instruction divide between the people on board. Each person then gets their own invoice.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "split flight cost between two pilots flight school software",
      },
      {
        slug: "who-pays-what-at-close-out",
        title: "Fill in Who pays what on a shared booking",
        description:
          "The panel between ramp-in and invoicing where you record each person's hours or share. Only the fields your school's rule uses actually matter.",
        kind: "task",
        audience: ["Dispatchers", "Instructors", "Admins", "Students", "Renters"],
        seoQuery: "who pays what panel shared booking hobbs per person",
      },
      {
        slug: "charge-a-minimum-for-overnight-trips",
        title: "Charge a minimum for overnight trips",
        description:
          "Set the least you will bill per night an aircraft is kept away, so a weekend away does not bill as 1.5 hours of flying.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "flight school overnight minimum aircraft rental charge per night",
      },
      {
        slug: "charge-a-package-price-when-booked",
        title: "Charge a package price when the booking is created",
        description:
          "Staff invoice a fixed package amount when a reservation is created. The guest can pay any time. Instructors see Collect payment until it is paid. Close-out records Hobbs and does not bill the hop twice.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors"],
        seoQuery: "charge discovery flight before the lesson flight school software",
        faqs: [
          {
            q: "Is this a deposit?",
            a: "No. It is the package price in dollars, invoiced through Stripe when the reservation is created. Close-out still records Hobbs and does not bill the flight a second time while that invoice stands.",
          },
          {
            q: "Does this only apply to the public /book page?",
            a: "No. It is a collection style on the reservation. The calendar booking form has the same control. An offering can default to it so public approvals copy those fields onto the booking.",
          },
          {
            q: "Can I use this with Account ledger members?",
            a: "Yes for members. Ledger-mode members are debited on their account when the reservation is created. Guests always get a Stripe invoice, even at a ledger school.",
          },
          {
            q: "Can the guest fly before they pay?",
            a: "Yes. The invoice is sent when you confirm the booking. They can pay any time, including the day of. Instructors see Collect payment on the booking until the invoice is paid. Close-out records Hobbs and does not bill the hop a second time.",
          },
          {
            q: "What if they pay by check or cash?",
            a: "On the booking, click Record check or Record cash. Desk staff, the instructor on it, or the person who created it can do that. You do not have to open Billing first.",
          },
          {
            q: "What if the invoice never went out?",
            a: "If the booking is already on the calendar, it shows Invoice did not go out. Send the Stripe invoice from there, or record a check or cash, so close-out does not bill Hobbs a second time.",
          },
        ],
        related: [
          "/docs/billing/bill-a-discovery-or-guest-flight",
          "/docs/scheduling/public-booking-requests",
          "/docs/billing/how-billing-works",
          "/docs/billing/mark-an-invoice-paid-void-or-refund-it",
        ],
      },
      {
        slug: "bill-a-discovery-or-guest-flight",
        title: "Bill a discovery or guest flight",
        description:
          "A guest has no account and no PIN, so a guest booking closes out in one step and Stripe emails them the invoice directly.",
        kind: "task",
        audience: ["Admins", "Instructors"],
        seoQuery: "invoice a discovery flight guest without an account",
      },
      {
        slug: "create-a-manual-invoice",
        title: "Create a manual invoice",
        description:
          "Bill for anything that is not a flight: headsets, checkride fees, fuel on a dry rate, a rental you are correcting by hand.",
        kind: "task",
        audience: ["Admins", "Owners", "Dispatchers", "Instructors"],
        seoQuery: "create a custom invoice for a flight school member",
      },
      {
        slug: "charge-sales-tax",
        title: "Charge sales tax on an invoice",
        description:
          "Add your rate, choose which kinds of line it taxes (parts but not labor, say), and mark customers who are exempt. Each line is taxed by what it is.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "charge sales tax on parts but not labor on an aircraft repair invoice",
        faqs: [
          {
            q: "Are flight rentals taxed?",
            a: "Close-out bills for flights carry no sales tax. A rental you bill by hand with New invoice, marked Aircraft rental, follows your rules like any other line.",
          },
          {
            q: "Why is labor not taxed when parts are?",
            a: "Because that is the rule in most states that tax repairs, when the two are on separate lines. Your own rules decide it: choose which kinds of line your rate applies to in Settings, Sales tax.",
          },
          {
            q: "How do I stop charging tax to a reseller or an out-of-state owner?",
            a: "Open them in People and set Sales tax to exempt, with the reason and the certificate you hold. Their invoices then carry no tax and print why.",
          },
          {
            q: "Can I change a rate that is already on invoices?",
            a: "Not its percentage: archive it and add the new rate, and old invoices keep the tax they charged. You can still rename it.",
          },
          {
            q: "Do taxed invoices go to QuickBooks?",
            a: "Not yet. They wait under Needs attention for you to record by hand, then you mark them Handled.",
          },
        ],
      },
      {
        slug: "mark-an-invoice-paid-void-or-refund-it",
        title: "Mark an invoice paid, void it, or refund it",
        description:
          "Record a cash or check payment, cancel an invoice that should never have been raised, and understand why refunds only happen in Stripe.",
        kind: "task",
        audience: ["Admins", "Owners", "Dispatchers", "Instructors"],
        seoQuery: "how to refund or void a flight school invoice",
      },
      {
        slug: "attach-files-to-an-invoice",
        title: "Attach files to an invoice",
        description:
          "Put the vendor's invoice, a receipt or an 8130-3 on the bill, and choose which ones the person billed can see. On a shop bill, add the job's files in one click.",
        kind: "task",
        audience: ["Admins", "Owners"],
        seoQuery: "attach a receipt or vendor invoice to a customer invoice",
      },
      {
        slug: "chase-unpaid-invoices",
        title: "Chase an unpaid invoice",
        description:
          "Send a reminder by hand, let the nightly sweep chase for up to four weeks, then take over. Optionally ground members once they owe too many invoices.",
        kind: "task",
        audience: ["Admins", "Owners"],
        seoQuery: "send payment reminder for an unpaid flight school invoice",
      },
      {
        slug: "pay-an-invoice-and-save-a-card",
        title: "Pay your invoice and set up autopay",
        description:
          "Where to find what you owe, how to pay it by card, and how to save a card so future flights settle on their own.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors"],
        seoQuery: "how do I pay my flight school invoice",
      },
      {
        slug: "set-up-membership-dues",
        title: "Set up membership plans and dues",
        description:
          "A plan is what belonging costs: a join fee, recurring dues, when they are billed, and what the tier gets in return.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "flying club membership dues billing software",
      },
      {
        slug: "add-a-member-to-a-plan",
        title: "Add a member to a plan and bill their dues",
        description:
          "Put somebody on a plan, bill or waive the join fee, and bill each dues period as it comes due. Dues are ordinary invoices, so they pay the same way.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "bill membership dues to a club member",
      },
      {
        slug: "send-paid-invoices-to-quickbooks",
        title: "Send paid invoices to QuickBooks Online",
        description:
          "Connect your Intuit company, answer a few setup questions (start date, what else records this revenue, where money lands), and each paid invoice becomes a Sales Receipt.",
        kind: "task",
        audience: ["Owners"],
        seoQuery: "AerScheduler QuickBooks Online integration for flight schools",
      },
      {
        slug: "track-aircraft-expenses",
        title: "Track aircraft expenses, cost per hour and profitability",
        description:
          "Record fuel, hangar rent, insurance, annuals, repairs and receipts per tail to see fixed vs. variable cost per flight hour, equal partner shares, and per-aircraft net profit.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "track aircraft operating expenses cost per flight hour profitability",
        faqs: [
          {
            q: "Can I see what my airplane actually costs per flight hour?",
            a: "Yes. Open Aircraft, choose the tail, and open Expenses. AerScheduler totals fixed and variable expenses for your date range and divides by hours flown to show total, fixed and variable cost per hour.",
          },
          {
            q: "Can students or renters see my aircraft expenses?",
            a: "No. Aircraft expenses and profitability are only visible to owners, admins, dispatchers and technicians.",
          },
        ],
      },
      {
        slug: "billing-troubleshooting",
        title: "Billing troubleshooting and FAQ",
        description:
          "The billing behavior that surprises people most, including invoice vs ledger quirks, with the reason for each and what to do about it.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters"],
        seoQuery: "AerScheduler billing problems invoice wrong amount",
      },
    ],
  },
  {
    slug: "maintenance",
    title: "Maintenance and squawks",
    navLabel: "Maintenance",
    blurb: "Track what every aircraft owes, and keep an unairworthy tail off the schedule.",
    intro:
      "Inspections and their due dates, the squawks people report, grounding and return to service, and how all of it reaches the dispatch board.",
    icon: "Wrench",
    articles: [
      {
        slug: "how-maintenance-tracking-works",
        title: "How maintenance tracking works",
        description:
          "Read this first. It sets the vocabulary the rest of the section uses: an inspection is what an aircraft owes on a schedule, a squawk is a problem somebody found, and grounding is the only thing that actually stops a booking.",
        kind: "overview",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "how to track aircraft maintenance and inspections in AerScheduler",
      },
      {
        slug: "work-on-a-customers-aircraft",
        title: "Work on a customer's aircraft",
        description:
          "Add an aeroplane somebody else owns, record and correct its owner, and bill them for the work. It cannot be booked to fly, and it does not count toward what you pay.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "aircraft maintenance shop software customer aircraft",
        faqs: [
          {
            q: "Will AerScheduler email my customer?",
            a: "Only about their aircraft, at the address you recorded: when a job on it is booked in, arrives, is ready or its promised date moves, the findings you send them, inspections coming due, the invoices you raise, and the note on how to sign in when you click Email how to sign in. Every one can be turned off from the email itself, and none of it is marketing.",
          },
          {
            q: "What happens when the owner signs up for an account?",
            a: "If they sign up with the email address you recorded, confirm it, and join your organization with its code, they are handed your record: the aircraft, the invoices and the history. They then see their own aircraft, jobs and bills, and nothing else of yours. Any name will do when yours is the only record at that address; when you recorded several people at one address, the name on their account has to match the one you recorded, or the records stay separate.",
          },
          {
            q: "Why is my customer not getting payment reminders?",
            a: "Check that they have an email address on file. An owner who has not signed up is emailed at the address you recorded, with a link to pay that needs no account: by the daily sweep, at most once a week and four times in all, and whenever you click Send payment reminder on the invoice. An owner with no email address is never reminded, and neither is one who turned those emails off; print the invoice and chase it yourself.",
          },
          {
            q: "How do I keep a customer's aircraft's Hobbs and tach current?",
            a: "Record a reading whenever it comes in: Record a reading under Hobbs and tach on the aircraft's Overview. Hour-based due dates are worked out from the last reading, and the card warns you when a customer's aircraft has not been read in over 30 days.",
          },
        ],
      },
      {
        slug: "see-your-aircraft-and-approve-work",
        title: "See your aircraft and approve work",
        description:
          "For aircraft owners: sign in to see the work on your aircraft, answer what the shop found, ask for work, keep your times current, and pay the bill.",
        kind: "task",
        audience: ["Aircraft owners"],
        seoQuery: "aircraft owner portal maintenance shop approve work",
        faqs: [
          {
            q: "Why can't I see the flight school's schedule?",
            a: "An aircraft owner sees their own aircraft, the jobs on them and their bills, and nothing else of the organization's. If you also fly there, ask them to give you a flying role.",
          },
          {
            q: "Can I change an answer I already gave?",
            a: "Not from your page. Once you approve or decline something the shop may already have ordered the part or done the work, so call the shop to change it.",
          },
          {
            q: "Why don't I see the charges on a job?",
            a: "Charges and invoices show only to the owner the job is billed to. A co-owner sees the work but not somebody else's bill.",
          },
        ],
      },
      {
        slug: "aircraft-history-and-invoices",
        title: "An aircraft's history and invoices",
        description:
          "Everything done to one aircraft in one list, newest first: inspections signed off, squawks resolved and jobs completed. And every invoice for it, for the bookings that flew it and the shop's work on it.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "aircraft maintenance history logbook and invoice history",
        faqs: [
          {
            q: "Why is a one-time inspection in the history but not on the Maintenance tab?",
            a: "The Maintenance tab lists what is still coming due. A one-time inspection drops off it once signed off, but the sign-off is kept for the life of the aircraft and stays in its history.",
          },
          {
            q: "Why can't I see the Invoices tab?",
            a: "It lists what members and customers paid, so it is for owners and admins only, like the rest of Billing.",
          },
        ],
      },
      {
        slug: "run-a-work-order",
        title: "Run a work order",
        description:
          "Open a job when an owner calls or taxis up, record who pays and what they asked for, add the labor and parts, and raise the invoice when the aircraft goes home.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "aircraft maintenance work order software",
        faqs: [
          {
            q: "Who can see work orders?",
            a: "Owners, admins and technicians. Dispatchers see customer aircraft on the schedule and the hangar bookings, but not the jobs. Instructors, students and renters never see them, even on your own aircraft, because a job carries the owner's details and prices.",
          },
          {
            q: "Can a work order bill two co-owners?",
            a: "No. One person pays for each job. It starts as the aircraft's owner marked Billed, and you can change it until the job is invoiced.",
          },
          {
            q: "Does the Hobbs I enter on a work order change the aircraft's meter?",
            a: "No. Hobbs and tach in and out are what the job recorded. The aircraft's own meters are changed where they always are, so nothing is grounded or rescheduled by typing a reading on a job.",
          },
          {
            q: "Can I delete a work order?",
            a: "An admin can delete a job opened by mistake, as long as it has never been invoiced. A job that has been invoiced stays on the record, even after its invoice is voided; set its stage to Cancelled instead.",
          },
          {
            q: "Can I change a line after the invoice is raised?",
            a: "Not on that invoice. Raising it freezes the job's lines. Void the invoice in Billing, change the lines, and raise a new one.",
          },
          {
            q: "Can I give a customer a discount?",
            a: "Yes. An admin puts a percentage in Discount on any line. It comes off the whole line before tax, and the invoice shows the line at its discounted price with the percentage in its name, at $0.00 if it is 100% off.",
          },
          {
            q: "Does the owner see my cost and markup on parts?",
            a: "No. The invoice shows each line's price and total. The cost and the markup stay on the work order, which only the shop sees.",
          },
        ],
      },
      {
        slug: "save-parts-you-use-often",
        title: "Save parts you use often",
        description:
          "Save the oil, filters, gaskets, supplies and fees your shop uses every week and pick them onto a work order, priced at the job's markup, instead of typing them.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "aircraft maintenance parts list for work orders",
        faqs: [
          {
            q: "Does changing a saved part change jobs already priced?",
            a: "No. Each line keeps its own copy of the part, so a new cost or price only changes the next time the part is picked. Lines already on jobs and invoices already raised stay as they were.",
          },
          {
            q: "Is this inventory?",
            a: "No. Saved parts are a price list to pick from, not a stock count. Nothing is counted down when you use one.",
          },
          {
            q: "Who can change a saved part's price?",
            a: "Owners and admins, and anybody given the Shop pricing permission, usually a lead technician. Any technician can pick saved parts and save new ones with their cost.",
          },
        ],
      },
      {
        slug: "use-the-go-no-go-board",
        title: "Use the Go / No-Go board",
        description:
          "See every grounded aircraft and member in one place, open the record behind each item, and manage the currency rules your school tracks.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers"],
        seoQuery: "how to use the AerScheduler Go No-Go board",
      },
      {
        slug: "add-the-standard-airworthiness-inspections",
        title: "Add the standard airworthiness inspections",
        description:
          "Maintenance, then Add inspections, then leave the mode on Standard set. All seven AVIATES items are ticked to start. Untick what does not apply, say when each was last done, and pick the tails.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "set up annual and 100 hour inspection tracking for a flight school",
        faqs: [
          {
            q: "Can AerScheduler remind us when an aircraft's registration expires?",
            a: "Yes. Registration renewal, under Also common in the standard set, tracks the 7-year expiry of a US registration (14 CFR 47.40) as 84 calendar months from the issue date on the certificate, warned 180, 60 and 30 days out, to the owners of a customer aircraft too. It does not ground the aircraft unless you turn that on.",
          },
        ],
      },
      {
        slug: "add-your-own-inspection",
        title: "Add your own inspection or a one-off reminder",
        description:
          "Maintenance, then Add inspections. Choose Recurring for anything that repeats on hours or days, or One-off for a single date. Name it, set the interval and the warning lead, then pick the tails.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "add a custom aircraft inspection reminder such as an oil change",
      },
      {
        slug: "set-when-an-inspection-was-last-done",
        title: "Set when an inspection was last done",
        description:
          "When you attach an inspection to an aircraft, fill in When was it last done? with the date and the meter reading from the last time the work was actually performed. Leave it blank only if the work was just done.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "aircraft inspection reminder started from the wrong hours",
      },
      {
        slug: "choose-how-we-handle-airworthiness-directives",
        title: "Turn on finding the ADs for your aircraft",
        description:
          "One switch under Settings, off by default. On, AerScheduler lists every AD in the library that names each aircraft's airframe, engine or propeller for a person to decide, alerts you to new ones, and keeps the AD status report. What makes the list complete, and why we never decide whether an AD applies.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "turn off airworthiness directive tracking flight school software",
      },
      {
        slug: "track-airworthiness-directives",
        title: "Track Airworthiness Directives and keep the compliance record",
        description:
          "Set an inspection's source to Airworthiness Directive and give it the AD number and revision date. Signing it off then keeps a permanent record of what was done, the meter readings and who certified it. The Compliance log is the history and the Airworthiness compliance report prints it. Typing an AD number fills in its details from the Federal Register.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "track airworthiness directive AD compliance for a flight school aircraft",
      },
      {
        slug: "review-the-ads-for-an-aircraft",
        title: "Review the ADs for an aircraft",
        description:
          "With Find the ADs for our aircraft on, each aircraft's ADs tab lists the Airworthiness Directives that name its airframe, engine or propeller. Read each one and mark it Applies (and track it as an inspection) or Not applicable with a reason. Nothing is decided for you, and each decision keeps who made it and when.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "which airworthiness directives apply to my aircraft",
      },
      {
        slug: "airworthiness-directives-across-the-fleet",
        title: "See every aircraft's ADs, and search the AD library",
        description:
          "Maintenance has two AD views. Fleet ADs lists every aircraft's Airworthiness Directives in one list, grouped by aircraft or by status, and you decide them right there. The AD library searches every AD it holds by number, maker, model or any word, and shows which of your aircraft each one names.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "search airworthiness directives by aircraft model",
      },
      {
        slug: "track-life-limited-components",
        title: "Track life-limited components",
        description:
          "Record a magneto, a propeller or any part with a life limit on the aircraft's Maintenance tab: when it went on, its hours since new or overhaul, and its limit in hours, months or both. The card shows its time now and the life left, and each limit is tracked as an inspection that warns, reminds owners and grounds the aircraft.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "track life limited parts time since overhaul on an aircraft",
        faqs: [
          {
            q: "Where does a component's time come from?",
            a: "The aircraft's tach: the hours the part had when it went on, plus every hour the tach has moved since. Keep the aircraft's times current and the card stays current. A part whose limit counts Hobbs time can count on the Hobbs instead.",
          },
          {
            q: "Can I delete the life-limit inspection on its own?",
            a: "No. It belongs to the component: change the component's limit or time and the inspection moves, record that the part came off and the inspection goes. Deleting it alone would leave the part claiming a limit nothing tracks.",
          },
          {
            q: "The part was replaced. What do I do?",
            a: "Record that it came off (the row's menu, then Record it came off), then add the new part. For a part overhauled and refitted, edit its time since overhaul and the overhaul date instead.",
          },
        ],
      },
      {
        slug: "sign-off-an-inspection",
        title: "Sign off a completed inspection",
        description:
          "Click Sign off on the inspection row, set Completed on to the day the work actually finished, correct the meter reading, add notes, then Sign off. A repeating inspection immediately starts counting again from those numbers.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "sign off a completed 100 hour or annual inspection",
        faqs: [
          {
            q: "Can I attach a packing slip before I sign off?",
            a: "Yes. Tap Files on the inspection row, on the phone or the desk. Those photos and PDFs copy onto the compliance record when you sign off, then come off the open inspection so they do not follow the next cycle. If you sign off without a record, they come off the inspection and are not stored.",
          },
        ],
      },
      {
        slug: "change-or-stop-tracking-an-inspection",
        title: "Change which aircraft an inspection covers, or stop tracking it",
        description:
          "To add a tail from the console, open that aircraft and use Maintenance, then Add. To change the whole list or delete the rule, use Maintenance, then Set up. Deleting a rule stops tracking on every aircraft it covers.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "remove an aircraft from an inspection reminder or delete the reminder",
      },
      {
        slug: "mark-an-inspection-not-applicable",
        title: "Mark an inspection not applicable to one aircraft",
        description:
          "Open the inspection and click Mark not applicable on the Applies to this aircraft card, with a reason. It is never reminded about, counted overdue or grounds that aircraft, and it stays marked after a sign-off. Also: what Scheduled and In progress mean on an inspection.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "inspection does not apply to this aircraft, VOR check on a VFR only aircraft",
        faqs: [
          {
            q: "Does marking it not applicable change the rule for my other aircraft?",
            a: "No. It is one inspection on one aircraft. The rule, and every other aircraft it covers, are unchanged.",
          },
          {
            q: "The aircraft was grounded for this inspection. Will marking it not applicable put it back on the line?",
            a: "Yes, unless something else still holds it, such as another overdue inspection that grounds or a grounding squawk.",
          },
          {
            q: "What does Scheduled or In progress on an inspection mean?",
            a: "An open work order carries it. Scheduled while the job is requested or scheduled, In progress while the aircraft is at the shop. It is worked out from the job, so it goes away when the job is completed or cancelled.",
          },
        ],
      },
      {
        slug: "when-aerscheduler-grounds-an-aircraft",
        title: "When AerScheduler grounds an aircraft by itself",
        description:
          "An inspection carrying the Grounds the aircraft flag grounds its tail the moment it comes due, with the reason Maintenance. Signing the last one off puts the aircraft back on the line on its own.",
        kind: "reference",
        audience: ["Owners", "Admins", "Technicians", "Dispatchers"],
        seoQuery: "aircraft grounded automatically when maintenance is due",
      },
      {
        slug: "ground-an-aircraft",
        title: "Ground an aircraft, and return it to service",
        description:
          "Open the aircraft and click Ground, or use the overflow menu on the Aircraft list. Type a reason. The aircraft cannot be booked for anything except maintenance until an admin or a technician returns it to service.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "how to ground an aircraft so it cannot be booked",
      },
      {
        slug: "report-a-squawk",
        title: "Report a squawk",
        description:
          "On the console: Maintenance, then Log a squawk, or open the aircraft and use Squawks, then Log. On the iOS app: any aircraft page, or the prompt that opens by itself after you enter Hobbs and tach at close-out. Give it a title, a description, and a tail. Photos and PDFs are optional.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians", "Instructors", "Students", "Renters"],
        seoQuery: "report an aircraft squawk or discrepancy in a flight school app",
        faqs: [
          {
            q: "Can I attach a photo to a squawk?",
            a: "Yes. When you report a squawk, attach up to five photos or PDFs. On the phone, use Take photo, Choose from Photos, or Browse Files. The photo shows on the squawk. The files stay on that squawk and cannot be deleted afterwards.",
          },
          {
            q: "What file types can I attach to a squawk?",
            a: "jpg, jpeg, png, and pdf, up to 25 MB each, and up to five files per report or per note. On the iPhone, Camera and Photos store as JPEG so the console can open them. Chrome on a Mac may not read a raw HEIC; export JPEG from Photos instead.",
          },
          {
            q: "Can I delete a photo after I attach it?",
            a: "No. Photos and PDFs follow the same append-only rule as notes. If a photo was the wrong one, add another note saying so.",
          },
        ],
      },
      {
        slug: "aircraft-papers",
        title: "Aircraft papers (certificates, POH and weight and balance)",
        description:
          "Keep a copy of the airworthiness certificate and the registration, and the current POH and weight and balance, on the aircraft. Staff are told which certificate is missing. Members who book it can open the ones marked for bookers. Staff can replace a stale file.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians", "Instructors", "Students", "Renters"],
        seoQuery: "upload POH weight and balance PDF on aircraft in flight school software",
        faqs: [
          {
            q: "Can a student open the POH?",
            a: "Yes, if that file is marked for bookers, which is the default for POH and weight and balance. Insurance and logbook scans default to staff only.",
          },
          {
            q: "Why do I only see a file name?",
            a: "You should see the photo on the aircraft. Tap it to zoom. A PDF shows as a document card; tap that to open it. The same preview is on squawks and inspection files.",
          },
          {
            q: "Can I upload an iPhone photo?",
            a: "Yes. Use Take photo or Choose from Photos on the phone. A photo that is really a JPEG with a .HEIC name is stored as a JPEG so the console can open it. A Mac that cannot read HEIC will ask you to export a JPEG from Photos.",
          },
          {
            q: "Can I delete a paper after I upload it?",
            a: "Yes. Papers are the current documents on the tail. A stale weight and balance should come down. Squawk photos cannot be deleted; papers can.",
          },
          {
            q: "Why does Papers say no airworthiness certificate or registration on file?",
            a: "Every US aircraft has to carry both, and the organization has no copy of one or both on this aircraft. Add a photo or scan under Airworthiness certificate and Registration certificate and the line goes away. It never stops the aircraft being booked.",
          },
        ],
      },
      {
        slug: "resolve-a-squawk",
        title: "Resolve a squawk",
        description:
          "Maintenance, then Squawks, then Open. Click Resolve on the card, set Completed to the day the work finished, write what was done, then Resolve squawk. Verify is a separate second stamp, on both surfaces, and a squawk can be resolved without ever being verified.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "resolve a squawk and the difference between resolved and verified",
      },
      {
        slug: "add-a-note-to-a-squawk",
        title: "Add a note to a squawk",
        description:
          "Open the squawk and use the Notes card: on the console, type in the box and click Add note; in the iOS app, tap Add Note. You can attach photos or a PDF, including a note that is only files. It records progress without closing the squawk, and notes cannot be edited or deleted afterwards.",
        kind: "task",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "add a note or comment to an aircraft squawk without resolving it",
        faqs: [
          {
            q: "Can I add a note to a squawk without resolving it?",
            a: "Yes. Open the squawk and use the Notes card. That is what it is for: recording that the part is ordered, that the aircraft is waiting on a hangar slot, or that you ran it again and it did not repeat, none of which mean the defect is fixed.",
          },
          {
            q: "Who can add a note to a squawk?",
            a: "Admins, owners and technicians, the same people who can verify or resolve one. Dispatchers, instructors, students and renters can read the thread on a squawk they can open, but cannot write to it.",
          },
          {
            q: "Can a note be edited or deleted?",
            a: "No, by anybody, including us. A note is part of the account of work on an aircraft, and an account that can be quietly changed afterwards is worth less than none. Correct a mistake by adding another note saying so.",
          },
          {
            q: "What is the difference between a note and the sign-off notes?",
            a: "Sign-off notes are the single paragraph the Resolve form asks for, describing what was done to clear the squawk. There is one of them and the next sign-off overwrites it. Notes are a running thread, each stamped with who wrote it and when, and nothing overwrites them.",
          },
          {
            q: "How long can a note be?",
            a: "2000 characters. The console counts down over the last 200 and both surfaces refuse a longer one with a message rather than a silent failure.",
          },
          {
            q: "Can a note be only a photo?",
            a: "Yes. A note needs a body, or files, or both. An empty note with nothing attached is still refused.",
          },
          {
            q: "Does adding a note notify anybody?",
            a: "No. Notes are a record, not a message. If somebody needs to know now, tell them; the note is what they read afterwards.",
          },
        ],
      },
      {
        slug: "book-an-aircraft-in-for-maintenance",
        title: "Book an aircraft in for maintenance",
        description:
          "Start a booking, choose the Maintenance type, pick the aircraft and the window, and save. Nobody is assigned to it, it blocks the whole window on the dispatch board, and it is never invoiced.",
        kind: "task",
        audience: ["Technicians", "Owners", "Admins", "Dispatchers"],
        seoQuery: "schedule aircraft maintenance downtime so nobody books it",
      },
      {
        slug: "why-cant-i-book-this-aircraft",
        title: "Why can't I book this aircraft?",
        description:
          "If the booking is refused with \"Resource is grounded\", the aircraft has been taken off the line and only an admin or a technician can put it back. Open squawks are a warning and never block a booking.",
        kind: "troubleshooting",
        audience: ["Instructors", "Students", "Renters", "Dispatchers"],
        seoQuery: "resource is grounded cannot book aircraft flight school",
      },
      {
        slug: "who-can-do-what-in-maintenance",
        title: "Who can do what in maintenance",
        description:
          "Admins, owners and technicians do the work, work orders included; only admins price lines and raise the invoice. Dispatchers can read every board but cannot sign anything off, and do not see work orders. Instructors, students and renters cannot open the Maintenance board, but they can open a single squawk write-up and see open squawks on the aircraft page.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians", "Instructors", "Students", "Renters"],
        seoQuery: "flight school technician and dispatcher permissions for maintenance",
      },
      {
        slug: "who-gets-maintenance-reminders-and-squawk-alerts",
        title: "Who gets maintenance reminders and squawk alerts",
        description:
          "On your own aircraft, only admins and technicians receive maintenance reminders and squawk alerts. On a customer's aircraft, technicians hear by their own setting and the aircraft's owners are reminded too. You can turn maintenance reminders off for yourself under Notifications. Squawk alerts cannot be turned off.",
        kind: "reference",
        audience: ["Owners", "Admins", "Technicians"],
        seoQuery: "turn off maintenance reminder emails for a flight school",
      },
      {
        slug: "troubleshooting-inspections-and-squawks",
        title: "Troubleshooting inspections and squawks",
        description:
          "Most maintenance surprises come down to four things: hour-based reminders only fire when a meter reading is recorded, a countdown that started from the wrong point, a character limit the form does not show you, and a grounding reason that was typed by hand.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Technicians", "Dispatchers"],
        seoQuery: "aircraft maintenance reminder not sending email or notification",
      },
    ],
  },
  {
    slug: "training",
    title: "Training and curriculum",
    navLabel: "Training",
    blurb: "Build a syllabus, enroll students, and keep the record the FAA asks for.",
    intro:
      "Courses, syllabus versions, enrollments, grading and sign-off, hour requirements, and endorsements. Start with the overview: the rest of this section builds on it.",
    icon: "GraduationCap",
    articles: [
      {
        slug: "how-training-works",
        title: "How training records work in AerScheduler",
        description:
          "The five pieces the training module is made of, and how a flight you already booked turns into a signed lesson, credited hours, and a record you can hand an inspector.",
        kind: "overview",
        audience: ["Owners", "Admins", "Instructors"],
        seoQuery: "flight school training records software how it works",
      },
      {
        slug: "part-61-vs-part-141",
        title: "Part 61 vs Part 141: what the setting changes",
        description:
          "Part 141 requires a published syllabus before enrolling, a certified record, and every FAA requirement met before graduation. Part 61 enforces none of it. The choice is made once per course and cannot be changed.",
        kind: "reference",
        audience: ["Owners", "Admins", "Instructors"],
        seoQuery: "part 61 vs part 141 flight training software",
      },
      {
        slug: "create-a-course",
        title: "Create a course",
        description:
          "Start from one of the four built-in syllabi, or from an empty course. Either way you choose Part 61 or Part 141 once, and you get a single editable draft called Rev A.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "create a flight training course syllabus template",
      },
      {
        slug: "build-a-syllabus",
        title: "Build a syllabus: stages, lessons and tasks",
        description:
          "Add stages, then lessons inside them, then the graded tasks inside a lesson. The control that matters most is Credits toward, because a lesson with nothing ticked credits no hours at all.",
        kind: "task",
        audience: ["Owners", "Admins", "Instructors"],
        seoQuery: "how to build a flight training syllabus",
      },
      {
        slug: "add-hour-requirements",
        title: "Add hour and landing requirements to a course",
        description:
          "Requirements are what a student must accumulate before graduating, tracked separately from lessons. Set the amount, where it comes from, and any simulator, transfer or recency limit.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "set flight hour requirements for a course",
      },
      {
        slug: "set-the-grading-scale",
        title: "Set the grading scale for a course",
        description:
          "Every course version has its own marks and decides which of them mean the lesson is complete. The default is S, U and I. Read the limits before you change it.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "change lesson grading scale flight school",
      },
      {
        slug: "publish-a-syllabus-version",
        title: "Publish a syllabus version, and change it later",
        description:
          "Publishing locks a version forever. To change a published syllabus you create a new version, publish that, and retire the old one. Students already enrolled finish on the version they started.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "edit a published syllabus flight school",
      },
      {
        slug: "enroll-a-student",
        title: "Enroll a student in a course",
        description:
          "Open the course, check which version is selected, then Enroll a student. The student is pinned to that exact version for the whole course.",
        kind: "task",
        audience: ["Owners", "Admins", "Instructors"],
        seoQuery: "enroll a student in a course flight school software",
      },
      {
        slug: "course-enrollment-fee",
        title: "Charge a course enrollment fee",
        description:
          "Set one amount per course and the wording that lands on the invoice. Each student records that amount as owed on the day they enroll, and it is billed in one click.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "charge a course enrollment fee flight school",
      },
      {
        slug: "grade-a-lesson-at-close-out",
        title: "Grade a lesson when you close out the flight",
        description:
          "The intended path. Close out the booking as usual, then grade and sign the lesson in the Training record section. Flight and ground hours are already filled in from the Hobbs and the briefing time.",
        kind: "task",
        audience: ["Instructors", "Admins"],
        seoQuery: "grade a training lesson after a flight",
        faqs: [
          {
            q: "Can I sign a lesson that already has a draft on another flight?",
            a: "Yes. Sign takes that unsigned draft over for this booking and uses this flight's hours. The other close-out will show the lesson signed here.",
          },
          {
            q: "The syllabus is already finished. Can I still sign this flight?",
            a: "Yes. Pick the completed lesson and Sign again. That records another dual on the same lesson, the same way a U retake does.",
          },
        ],
      },
      {
        slug: "grade-a-lesson-from-a-training-record",
        title: "Grade a lesson from a student's training record",
        description:
          "Open the student's record, find the lesson, then save a draft or save and sign. Signing freezes the record and posts its hours to every requirement the lesson credits.",
        kind: "task",
        audience: ["Instructors", "Admins"],
        seoQuery: "record a training lesson grade student record",
      },
      {
        slug: "grade-lessons-offline-on-the-app",
        title: "Grade lessons offline on the iPhone app",
        description:
          "Grade at the aircraft with no signal. The grade is stored on the phone and syncs when you are back. Open the student once while online first, or the screen will not draw.",
        kind: "task",
        audience: ["Instructors", "Admins"],
        seoQuery: "grade flight lesson offline app",
      },
      {
        slug: "correct-a-signed-lesson",
        title: "Correct a signed lesson record",
        description:
          "A signed record can never be edited. Amend it instead: the original stays on the record struck through and a correction is created beside it. The hours come back only when you sign the correction.",
        kind: "task",
        audience: ["Instructors", "Admins"],
        seoQuery: "fix a signed training record mistake",
      },
      {
        slug: "credit-prior-training",
        title: "Credit prior training and simulator time",
        description:
          "Post credit against a requirement for training done at another school or in a device. Enter the date it was actually flown, not today.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "give a student credit for previous flight training",
      },
      {
        slug: "read-a-training-record",
        title: "Read a training record: lessons, hours and the ledger",
        description:
          "What each tab of a student's record means, why lessons complete and hours can disagree, and why a requirement can show fewer hours than the student actually flew.",
        kind: "reference",
        audience: ["Owners", "Admins", "Instructors", "Students"],
        seoQuery: "student training record progress hours flight school",
      },
      {
        slug: "graduate-or-end-an-enrollment",
        title: "Graduate a student, or end an enrollment",
        description:
          "Certify the record first if the course is Part 141, then graduate. Terminated and transferred enrollments keep everything already recorded.",
        kind: "task",
        audience: ["Owners", "Admins"],
        seoQuery: "graduate a student flight training course",
      },
      {
        slug: "sign-an-endorsement",
        title: "Sign an endorsement",
        description:
          "Pick a template, fill in every blank, add your certificate number, and sign. The text is stored exactly as you signed it, and the endorsement belongs to the pilot rather than to a course.",
        kind: "task",
        audience: ["Instructors", "Admins"],
        seoQuery: "sign a solo endorsement flight instructor software",
      },
      {
        slug: "endorsements-about-to-expire",
        title: "Find endorsements about to expire",
        description:
          "The Endorsement expirations report and the dashboard tile are the durable list. The nightly email is a convenience and is only sent once per stage.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors"],
        seoQuery: "endorsement expiration report flight school",
      },
      {
        slug: "my-training-for-students",
        title: "See your training progress and sign your lessons",
        description:
          "My training shows every course you are on, how far through the syllabus you are, the hours you still need, and any lesson waiting for your signature.",
        kind: "task",
        audience: ["Students", "Renters", "Instructors"],
        seoQuery: "student flight training progress app sign lesson",
      },
      {
        slug: "who-can-do-what-in-training",
        title: "Who can see and do what in Training",
        description:
          "What each role can do on its own, what the four training grants add, and the two places the screen offers a button the server will refuse.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors"],
        seoQuery: "training permissions flight school roles instructor",
      },
      {
        slug: "training-records-for-an-faa-inspection",
        title: "Pull training records for an FAA inspection",
        description:
          "The Training records report is the log to hand an inspector. Set the range, filter to the student, add the columns you need, and export.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers"],
        seoQuery: "faa 141 training records report export",
      },
      {
        slug: "part-61-goal-tracker",
        title: "Track Part 61 FAA hour minimums without a syllabus",
        description:
          "Pick a Private Pilot, Instrument Rating, or Commercial Pilot goal to track completed AerScheduler hours and prior flight time against FAA Part 61 minimums.",
        kind: "task",
        audience: ["Students", "Instructors"],
        seoQuery: "part 61 private pilot hour tracker 61.109 flight school",
        faqs: [
          {
            q: "Can I add hours I flew at another school before joining AerScheduler?",
            a: "Yes. Use Add prior hours on the goal tracker to include prior total, dual, and solo hours in your progress bars.",
          },
        ],
      },
      {
        slug: "training-troubleshooting",
        title: "Training: why it did that",
        description:
          "The behaviour people email about most: hours that will not count, buttons that are disabled, sections that never appear, and numbers that went down.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students"],
        seoQuery: "aerscheduler training records not counting hours",
      },
    ],
  },
  {
    slug: "reports",
    title: "Reports and analytics",
    navLabel: "Reports",
    blurb: "Run the numbers, save the view, and see who changed what.",
    intro:
      "The built-in reports, the filters and groupings that shape them, saved views, scheduled email, the dashboard, and the audit trail.",
    icon: "BarChart3",
    articles: [
      {
        slug: "how-reporting-works",
        title: "How reporting works in AerScheduler",
        description:
          "One Reports page holds 19 built-in reports, your own Overview dashboard, and the emails that go out on a schedule. Four ideas explain the rest: report, category, saved view, and date basis.",
        kind: "overview",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "AerScheduler reports and analytics",
      },
      {
        slug: "run-a-report",
        title: "Run a report and filter the results",
        description:
          "Pick a report from the left rail, set the date range, then use Filters to narrow it. Read the small caption under the toolbar first: it tells you which date the range applies to.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "how to filter a report in AerScheduler",
      },
      {
        slug: "group-a-report",
        title: "Group a report to rank aircraft, instructors, or students",
        description:
          "Group by collapses the rows into one line per aircraft, instructor, customer, or day, and adds a share bar so the ranking is obvious. It lives in the Filters menu, next to the column picker.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "group a flight school report by aircraft",
      },
      {
        slug: "export-a-report-to-csv",
        title: "Export a report to CSV or PDF",
        description:
          "Set the report up the way you want it and click Export. CSV is for a spreadsheet, PDF is for the copy somebody hands over. Both hold every matching row, not just the page on screen.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "export flight school report to csv excel",
      },
      {
        slug: "save-a-report-view",
        title: "Save a report as a view, and share it with the school",
        description:
          "A saved view remembers the filters, grouping, columns, sort, and dates that were on screen. It is how a school turns a handful of reports into the thirty it actually asks for.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "save a custom report in AerScheduler",
      },
      {
        slug: "email-a-report-on-a-schedule",
        title: "Email a report to yourself or your accountant on a schedule",
        description:
          "Save the report as a view, then click the clock icon beside it. AerScheduler emails that view as a CSV every day, week, or month, at an hour on your school's clock.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "email a report automatically every week flight school",
      },
      {
        slug: "scheduled-report-not-arriving",
        title: "A scheduled report did not arrive",
        description:
          "Open Reports, then Scheduled reports, and read the last line on the card. It tells you when the last email went, that nothing has gone yet, or exactly why the last send failed.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Dispatchers"],
        seoQuery: "scheduled report email not sending flight school",
      },
      {
        slug: "build-your-overview-dashboard",
        title: "Build your dashboard",
        description:
          "Your dashboard is your own, not the school's, and the same board is on Dashboard and on Reports \u2192 Overview. Click Customise to move, resize, add, or remove tiles, then Done to save. Nothing is stored until you press Done.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "customize reports dashboard flight school",
      },
      {
        slug: "needs-attention",
        title: "Work the Needs attention list",
        description:
          "The Needs attention tile counts what is genuinely outstanding: overdue invoices, debt over 90 days, flights flown but never invoiced, flights awaiting close-out, grounded aircraft, open squawks, and anything expiring. Click one and the report opens already filtered.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "flights flown but not invoiced flight school",
      },
      {
        slug: "member-and-aircraft-activity",
        title: "See one student's hours or one aircraft's utilization",
        description:
          "You do not need a report for a single person or a single tail. Open the member and choose Activity, or open the aircraft and choose Utilization. Each has its own date range.",
        kind: "task",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "how many hours has a student flown AerScheduler",
      },
      {
        slug: "audit-log",
        title: "Find out who changed something",
        description:
          "Audit Logs records who did what, from which surface, and exactly which fields moved. It is owner and admin only. Anyone who can see a booking can read that booking's own Activity timeline instead.",
        kind: "task",
        audience: ["Owners", "Admins", "Instructors", "Students"],
        seoQuery: "who cancelled this reservation flight school",
      },
      {
        slug: "report-catalog",
        title: "Every report, and what it counts",
        description:
          "The 19 built-in reports, the category each sits in, the date its range applies to, and the window it opens on. Use it to pick the right report the first time.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "list of flight school reports AerScheduler",
      },
      {
        slug: "who-can-see-which-reports",
        title: "Who can see which reports",
        description:
          "Reporting permissions come from one thing: the category a report sits in. Financial is owner and admin only. Dispatchers get everything else except the maintenance shop's reports. Technicians get Fleet and Maintenance shop.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Instructors", "Students", "Renters", "Technicians"],
        seoQuery: "can a dispatcher see revenue reports flight school",
      },
      {
        slug: "date-ranges-and-time-zones",
        title: "Date ranges, date basis, and your school's time zone",
        description:
          "Every reporting window is measured on your school's clock, and every report states which date the window applies to. Set the time zone once, then read the caption on each report.",
        kind: "reference",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "flight school report wrong dates time zone",
      },
      {
        slug: "numbers-dont-match",
        title: "Report numbers that look wrong",
        description:
          "The usual reasons two AerScheduler numbers disagree, in the order people hit them. Nearly all of them come down to which date the window applies to, or a flight that was never closed out.",
        kind: "troubleshooting",
        audience: ["Owners", "Admins", "Dispatchers", "Technicians"],
        seoQuery: "flight school report numbers do not match",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Lookups                                                             */
/* ------------------------------------------------------------------ */

export function getSection(slug: string): DocSection | undefined {
  return DOC_SECTIONS.find((s) => s.slug === slug);
}

export function getArticle(
  sectionSlug: string,
  articleSlug: string
): { section: DocSection; article: DocArticle } | undefined {
  const section = getSection(sectionSlug);
  const article = section?.articles.find((a) => a.slug === articleSlug);
  if (!section || !article) return undefined;
  return { section, article };
}

export function articleHref(sectionSlug: string, articleSlug: string): string {
  return `/docs/${sectionSlug}/${articleSlug}`;
}

/** Flat, in nav order. Used for prev/next and for the sitemap. */
export function allArticles(): { section: DocSection; article: DocArticle; href: string }[] {
  return DOC_SECTIONS.flatMap((section) =>
    section.articles.map((article) => ({
      section,
      article,
      href: articleHref(section.slug, article.slug),
    }))
  );
}

export function neighbours(sectionSlug: string, articleSlug: string) {
  const flat = allArticles();
  const index = flat.findIndex(
    (entry) => entry.section.slug === sectionSlug && entry.article.slug === articleSlug
  );
  return { previous: flat[index - 1], next: flat[index + 1] };
}

/** Every docs route, for the sitemap. */
export function docRoutes(): string[] {
  return [
    "/docs",
    ...DOC_SECTIONS.map((s) => `/docs/${s.slug}`),
    ...allArticles().map((entry) => entry.href),
  ];
}

export function articleCount(): number {
  return allArticles().length;
}

/* ------------------------------------------------------------------ */
/* Nav links                                                           */
/* ------------------------------------------------------------------ */

/**
 * Documentation entries for the Resources mega-menu and the footer.
 *
 * Shaped like `ResourceLink` but declared here rather than in `lib/resources.ts`
 * so the descriptions live next to the sections they describe. `resources.ts`
 * imports this; the reverse import is type-only and erased, so the pair is not
 * a runtime cycle (same arrangement as `lib/developers.ts`).
 */
export const DOC_LINKS: { href: string; label: string; description: string }[] = [
  {
    href: "/docs",
    label: "All documentation",
    description: "How to use every part of AerScheduler, step by step.",
  },
  ...DOC_SECTIONS.map((section) => ({
    href: `/docs/${section.slug}`,
    label: section.navLabel,
    description: section.blurb,
  })),
];

/**
 * The handful of help articles worth a permanent seat in the Resources menu.
 *
 * These are not the most-read pages, they are the most USEFUL pages to somebody
 * still deciding: each one answers a question a prospect asks on a sales call,
 * and answers it by naming real screens rather than selling. "Which reservation
 * type should I use" and "every report, and what it counts" do more to close a
 * shopper than a fourth marketing page would.
 *
 * There is a second, colder reason. The nav renders on every page of the site,
 * so anything listed here earns a site-wide internal link. Spending four of
 * those on deep documentation pulls the docs out of the orphan tier they sit in
 * when the only route to them is the /docs hub.
 *
 * Resolved against the registry rather than hand-written, so a retitled article
 * cannot leave a stale label in the nav, and a deleted one fails the build here
 * instead of shipping a dead menu entry.
 */
const POPULAR_DOC_PAGES: { section: string; slug: string; label?: string }[] = [
  { section: "getting-started", slug: "set-up-your-school", label: "Set up your school" },
  { section: "scheduling", slug: "reservation-types", label: "Which reservation type?" },
  { section: "billing", slug: "how-billing-works", label: "How billing works" },
  { section: "reports", slug: "report-catalog", label: "Every report, explained" },
  {
    section: "getting-started",
    slug: "roles-and-permissions",
    label: "Roles and permissions",
  },
];

export const POPULAR_DOC_LINKS: { href: string; label: string; description: string }[] =
  POPULAR_DOC_PAGES.map((entry) => {
    const found = getArticle(entry.section, entry.slug);
    if (!found) {
      throw new Error(
        `POPULAR_DOC_LINKS points at /docs/${entry.section}/${entry.slug}, which is not in DOC_SECTIONS. Fix the reference or drop the entry.`
      );
    }
    return {
      href: articleHref(entry.section, entry.slug),
      label: entry.label ?? found.article.title,
      description: found.article.description,
    };
  });
