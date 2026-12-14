import { AxisLabel } from "@/components/axis-label";
import type { Metadata } from "next";
import { PilotLink } from "@/components/inquiry-link";
import { Icon } from "@/components/symbol";
import { Features } from "@/components/features";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoryPlayback } from "@/components/story-playback";
import { Walkthrough } from "@/components/studio";
import { Signal } from "@/components/signal";

const title = "CRM for service businesses | pr-axis dev";
const description =
  "See how the CRM helps service businesses manage inquiries, bookings and follow-ups. Explore the features and ask about the pilot.";
const url = "https://pr-axisdev.com/product";
const images = ["https://pr-axisdev.com/axis-studio.png"];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    siteName: "pr-axis dev",
    title,
    description,
    url,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function ProductPage() {
  return (
    <>
      <a href="#main" className="action primary skip">
        Skip to content
      </a>
      <SiteHeader />
      <main className="home product-page" id="main">
        <section className="chapter page-shell split product-intro" id="top">
          <header className="chapter-title">
            <AxisLabel>CRM pilot</AxisLabel>
            <h1>
              A CRM tailored to your industry<em>.</em>
            </h1>
            <p className="blurb">
              See how a dental practice turns an inquiry into a booked exam with
              a reminder. Choose the tools that fit your own business.
            </p>
          </header>
          <Walkthrough dental />
          <footer className="product-actions">
            <PilotLink primary />
            <a className="text-link" href="#features">
              Explore features <Icon name="down" size={16} />
            </a>
          </footer>
        </section>
        <section className="chapter page-shell" id="features">
          <header className="chapter-title centered">
            <AxisLabel>Features</AxisLabel>
            <h2>
              From inquiry to follow-up<em>.</em>
            </h2>
          </header>
          <Features />
        </section>
        <section className="chapter page-shell split finale">
          <header className="chapter-title">
            <AxisLabel>Setup</AxisLabel>
            <h2>
              How your workspace takes shape<em>.</em>
            </h2>
          </header>
          <Signal />
          <ol className="setup">
            <li>
              <h3>Start with your business</h3>
              <p>
                Once invited, create your account and choose your business type.
              </p>
            </li>
            <li>
              <h3>Choose your tools</h3>
              <p>
                Add your description and logo, then choose the modules you need
                for your industry, up to the included limit.
              </p>
            </li>
            <li>
              <h3>Verify your account</h3>
              <p>
                Your workspace is set up automatically and ready after
                verification. You can add paid modules later.
              </p>
            </li>
          </ol>
          <footer className="product-actions">
            <p>
              We’re inviting service businesses to try the CRM and share
              feedback.
            </p>
            <PilotLink primary />
          </footer>
        </section>
      </main>
      <SiteFooter />
      <StoryPlayback />
    </>
  );
}
