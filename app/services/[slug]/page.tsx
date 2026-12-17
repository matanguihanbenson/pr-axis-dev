import Link from "next/link";
import { notFound } from "next/navigation";
import { StudioPage } from "@/components/studio-page";
import { ServiceArt } from "@/components/service-art";
import { AxisLabel } from "@/components/axis-label";
import { Faq } from "@/components/faq";
import { Icon } from "@/components/symbol";
import { findOffering, offerings } from "@/lib/offerings";
import { pageMetadata, organization, origin } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return offerings.map(({ slug }) => ({ slug }));
}
type PageProps = { params: Promise<{ slug: string }> };

async function serviceFor({ params }: PageProps) {
  const { slug } = await params;
  return findOffering(slug) ?? notFound();
}

export async function generateMetadata(props: PageProps) {
  const { slug, name, intro } = await serviceFor(props);
  return pageMetadata(
    "/services/" + slug,
    name + " for service businesses | pr-axis",
    intro,
  );
}

export default async function ServicePage(props: PageProps) {
  const { name, slug, intro, group, steps, example, questions, related } =
    await serviceFor(props);
  const next = findOffering(related)!;
  const url = origin + "/services/" + slug;
  const inquire = "/contact?interest=" + slug;
  const service = {
    "@type": "Service",
    "@id": url + "#service",
    url,
    name,
    serviceType: name,
    description: intro,
    provider: { "@id": organization["@id"] },
  };
  const crumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Services",
        item: origin + "/services",
      },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };
  return (
    <StudioPage key={slug} items={[service, crumbs]}>
      <section className="chapter page-shell split offering" id="top">
        <header className="chapter-title">
          <Link href="/services" className="back-link">
            <AxisLabel>All services</AxisLabel>
          </Link>
          <h1 className="h1">
            {name}
            <em>.</em>
          </h1>
          <p className="blurb">{intro}</p>
          <nav className="guide-nav" aria-label="Service options">
            <Link className="action primary" href={inquire}>
              Discuss a project <Icon name="up" size={16} />
            </Link>
            <a href="#example" className="text-link">
              See an example <Icon name="down" size={16} />
            </a>
          </nav>
        </header>
        <ServiceArt kind={group} />
      </section>
      <section id="example" className="chapter page-shell split guide-end">
        <header className="chapter-title">
          <AxisLabel>In practice</AxisLabel>
          <h2>
            {example}
            <em>.</em>
          </h2>
        </header>
        <ol className="setup">
          {steps.map(([title, description]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="chapter page-shell split guide-end">
        <header className="chapter-title">
          <AxisLabel>Planning a project</AxisLabel>
          <h2>
            Before we start<em>.</em>
          </h2>
          <nav className="guide-nav" aria-label="Project planning">
            <Link className="text-link" href={inquire}>
              Ask for an estimate <Icon name="up" size={16} />
            </Link>
            <Link className="text-link" href="/resources#brief">
              What to include <Icon name="right" size={16} />
            </Link>
          </nav>
        </header>
        <Faq items={questions} />
      </section>
      <nav
        className="chapter page-shell offering-index connections"
        aria-label="Related services"
      >
        <Link href={"/services/" + next.slug}>
          {next.name}
          <Icon name="right" />
        </Link>
        <Link href="/services">
          All services
          <Icon name="right" />
        </Link>
      </nav>
    </StudioPage>
  );
}
