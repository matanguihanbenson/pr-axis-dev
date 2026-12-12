"use client";

import { studioServices } from "@/lib/workspace";
import { buildQuote, formatQuoteRange } from "@/lib/quote";

export function Estimate({ selected }: { selected: string[] }) {
  const quote = buildQuote(selected);

  if (!quote) {
    return (
      <div className="estimate" aria-live="polite">
        <span className="estimate__label">Rough estimate</span>
        <p className="p">Select a service to see a rough estimate.</p>
      </div>
    );
  }

  return (
    <div className="estimate" aria-live="polite">
      <span className="estimate__label">Rough estimate</span>
      <ul className="estimate__lines">
        {quote.lines.map((line) => (
          <li key={line.key}>
            <span>
              {studioServices.find(
                ([id]) =>
                  line.key === "design:" + id || line.key === "build:" + id,
              )?.[1] ?? line.label}
            </span>
            <span>{line.value}</span>
          </li>
        ))}
      </ul>
      <div className="estimate__total">
        <span>Total</span>
        <strong>{formatQuoteRange(quote.low, quote.high)}</strong>
      </div>
      {quote.savings.map((saving) => (
        <p key={saving} className="estimate__saving">
          {saving}
        </p>
      ))}
      <p className="estimate__note">Estimates are in US dollars.</p>
    </div>
  );
}
