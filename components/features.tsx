import { capabilities } from "@/lib/workspace";
import { ServiceScene } from "./service-scene";
import { Icon } from "./symbol";

const groups = [
  ["Inquiries", "chat", ["text-back", "lead-capture", "messaging", "contacts"]],
  ["Booking", "calendar", ["pipeline", "booking", "automations"]],
  ["Follow-up", "review", ["follow-ups", "reviews", "reporting"]],
] as const;

// Native radio controls support keyboard navigation and work before hydration.
// Keep every scene mounted so the visibility observer can manage playback.
export function Features() {
  return (
    <fieldset className="features" aria-label="Explore CRM features by stage">
      {groups.map(([label, icon], index) => (
        <label key={label}>
          <input
            type="radio"
            name="stage"
            defaultChecked={index === 0}
            aria-controls={icon + "-features"}
          />
          <Icon name={icon} size={19} />
          {label}
        </label>
      ))}
      {groups.map(([label, icon, ids]) => (
        <ul id={icon + "-features"} aria-label={label} key={label}>
          {ids.map((id) => {
            const [, title, description] = capabilities.find(
              ([key]) => key === id,
            )!;
            return (
              <li key={id}>
                <ServiceScene id={id} />
                <section>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </section>
              </li>
            );
          })}
        </ul>
      ))}
    </fieldset>
  );
}
