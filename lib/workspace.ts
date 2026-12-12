export const navigation = [
  ["top", "Studio"],
  ["product", "Niche CRM"],
  ["services", "Studio services"],
  ["process", "AXISS"],
] as const;

// These are examples, not a list of available plans or an included module count.
export const examples = [
  {
    name: "HVAC",
    person: "Alex Morgan",
    job: "AC not cooling",
    label: "Service request",
    booking: "AC service",
    slot: "Tue, Jun 16 · 10 AM ET",
    stages: ["Inquiry", "Estimate", "Scheduled", "On site", "Complete"],
    tools: ["Contacts", "Booking", "Reviews"],
    next: "Send the arrival window",
  },
  {
    name: "Cleaning",
    person: "Jamie Lee",
    job: "Weekly house clean",
    label: "Quote",
    booking: "First clean",
    slot: "Wed, Jun 17 · 9 AM PT",
    stages: ["Quote", "Walkthrough", "First clean", "Complete", "Recurring"],
    tools: ["Pipeline", "Booking", "Follow-ups"],
    next: "Confirm the next clean",
  },
  {
    name: "Dental",
    person: "Sam Ellis",
    job: "New patient exam",
    label: "Patient inquiry",
    booking: "Dental exam",
    slot: "Thu, Jun 18 · 2 PM BST",
    stages: ["Inquiry", "Consultation", "Exam", "Treatment", "Recall"],
    tools: ["Contacts", "Messaging", "Follow-ups"],
    next: "Schedule a recall visit",
  },
  {
    name: "Plumbing",
    person: "Taylor Reed",
    job: "Leaking kitchen sink",
    label: "Callout",
    booking: "Repair visit",
    slot: "Fri, Jun 19 · 8 AM AEST",
    stages: ["Callout", "Dispatch", "Repair visit", "Complete", "Review"],
    tools: ["Messaging", "Booking", "Reviews"],
    next: "Text the arrival time",
  },
];

export const capabilities = [
  [
    "text-back",
    "Missed-call text-back",
    "Give callers a way to explain what they need by text.",
  ],
  [
    "booking",
    "Booking",
    "A customer picks a time and the visit goes straight on the calendar.",
  ],
  [
    "lead-capture",
    "Lead capture",
    "Turn each inquiry into a record with an owner and a next step.",
  ],
  ["pipeline", "Pipeline", "Track each quote from first inquiry to work won."],
  [
    "messaging",
    "Messaging",
    "Read texts and emails together in the order they arrived.",
  ],
  [
    "contacts",
    "Contacts",
    "Keep one history for each customer, even across repeat inquiries.",
  ],
  ["follow-ups", "Follow-ups", "Send a check-in when a quote goes unanswered."],
  [
    "automations",
    "Automations",
    "A booking can update the record and schedule a reminder in one run.",
  ],
  [
    "reviews",
    "Reviews",
    "Ask for feedback after a job and keep the reply with the record.",
  ],
  [
    "reporting",
    "Reporting",
    "See the week’s calls, replies and bookings, including gaps in follow-up.",
  ],
] as const;

// IDs match the existing form and quote engine. Public names have one source.
export const studioServices = [
  [
    "ui-ux",
    "UI and UX design",
    "Test a screen flow in a clickable prototype before you build.",
  ],
  [
    "brand",
    "Brand design",
    "Give your business a recognizable mark, type and colors.",
  ],
  [
    "graphics",
    "Graphic design",
    "Carry one visual identity across print, social and product graphics.",
  ],
  [
    "redesign",
    "Redesign",
    "Find where people get stuck and rework the experience.",
  ],
  [
    "websites",
    "Websites",
    "Give visitors a clear path from your offer to an inquiry.",
  ],
  [
    "web-apps",
    "Web apps",
    "Turn a repeated task into a tool your team can open in a browser.",
  ],
  [
    "mobile-apps",
    "Mobile apps",
    "Put a workflow in your customers’ hands on iOS and Android.",
  ],
  [
    "systems",
    "Internal systems",
    "Connect scattered records in one workspace for your team.",
  ],
] as const;

export type SceneId = (typeof capabilities | typeof studioServices)[number][0];

export const journey = [
  ["A", "Attract", "You’re here. See what fits."],
  ["X", "Explore", "Bring one task that slows you down."],
  ["I", "Identify", "Match it to the CRM, a design or a build."],
  ["S", "Show", "See the workspace or review a project plan."],
  ["S", "Start", "Set up the CRM yourself or start the agreed work."],
] as const;
