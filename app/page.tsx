import { ContactForm } from "@/components/contact-form";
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
        <section className="chapter page-shell split" id="contact">
          <header className="chapter-title" id="pricing">
            <p className="kicker" id="process">
              Get in touch
            </p>
            <h2>What would you like to build?</h2>
            <p className="blurb">
              Tell us about your business and what you want to improve. We’ll
              help you figure out the next step.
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
