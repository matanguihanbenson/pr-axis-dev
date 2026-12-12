"use client";

import { useState } from "react";
import { examples } from "@/lib/workspace";
import { Icon } from "./symbol";

export function Configurator() {
  const [choice, setChoice] = useState(0);
  const example = examples[choice];
  return (
    <section
      className="sample-workspace"
      id="adapt"
      aria-label="Sample CRM configuration"
    >
      <fieldset className="niches">
        <legend>Business type</legend>
        {examples.map(({ name }, i) => (
          <label key={name}>
            <input
              type="radio"
              name="niche"
              value={name}
              checked={i === choice}
              onChange={() => setChoice(i)}
            />
            {name}
          </label>
        ))}
      </fieldset>
      <article aria-live="polite" aria-atomic="true">
        <header>
          <strong>
            <Icon name="layers" size={18} /> {example.name}
          </strong>
          <small>Sample workspace</small>
        </header>
        <section className="workspace-detail">
          <ol className="rail" key={example.name}>
            {example.stages.map((s, i) => (
              <li key={s} aria-current={i === 2 ? "step" : undefined}>
                {s}
              </li>
            ))}
          </ol>
          <article>
            <h3>{example.person}</h3>
            <dl>
              <dt>{example.label}</dt>
              <dd>{example.job}</dd>
              <dt>{example.booking}</dt>
              <dd>{example.slot}</dd>
              <dt>Follow-up</dt>
              <dd>{example.next}</dd>
            </dl>
          </article>
        </section>
        <footer>
          <strong>Active modules</strong>
          <p>{example.tools.join(" · ")}</p>
        </footer>
      </article>
    </section>
  );
}
