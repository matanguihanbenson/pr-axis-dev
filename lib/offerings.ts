// The service index, detail routes and sitemap all use the same slugs.
export const offerings = [
  {
    slug: "ui-ux-design",
    name: "UI and UX design",
    group: "design",
    intro:
      "Find out where people hesitate in your website or app. We turn a difficult task into a clickable prototype you can test before development.",
    example: "A shorter path to a booking",
    steps: [
      [
        "Watch a booking",
        "Ask someone to book a first visit on a phone. If they pause at a long intake form just to see available times, that’s where we start.",
      ],
      [
        "Try a different order",
        "A prototype lets them choose a service and a time first. The form asks only for the details the team needs to reserve the slot.",
      ],
      [
        "Check the awkward cases",
        "Try a fully booked day, an invalid number and a change of date. The final screens show how to recover without starting over.",
      ],
    ],
    questions: [
      [
        "Can we keep our logo and colors?",
        "Yes. We can use your existing brand and focus on screen layout, wording, navigation and how each action feels. If the identity itself needs work, we can scope that separately.",
      ],
      [
        "What can I give my developer?",
        "For a design handoff, we can include the approved screens, a clickable flow, reusable components and notes on mobile layouts, validation and empty states. We agree on the handoff before work starts.",
      ],
      [
        "Do I need a full redesign?",
        "A single flow is often enough to start. Pick an action customers struggle with, such as getting a quote, and test the revised version before deciding what else to change.",
      ],
    ],
    related: "web-development",
  },
  {
    slug: "web-development",
    name: "Web development",
    group: "build",
    intro:
      "Give customers a clear way to find your services and request a quote. We build responsive websites and web apps for service businesses.",
    example: "From a repair search to a quote",
    steps: [
      [
        "Find the right service",
        "A homeowner with a leaking tap can check what the plumber repairs, the areas covered and what information to have ready.",
      ],
      [
        "Describe the repair",
        "A short form asks for the location, a photo and a preferred time. If the photo won’t upload, the customer can still send the request.",
      ],
      [
        "Set expectations",
        "The website confirms the request, explains when to expect a reply and sends the details to the team’s inbox or CRM.",
      ],
    ],
    questions: [
      [
        "Do I need a website or a web app?",
        "A website works well when visitors read about a service and contact you. A web app makes sense when they return to sign in, change a booking or track work over time.",
      ],
      [
        "Can you rebuild my site on the same domain?",
        "Yes. We review your current pages and form destinations, keep useful URLs where possible and plan redirects for pages that move.",
      ],
      [
        "Can the website connect to our booking tool?",
        "Share the tool’s name and how you use it. We’ll check whether a direct booking link, an embedded calendar or a custom integration fits the job.",
      ],
    ],
    related: "ui-ux-design",
  },
  {
    slug: "mobile-app-development",
    name: "Mobile app development",
    group: "build",
    intro:
      "Help your team get work done away from a desk. We design and build iOS and Android apps around the tasks people repeat in the field.",
    example: "A site visit from a phone",
    steps: [
      [
        "Open the next job",
        "An installer sees the address, access instructions and the equipment needed for the next visit in one place.",
      ],
      [
        "Record the work",
        "On site, they take a photo, mark the checklist and flag any missing parts. A saved draft keeps the work visible if reception drops.",
      ],
      [
        "Hand off the report",
        "When the phone reconnects, the installer checks what synced. The office receives a completion report and can schedule a return visit if needed.",
      ],
    ],
    questions: [
      [
        "Would a mobile website be enough?",
        "For occasional bookings or a simple form, a responsive website may be enough. An app becomes more useful for repeat visits, push notifications, camera workflows or offline work.",
      ],
      [
        "Can the app work without a connection?",
        "We can plan which records stay on the device, which actions wait for a connection and what happens if the office edits a job at the same time. These choices affect the scope.",
      ],
      [
        "Should we start with iOS or Android?",
        "Look at the devices people already use. A team with company phones can often test on one platform first. A customer app may need both from the start.",
      ],
    ],
    related: "internal-tools",
  },
  {
    slug: "custom-software",
    name: "Custom software development",
    group: "build",
    intro:
      "Build a customer portal or business application around your own rules for quotes, approvals and delivery. Start with one job your current tools can’t handle.",
    example: "Approve a change without losing the quote",
    steps: [
      [
        "Keep the original terms",
        "A renovation client asks to change materials after approving a quote. The portal keeps the original quote and opens a separate change request.",
      ],
      [
        "Show the difference",
        "The client sees the added cost and revised completion date together. They can approve the change or ask a question against that version.",
      ],
      [
        "Release the right version",
        "The project lead sees who approved the change. Only the approved version updates the work order and the amount ready for billing.",
      ],
    ],
    questions: [
      [
        "How do I decide between a CRM and custom software?",
        "Start with a CRM if the main jobs are recording inquiries, scheduling and follow-up. A custom application is worth considering when several people need different permissions or the work depends on rules your CRM cannot express.",
      ],
      [
        "How do you estimate a custom application?",
        "We map the first complete task, who can do what, the data to bring across and any outside systems involved. A small first release gives us something specific to price.",
      ],
      [
        "Can we start with one part of our process?",
        "Yes. For a customer portal, the first release might let customers review and approve a quote while your team keeps its existing billing software.",
      ],
    ],
    related: "workflow-automation",
  },
  {
    slug: "internal-tools",
    name: "Internal tools",
    group: "systems",
    intro:
      "Give staff a shared view of jobs, schedules and exceptions. We build internal tools for teams that have outgrown a patchwork of spreadsheets.",
    example: "One dispatch board for the whole shift",
    steps: [
      [
        "Bring the schedule together",
        "A dispatch team starts with the day’s open jobs. Each row shows the time window, assigned crew and anything still missing.",
      ],
      [
        "Resolve a conflict",
        "When a crew member calls in sick, the dispatcher can see affected visits, check availability and reassign work from the same view.",
      ],
      [
        "Close the shift",
        "The next dispatcher can see which changes customers have confirmed, which calls still need making and who owns each one.",
      ],
    ],
    questions: [
      [
        "Can we keep using our spreadsheets at first?",
        "Yes. Start with one sheet and decide which fields the tool should own. A short parallel run can help reconcile the totals before you move the rest of the team.",
      ],
      [
        "Can managers and staff see different information?",
        "Yes. We map who can view, edit, assign and approve records. That might give crews a list of their own jobs while dispatch sees the full schedule.",
      ],
      [
        "What should I send for a first estimate?",
        "Describe a report or task that takes too long. A list of column names and a few made-up examples are enough to discuss the workflow. Leave out customer details.",
      ],
    ],
    related: "workflow-automation",
  },
  {
    slug: "workflow-automation",
    name: "Workflow automation",
    group: "systems",
    intro:
      "Connect the tools you already use. We automate routine handoffs, reminders and follow-ups while your team stays in charge of exceptions.",
    example: "Follow up only on open estimates",
    steps: [
      [
        "Start the clock",
        "When a team member sends an estimate, the workflow records the customer, the owner and a follow-up date in the CRM.",
      ],
      [
        "Check before sending",
        "At the scheduled time, it checks for a reply, booking or declined estimate. Any of those events stops the reminder.",
      ],
      [
        "Route the exceptions",
        "If the latest status is missing, the owner gets a review task. Otherwise the follow-up goes out once and the CRM records it.",
      ],
    ],
    questions: [
      [
        "Which task should we automate first?",
        "Choose a frequent task with a clear starting event and a predictable next step. Mapping a single follow-up is a good way to test the rules before expanding to other messages.",
      ],
      [
        "Do we have to replace our current software?",
        "Often you can keep it. Tell us which inbox, calendar, CRM or billing tool you use. We’ll check what each one can share and where a person still needs to step in.",
      ],
      [
        "How do we prevent duplicate reminders?",
        "We can give each reminder a unique reference, check for an earlier send and cancel queued messages when the customer replies. We test retries and late replies as part of that workflow.",
      ],
    ],
    related: "custom-software",
  },
] as const;

export type Offering = (typeof offerings)[number];
export type ServiceSlug = Offering["slug"];
export function findOffering(slug: string) {
  return offerings.find((service) => service.slug === slug);
}
