import { AxisLabel } from "@/components/axis-label";
import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Product, Studio } from "@/components/studio";
import { StoryPlayback } from "@/components/story-playback";

export default function Home() {
  return (
    <>
      <a href="#main" className="action primary skip">
        Skip to content
      </a>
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
            <h2 id="faq-title">Frequently asked questions.</h2>
          </header>
          <Faq />
        </section>
        <section className="chapter page-shell split" id="contact">
          <header className="chapter-title" id="pricing">
            <AxisLabel id="process">Get in touch</AxisLabel>
            <h2>How can we help?</h2>
            <p className="blurb">
              Tell us about your project or ask about the CRM pilot. We’ll
              follow up by email.
            </p>
          </header>
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
      <StoryPlayback />
    </>
  );
}
