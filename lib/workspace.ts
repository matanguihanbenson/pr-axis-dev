export const navigation = [
  ["product", "Product"],
  ["services", "Services"],
  ["faq", "FAQ"],
] as const;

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
