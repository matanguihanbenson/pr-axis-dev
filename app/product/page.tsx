import { AxisLabel } from "@/components/axis-label";
import type { Metadata } from "next";
import { PilotLink } from "@/components/inquiry-link";
import { CrmFilm } from "@/components/product";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StoryPlayback } from "@/components/story-playback";
import { Examples } from "@/components/studio";
import { capabilities } from "@/lib/workspace";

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
        <section className="chapter page-shell split" id="top">
          <header className="chapter-title">
            <AxisLabel>CRM pilot</AxisLabel>
            <h1>A CRM tailored to your industry.</h1>
            <p className="blurb">
              See how a dental practice can turn a patient inquiry into a booked
              exam with a reminder. Your business can choose its own combination
              of tools.
            </p>
            <p className="blurb">
              We’re inviting service businesses to try the CRM and share
              feedback.
            </p>
            <PilotLink primary />
          </header>
          <CrmFilm sample="dental" />
        </section>
        <section className="chapter page-shell">
          <header className="chapter-title">
            <AxisLabel>Features</AxisLabel>
            <h2>From inquiry to follow-up.</h2>
          </header>
          <Examples stories={capabilities} label="CRM capabilities" detailed />
        </section>
        <section className="chapter page-shell split">
          <header className="chapter-title">
            <AxisLabel>Setup</AxisLabel>
            <h2>How your workspace takes shape.</h2>
          </header>
          <ol className="setup">
            <li>
              Once invited, create your account and choose your business type.
            </li>
            <li>
              Add your business description and logo. Choose the modules you
              need from the options for your industry, up to the included limit.
            </li>
            <li>
              Your workspace is configured automatically and ready after account
              verification. You can add paid modules later.
            </li>
          </ol>
        </section>
      </main>
      <SiteFooter />
      <StoryPlayback />
    </>
  );
}
