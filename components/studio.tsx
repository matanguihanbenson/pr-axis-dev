import { capabilities, journey, studioServices } from "@/lib/workspace";
import { Configurator } from "./product";
import { ServiceScene } from "./service-scene";
import { InquiryLink } from "./inquiry-link";

function Examples({ product = false }: { product?: boolean }) {
  const stories = product ? capabilities : studioServices;
  return (
    <ul
      className={product ? "stories features" : "stories projects"}
      aria-label={product ? "CRM capabilities" : "Design and custom builds"}
    >
      {stories.map(([id, title, description]) => (
        <li
          key={id}
          id={
            id === "ui-ux"
              ? "design"
              : id === "websites"
                ? "build"
                : id === "automations"
                  ? "automate"
                  : undefined
          }
        >
          <ServiceScene id={id} />
          <section>
            <h3>{title}</h3>
            <p>{description}</p>
          </section>
        </li>
      ))}
    </ul>
  );
}

// Supply this only when the destination and public terms are verified together.
type ProductAccess = { href: URL; label: string; terms: string };
export function FirstProduct({ access }: { access?: ProductAccess }) {
  return (
    <section id="product" className="chapter page-shell">
      <section className="split" id="demo">
        <header className="chapter-title">
          <p className="kicker">First product</p>
          <h2>A niche CRM for service businesses.</h2>
          <p className="blurb">
            Keep calls, appointments and follow-ups in one workspace that fits
            your line of work.
          </p>
          <ol className="setup">
            <li>Create an account and choose your business type.</li>
            <li>
              Add a description and logo. Choose from your niche’s default
              modules up to the included limit.
            </li>
            <li>
              Your workspace sets itself up. It’s ready as soon as your account
              is verified. You can add paid modules later.
            </li>
          </ol>
          {access && (
            <footer>
              <a className="action primary" href={access.href.toString()}>
                {access.label}
              </a>
              <p>{access.terms}</p>
            </footer>
          )}
        </header>
        <Configurator />
      </section>
      <Examples product />
    </section>
  );
}

export function Studio() {
  return (
    <section id="services" className="chapter page-shell">
      <header className="chapter-title" id="offer">
        <p className="kicker">Studio services</p>
        <h2>Also from the studio.</h2>
        <p className="blurb">
          Need a new identity or a custom tool? Bring the screen, site or task
          you’d like us to design or build.
        </p>
      </header>
      <Examples />
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="chapter page-shell">
      <header className="chapter-title">
        <p className="kicker">AXISS</p>
        <h2>How we work together.</h2>
      </header>
      <ol className="process">
        {journey.map(([letter, label, copy], index) => (
          <li key={label} aria-current={index === 0 ? "step" : undefined}>
            <b aria-hidden="true">{letter}</b>
            <h3>{label}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Pilot() {
  return (
    <section className="page-shell pilot" id="pilot">
      <header>
        <h2>Help shape the niche CRM.</h2>
        <p>
          We’re inviting service businesses to try the CRM in a founding pilot
          and tell us where it fits their work or falls short.
        </p>
      </header>
      <InquiryLink kind="pilot" form />
    </section>
  );
}
