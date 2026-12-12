import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FirstProduct, Process, Studio, Pilot } from "@/components/studio";
import { Actions } from "@/components/inquiry-link";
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
        <FirstProduct />
        <Studio />
        <Process />
        <Pilot />
        <section className="chapter page-shell split" id="contact">
          <header className="chapter-title closing" id="pricing">
            <p className="kicker">The next step</p>
            <h2>Where does work get scattered?</h2>
            <Actions form />
            <ol className="rail">
              <li>
                Tell us in the form or request a call. We’ll arrange a time by
                email.
              </li>
              <li>
                We’ll explore your workflow with you and identify the right
                product or service.
              </li>
              <li>
                You’ll receive a plan with the scope and price confirmed before
                any work begins.
              </li>
            </ol>
          </header>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </section>
      </main>
      <SiteFooter />
      <StoryPlayback />
    </>
  );
}
