import { AxisLabel } from "@/components/axis-label";
import { Engine } from "./axis-engine";
import { Assembly } from "./assembly";
import { Icon } from "./symbol";

export function Hero() {
  return (
    <section className="intro" id="top">
      <section className="page-shell intro-layout">
        <header className="pitch">
          <AxisLabel>Software and automation studio</AxisLabel>
          <h1>
            You bring
            <br /> the idea,
            <br /> we build it<b>.</b>
          </h1>
          <p className="lead">
            pr-axis builds websites, apps and a CRM that helps service businesses turn
            inquiries into bookings.
          </p>
          <nav className="actions" aria-label="Get started">
            <a className="action primary" href="#product">
              See the CRM <Icon name="down" size={17} />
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
