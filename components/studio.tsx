import Link from "next/link";
import { AxisLabel } from "./axis-label";
import { LightPath } from "./light-path";
import { CrmFilm } from "./product";
import { PilotLink } from "./inquiry-link";
import { ServiceArt } from "./service-art";
import { Icon } from "./symbol";

export function Walkthrough({ dental = false }: { dental?: boolean }) {
  const chapters = dental
    ? ["Modules", "Inquiry", "Booking", "Reminder"]
    : ["Setup", "Modules", "Inquiry", "Booking", "Review"];
  return (
    <section className="walkthrough" aria-label="CRM walkthrough">
      <CrmFilm sample={dental ? "dental" : "cleaning"} />
      <nav className="playback" aria-label="Walkthrough controls" hidden>
        <button
          type="button"
          className="transport"
          aria-label="Pause walkthrough"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />
            <path d="M3 1 15 8 3 15Z" />
          </svg>
        </button>
        {chapters.map((name) => (
          <button key={name} type="button" className="chapter-cue">
            {name}
            <svg width="100%" height="3" aria-hidden="true">
              <rect width="100%" height="100%" fill="currentColor" />
            </svg>
          </button>
        ))}
      </nav>
    </section>
  );
}

export function Product() {
  return (
    <section id="product" className="chapter page-shell">
      <section className="split product-intro" id="demo">
        <header className="chapter-title">
          <AxisLabel id="automate">Our product</AxisLabel>
          <h2>
            A CRM that fits how you work<em>.</em>
          </h2>
          <p className="blurb">
            Choose your industry and the tools you need. Keep customer details,
            bookings and follow-ups in one place.
          </p>
        </header>
        <Walkthrough />
        <footer className="product-actions">
          <Link className="action primary" href="/product">
            Explore CRM features <Icon name="right" size={17} />
          </Link>
          <aside id="pilot" className="pilot">
            <p>
              We’re inviting service businesses to try the CRM and share
              feedback.
            </p>
            <PilotLink />
          </aside>
        </footer>
      </section>
    </section>
  );
}

const services = [
  [
    "design",
    "Design",
    "Brand identities, graphics and interfaces, from a first concept to a full redesign.",
  ],
  [
    "build",
    "Development",
    "Websites, web apps and mobile apps for your customers and your team.",
  ],
  [
    "systems",
    "Internal systems",
    "Custom tools for the way your team handles orders, schedules and reports.",
  ],
] as const;

export function Studio() {
  return (
    <section id="services" className="chapter page-shell">
      <header className="chapter-title centered" id="offer">
        <AxisLabel>Services</AxisLabel>
        <h2>
          Need something built for you<em>?</em>
        </h2>
      </header>
      <LightPath />
      <ul className="portfolio" aria-label="Custom work">
        {services.map(([id, title, summary]) => (
          <li key={id} id={id}>
            <ServiceArt kind={id} />
            <section>
              <h3>
                <Link
                  href={`/?interest=${id}#contact`}
                  aria-label={`${title} — start an inquiry`}
                >
                  {title}
                  <Icon name="up" size={18} />
                </Link>
              </h3>
              <p>{summary}</p>
            </section>
          </li>
        ))}
      </ul>
      <footer className="service-guide">
        <Link className="text-link" href="/services">
          Explore our services <Icon name="right" size={17} />
        </Link>
      </footer>
    </section>
  );
}
