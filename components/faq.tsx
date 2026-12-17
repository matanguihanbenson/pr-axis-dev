"use client";

import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { Text } from "@astryxdesign/core/Text";

const questions = [
  [
    "Will the CRM work for my industry?",
    "The walkthrough shows one example. Tell us how you handle a new inquiry, schedule work and follow up. We’ll check which tools fit your process and flag anything that would need custom work.",
  ],
  [
    "How do I join the CRM pilot?",
    "Choose “Ask about the pilot” and tell us what your business does. We’ll review your workflow and email you about the next steps. Sending an inquiry doesn’t create an account.",
  ],
  [
    "Can I hire you without using the CRM?",
    "Yes. You can work with us on a website, an app, a brand identity or an internal tool as a standalone project.",
  ],
  [
    "Do you work with clients outside the US?",
    "Yes. Include your location and time zone in your message so we can plan around your working hours.",
  ],
  [
    "How much will my project cost?",
    "The main factors are what you need built, the systems it connects to and your timeline. A short description of your goal, your current setup and any deadline helps us put together an estimate.",
  ],
] as const;

export function Faq({
  items = questions,
}: {
  items?: readonly (readonly [string, string])[];
}) {
  return (
    <CollapsibleGroup
      type="single"
      hasDividers
      density="spacious"
      className="questions"
    >
      {items.map(([question, answer]) => (
        <Collapsible
          key={question}
          value={question}
          trigger={
            <Text type="large" weight="medium" textWrap="pretty">
              {question}
            </Text>
          }
        >
          <Text as="p" color="secondary" textWrap="pretty">
            {answer}
          </Text>
        </Collapsible>
      ))}
    </CollapsibleGroup>
  );
}
