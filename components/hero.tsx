import { Engine } from "./axis-engine";
import { Assembly } from "./assembly";
import { Icon } from "./symbol";

export function Hero() {
  return (
    <section className="intro" id="top">
      <section className="page-shell intro-layout">
        <header className="pitch">
          <p className="kicker">Software and automation studio</p>
          <h1>
            You bring
            <br /> the idea,
            <br /> we build it<b>.</b>
          </h1>
          <p className="lead">
            We build software that helps service businesses manage customers,
            automate everyday work and run more efficiently.
          </p>
          <nav className="actions" aria-label="Get started">
            <a className="action primary" href="#product">
              Explore our work <Icon name="down" size={17} />
            </a>
            <a className="action" href="#contact">
              Talk to us <Icon name="up" size={17} />
            </a>
          </nav>
        </header>
        <Assembly>
          <Engine />
        </Assembly>
      </section>
    </section>
  );
}
