import Link from "next/link";
import type { SceneId } from "@/lib/workspace";
import { Configurator } from "./product";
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
          <p className="kicker">Our product</p>
          <h2>One workspace for your business.</h2>
          <p className="blurb">
            Our CRM brings customer conversations, bookings and follow-ups
            together, with steps tailored to your industry.
          </p>
          <Link className="action" href="/product">
            Explore the CRM <Icon name="right" size={17} />
          </Link>
        </header>
        <Configurator />
        <aside id="pilot" className="pilot">
          <p>
            We’re inviting service businesses to try the CRM and share feedback.
          </p>
          <PilotLink />
        </aside>
      </section>
      <Examples
        label="What the CRM helps you do"
        stories={[
          [
            "text-back",
            "Capture missed inquiries",
            "Text back missed callers so they can tell you what they need.",
          ],
          [
            "booking",
            "Manage bookings and customers",
            "Keep each appointment with the customer’s details and history.",
          ],
          [
            "follow-ups",
            "Automate follow-ups",
            "Send a reminder when a customer hasn’t replied to a quote.",
            "automate",
          ],
        ]}
      />
    </section>
  );
}

export function Studio() {
  return (
    <section id="services" className="chapter page-shell">
      <header className="chapter-title" id="offer">
        <p className="kicker">Services</p>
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
