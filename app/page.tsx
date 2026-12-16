import { organization, pageMetadata, studioSummary, website } from "@/lib/site";
import { StructuredData } from "@/components/structured-data";
import { SurfaceLight } from "@/components/surface-light";
import { AxisLabel } from "@/components/axis-label";
import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { Signal } from "@/components/signal";
import { Icon } from "@/components/symbol";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Product, Studio } from "@/components/studio";
import { StoryPlayback } from "@/components/story-playback";

export const metadata = pageMetadata(
  "/",
  "pr-axis | Software and Automation Studio",
  studioSummary,
);

export default function Home() {
  return (
    <>
      <a href="#main" className="action primary skip">
        Skip to content
      </a>
      <StructuredData items={[website, organization]} />
      <SiteHeader />
      <main className="home" id="main">
        <Hero />
        <Product />
        <Studio />
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="chapter page-shell split"
        >
          <header className="chapter-title">
            <AxisLabel>Before you start</AxisLabel>
            <h2 id="faq-title">
              Frequently asked questions<em>.</em>
            </h2>
          </header>
          <Faq />
        </section>
        <section className="chapter page-shell split finale" id="contact">
          <header className="chapter-title" id="pricing">
            <AxisLabel id="process">Get in touch</AxisLabel>
            <h2>
              How can we help<em>?</em>
            </h2>
            <p className="blurb">
              Tell us about your project or ask about the CRM pilot. We’ll
              follow up by email.
            </p>
            <a className="text-link" href="mailto:hello@pr-axisdev.com">
              hello@pr-axisdev.com <Icon name="up" size={16} />
            </a>
          </header>
          <Signal />
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
      <StoryPlayback />
      <SurfaceLight />
    </>
  );
}
