import { AxisLabel } from "@/components/axis-label";
import Link from "next/link";
import type { SceneId } from "@/lib/workspace";
import { CrmFilm } from "./product";
import { ServiceScene } from "./service-scene";
import { PilotLink } from "./inquiry-link";
import { Icon } from "./symbol";

type Story = readonly [SceneId, string, string, string?];

export function Examples({
  stories,
  label,
  detailed = false,
}: {
  stories: readonly Story[];
  label: string;
  detailed?: boolean;
}) {
  return (
    <ul
      className={detailed ? "stories features" : "stories highlights"}
      aria-label={label}
    >
      {stories.map(([scene, title, description, anchor]) => (
        <li key={scene} id={anchor}>
          <ServiceScene id={scene} />
          <section>
            <h3>{title}</h3>
            <p>{description}</p>
          </section>
        </li>
      ))}
    </ul>
  );
}

export function Product() {
  return (
    <section id="product" className="chapter page-shell">
      <section className="split product-intro" id="demo">
        <header className="chapter-title">
          <AxisLabel id="automate">Our product</AxisLabel>
          <h2>A CRM that fits how you work.</h2>
          <p className="blurb">
            Choose your industry and the tools you need. Your CRM brings
            customer details, bookings and follow-ups into one place.
          </p>
          <Link className="action" href="/product">
            Explore CRM features <Icon name="right" size={17} />
          </Link>
        </header>
        <CrmFilm />
        <aside id="pilot" className="pilot">
          <p>
            We’re inviting service businesses to try the CRM and share feedback.
            Tell us what you do to see if the pilot fits.
          </p>
          <PilotLink />
        </aside>
      </section>
    </section>
  );
}

export function Studio() {
  return (
    <section id="services" className="chapter page-shell">
      <header className="chapter-title" id="offer">
        <AxisLabel>Services</AxisLabel>
        <h2>Need something built for you?</h2>
      </header>
      <Examples
        label="Custom work"
        stories={[
          [
            "ui-ux",
            "Design",
            "Brand identities, graphics and interfaces, from a first concept to a full redesign.",
            "design",
          ],
          [
            "mobile-apps",
            "Development",
            "Websites, web apps and mobile apps for your customers and your team.",
            "build",
          ],
          [
            "systems",
            "Internal systems",
            "Custom tools for the way your team handles orders, schedules and reports.",
          ],
        ]}
      />
    </section>
  );
}
