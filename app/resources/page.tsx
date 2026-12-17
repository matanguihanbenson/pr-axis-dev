import Link from "next/link";
import { StudioPage } from "@/components/studio-page";
import { AxisLabel } from "@/components/axis-label";
import { Icon } from "@/components/symbol";
import { origin, organization, pageMetadata } from "@/lib/site";

const description =
  "Practical guides for service businesses choosing a CRM, moving beyond spreadsheets, automating follow-ups and planning a software project.";
export const metadata = pageMetadata(
  "/resources",
  "CRM, automation and project planning guides | pr-axis",
  description,
);

const guides = [
  {
    id: "crm",
    topic: "Choosing software",
    title: "Do I need a CRM or custom software?",
    advice:
      "Write down the last five things your team did for a single customer. If most of the work involved recording a call, sending a quote, scheduling a visit or remembering to follow up, try that sequence in a CRM first.",
    example:
      "For a cleaning company, booking the next visit fits a CRM. If a building manager needs to approve changes for several sites with different spending limits, test that rule before committing. A small approval portal could sit alongside the CRM.",
    links: [
      ["Explore the CRM", "/product"],
      ["Custom software", "/services/custom-software"],
    ],
  },
  {
    id: "spreadsheets",
    topic: "Team operations",
    title: "How do I replace a shared spreadsheet?",
    advice:
      "Pick one sheet. Identify what each row represents, who can change its status and which field must be unique. Mark formulas that affect a real decision, like whether a crew is free for another job.",
    example:
      "For a trial run, use a copy with made-up data. Give two dispatchers the same job to edit and check how they notice each other’s changes. Before switching over, compare the open jobs and totals in both systems and choose one place for future edits.",
    links: [
      ["Internal tools", "/services/internal-tools"],
      ["Mobile apps for field teams", "/services/mobile-app-development"],
    ],
  },
  {
    id: "follow-ups",
    topic: "Customer communication",
    title: "When should a follow-up stop?",
    advice:
      "Start with a single event, such as sending a quote. Pick a waiting period and the person responsible. Then write down every reason to cancel the next message.",
    example:
      "Try three test customers. One accepts the quote, one replies with a question and one stays silent. Only the third should receive a reminder. Send the question to a person and check that a retry cannot send the same reminder twice.",
    links: [
      ["Workflow automation", "/services/workflow-automation"],
      ["CRM reminders", "/product#features"],
    ],
  },
  {
    id: "brief",
    topic: "Getting an estimate",
    title: "What should I include in a project brief?",
    advice:
      "Describe the person doing the work, how they do it today and what a successful first version would let them do. Mention any tools you need to keep, a deadline if you have one and which features can wait.",
    example:
      "“Our customers call us to reschedule a repair. We’d like them to choose a new slot from their confirmation email. We use Google Calendar and need to keep it. A mobile-friendly page is enough for the first version.”",
    links: [
      ["Send your brief", "/contact"],
      ["Web development", "/services/web-development"],
      ["UI and UX design", "/services/ui-ux-design"],
    ],
  },
] as const;

export default function ResourcesPage() {
  return (
    <StudioPage
      items={[
        {
          "@type": "CollectionPage",
          name: "Project planning guides",
          url: origin + "/resources",
          description,
          publisher: { "@id": organization["@id"] },
          hasPart: guides.map(({ title, id }) => ({
            "@type": "WebPageElement",
            name: title,
            url: origin + "/resources#" + id,
          })),
        },
      ]}
    >
      <section id="top" className="chapter page-shell">
        <header className="chapter-title centered">
          <AxisLabel>Resources</AxisLabel>
          <h1 className="h1">
            Planning your next project<em>.</em>
          </h1>
          <p className="blurb">
            Four practical guides to choosing software and deciding what to
            build first.
          </p>
        </header>
        <nav
          className="offering-index contents"
          aria-label="Project planning guides"
        >
          {guides.map(({ id, title }) => (
            <a href={"#" + id} key={id}>
              {title}
              <Icon name="down" size={17} />
            </a>
          ))}
        </nav>
      </section>
      {guides.map(({ id, title, topic, advice, example, links }) => (
        <section
          className="chapter page-shell split guide-end resource"
          id={id}
          key={id}
        >
          <header className="chapter-title">
            <AxisLabel>{topic}</AxisLabel>
            <h2>
              {title.slice(0, -1)}
              <em>?</em>
            </h2>
          </header>
          <article>
            <p className="blurb">{advice}</p>
            <p>{example}</p>
            <nav className="guide-nav" aria-label={topic}>
              {links.map(([label, href]) => (
                <Link href={href} key={href} className="text-link">
                  {label}
                  <Icon name="right" size={16} />
                </Link>
              ))}
            </nav>
          </article>
        </section>
      ))}
    </StudioPage>
  );
}
