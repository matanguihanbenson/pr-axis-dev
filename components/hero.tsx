import { Engine } from "./axis-engine";
import { Assembly } from "./assembly";
import { Actions } from "./inquiry-link";
import { Icon } from "./symbol";

export function Hero() {
  return (
    <>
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
              pr-axis dev offers service businesses a niche CRM, our first
              product, along with design and custom builds.
            </p>
            <Actions />
          </header>
          <Assembly>
            <Engine />
          </Assembly>
        </section>
      </section>
      <nav className="overview" aria-label="What we do">
        <ul className="page-shell">
          {(
            [
              ["target", "top", "Studio", "pr-axis dev"],
              ["layers", "product", "First product", "Niche CRM"],
              [
                "flow",
                "services",
                "Studio services",
                "Design and custom builds",
              ],
            ] as const
          ).map(([icon, id, label, detail]) => (
            <li key={id}>
              <a href={"#" + id}>
                <Icon name={icon} size={24} />
                <strong>
                  <small>{label}</small>
                  {detail}
                </strong>
                <Icon name="down" size={16} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
