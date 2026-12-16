import { AppShell } from "@astryxdesign/core/AppShell";
import { VStack } from "@astryxdesign/core/Stack";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ServiceArt } from "@/components/service-art";
import { StoryPlayback } from "@/components/story-playback";
import { StructuredData } from "@/components/structured-data";
import { SurfaceLight } from "@/components/surface-light";
import { AxisLabel } from "@/components/axis-label";
import { Icon } from "@/components/symbol";
import { pageMetadata, organization, origin } from "@/lib/site";

export const metadata = pageMetadata(
  "/services",
  "Web development, design and workflow automation | pr-axis",
  "Explore custom websites, web and mobile apps, UI/UX design and automation for service businesses. See what to build first and how to request an estimate.",
);

const work = [
  {
    id: "design",
    title: "Brand and interface design",
    label: "Design",
    summary:
      "Give your business a consistent look across your logo, website and app. We design visual identities, graphics and user interfaces, from the first sketch to a clickable prototype.",
    example:
      "If visitors leave halfway through a booking, start by mapping the screens they see. A shorter form and a clearer confirmation can be tested before you invest in a rebuild.",
    brief:
      "Show us where visitors get stuck, or share a brand reference you like.",
    action: "Discuss a design project",
  },
  {
    id: "build",
    title: "Websites and mobile apps",
    label: "Development",
    summary:
      "A website helps customers find you and request a service. A web app lets them sign in, make changes and track work. A mobile app can put frequent tasks within reach in the field.",
    example:
      "A repair business might start with a website for quotes. When customers need to check the status of a repair, a web portal can give them that information without another call.",
    brief:
      "Tell us who will use it and the first thing they should be able to do.",
    action: "Discuss a website or app",
  },
  {
    id: "systems",
    title: "Internal tools and automation",
    label: "Internal systems",
    summary:
      "Bring schedules, orders and reports into a workspace built around your team. We design workflows that move information between steps and keep people in control of decisions.",
    example:
      "When a team approves an estimate, a workflow can turn the details into a work order, assign an owner and prepare a follow-up. Your staff can review the job without copying the same information twice.",
    brief: "Walk us through one repetitive task and the tools you use today.",
    action: "Discuss an internal tool",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <StructuredData
        items={[
          organization,
          ...work.map((item) => ({
            "@type": "Service",
            "@id": origin + "/services#" + item.id,
            name: item.title,
            serviceType: item.title,
            description: item.summary,
            provider: { "@id": organization["@id"] },
          })),
        ]}
      />
      <a href="#top" className="action primary skip">
        Skip to content
      </a>
      <SiteHeader />
      <AppShell variant="surface" height="auto" contentPadding={6}>
        <VStack gap={10} className="home service-page">
          <section id="top" className="chapter page-shell">
            <header className="chapter-title centered">
              <AxisLabel>Studio services</AxisLabel>
              <h1 className="h1">
                What do you want to build<em>?</em>
              </h1>
              <p className="blurb">
                Start with the task you want to make easier for your customers
                or your team.
              </p>
              <nav className="guide-nav" aria-label="Find a service">
                {work.map(({ id, label }) => (
                  <a className="text-link" key={id} href={"#" + id}>
                    {label} <Icon name="down" size={15} />
                  </a>
                ))}
              </nav>
            </header>
          </section>
          {work.map(({ id, title, label, summary, example, brief, action }) => (
            <section
              className="chapter page-shell split service-detail"
              id={id}
              key={id}
            >
              <ServiceArt kind={id} />
              <article className="chapter-title">
                <AxisLabel>{label}</AxisLabel>
                <h2>
                  {title}
                  <em>.</em>
                </h2>
                <p className="blurb">{summary}</p>
                <p>{example}</p>
                <p>{brief}</p>
                <Link href={`/?interest=${id}#contact`} className="text-link">
                  {action}
                  <Icon name="up" size={16} />
                </Link>
              </article>
            </section>
          ))}
          <section className="chapter page-shell split guide-end">
            <header className="chapter-title">
              <AxisLabel>Choosing a starting point</AxisLabel>
              <h2>
                CRM or custom build<em>?</em>
              </h2>
            </header>
            <section>
              <p>
                If your team mainly handles inquiries, appointments and
                follow-ups, take a look at the pr-axis CRM pilot. For a workflow
                with its own approvals, customer portal or reporting rules, tell
                us how it works today.
              </p>
              <p>
                We estimate custom projects based on the work involved,
                integrations and timing. You can ask for an estimate without
                choosing a service first.
              </p>
              <nav className="guide-nav" aria-label="Next steps">
                <Link className="action primary" href="/#contact">
                  Request an estimate <Icon name="up" size={16} />
                </Link>
                <Link className="text-link" href="/product">
                  Explore the CRM <Icon name="right" size={16} />
                </Link>
              </nav>
            </section>
          </section>
        </VStack>
      </AppShell>
      <SiteFooter />
      <StoryPlayback />
      <SurfaceLight />
    </>
  );
}
