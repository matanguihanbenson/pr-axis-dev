import Link from "next/link";
import { StudioPage } from "@/components/studio-page";
import { AxisLabel } from "@/components/axis-label";
import { Icon } from "@/components/symbol";
import { Signal } from "@/components/signal";
import { ContactForm } from "@/components/contact-form";
import { organization, origin, pageMetadata } from "@/lib/site";

const description =
  "Contact pr-axis about a website, app, workflow automation or CRM pilot. Tell us what you need and where your team works.";
export const metadata = pageMetadata(
  "/contact",
  "Contact pr-axis | Project inquiries and estimates",
  description,
);

export default function ContactPage() {
  return (
    <StudioPage
      items={[
        {
          "@type": "ContactPage",
          name: "Contact pr-axis",
          url: origin + "/contact",
          description,
          about: { "@id": organization["@id"] },
        },
      ]}
    >
      <section
        id="top"
        className="chapter page-shell split finale studio-contact"
      >
        <header className="chapter-title">
          <AxisLabel>Contact pr-axis</AxisLabel>
          <h1 className="h1">
            What are you working on<em>?</em>
          </h1>
          <p className="blurb">
            Tell us who needs help, what’s slowing them down and when you’d like
            to get started. We’ll follow up by email.
          </p>
          <a className="text-link" href={"mailto:" + organization.email}>
            {organization.email} <Icon name="up" size={16} />
          </a>
        </header>
        <Signal />
        <ContactForm />
      </section>
      <section className="chapter page-shell split guide-end">
        <header className="chapter-title">
          <AxisLabel>Studio details</AxisLabel>
          <h2>
            Working together<em>.</em>
          </h2>
        </header>
        <article>
          <h3>Where do you work?</h3>
          <p>
            We work with clients across time zones. If you’d like to meet,
            include your city or time zone and a good time to talk.
          </p>
          <h3>Is this Praxis Dev?</h3>
          <p>
            Yes. If you know our studio as Praxis, we write our name pr-axis.
            You can reach us directly at {organization.email}.
          </p>
          <Link className="text-link" href="/resources#brief">
            How to write a project brief <Icon name="right" size={16} />
          </Link>
        </article>
      </section>
    </StudioPage>
  );
}
