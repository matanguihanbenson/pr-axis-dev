"use client";

import { Suspense, useCallback, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { ESTIMATE_SERVICES } from "@/lib/estimate-helpers";
import { PILLARS, serviceKey } from "@/lib/services";
import { Icon } from "./symbol";
import { Estimate } from "./estimate";
import type { ServiceSlug } from "@/lib/offerings";
import { studioServices } from "@/lib/workspace";

const NOT_SURE = "not-sure";
const serviceOpenings: Record<ServiceSlug, string> = {
  "ui-ux-design": "I’d like help with UI and UX design.",
  "web-development": "I’d like to discuss a website or web app.",
  "mobile-app-development": "I’d like to discuss a mobile app.",
  "custom-software": "I’d like to discuss custom software.",
  "workflow-automation": "I’d like to automate a workflow.",
  "internal-tools": "I’d like to build an internal tool.",
};
const prompts = new Map([
  ...Object.entries(serviceOpenings),
  ["pilot", "I’d like to try the CRM pilot."],
  ["design", "I’d like help with a design project."],
  ["build", "I’d like to build a website or app."],
  ["systems", "I’d like to discuss a custom internal system."],
]);

type InquirySource =
  | { kind: "services"; keys: string[] }
  | { kind: "interest"; prompt: string }
  | { kind: "general" };

// Keep the form in the static HTML so #contact works before hydration.
// Only the small query reader needs a Suspense boundary.
function StartFromQuery({
  onStart,
}: {
  onStart: (source: InquirySource) => void;
}) {
  const params = useSearchParams();
  const services = params.get("services");
  const interest = params.get("interest");

  useEffect(() => {
    const prompt = prompts.get(interest ?? "");
    if (prompt) return onStart({ kind: "interest", prompt });

    const keys = (services ?? "")
      .split(",")
      .map((key) => key.trim())
      .filter((key) =>
        ESTIMATE_SERVICES.some((service) => service.key === key),
      );
    onStart(
      keys.length
        ? { kind: "services", keys: [...new Set(keys)] }
        : { kind: "general" },
    );
  }, [services, interest, onStart]);

  return null;
}

export function ContactForm() {
  const [showOptions, setShowOptions] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState<"name" | "email" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [receipt, setReceipt] = useState(false);
  const requestId = useRef<string | null>(null);
  const [sending, setSending] = useState(false);

  const startInquiry = useCallback((source: InquirySource) => {
    setShowOptions(source.kind === "services");
    setServices(source.kind === "services" ? source.keys : []);
    setSubmitted(false);
    setInvalid(null);
    setError(null);
    setMessage((draft) => {
      // Change only our suggested opening, preserving the visitor’s own words.
      const [opening, ...body] = draft.split("\n");
      const ownText = Array.from(prompts.values()).includes(opening)
        ? body.join("\n")
        : draft;
      if (source.kind !== "interest") return ownText;
      return ownText ? source.prompt + "\n" + ownText : source.prompt;
    });
  }, []);

  const toggleService = (key: string, checked: boolean) => {
    setServices((current) =>
      checked
        ? [...current.filter((item) => item !== key), key]
        : current.filter((item) => item !== key),
    );
  };

  const selections = services;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    setInvalid(null);

    if (!name.trim()) {
      setInvalid("name");
      event.currentTarget
        .querySelector<HTMLInputElement>("input[name=name]")
        ?.focus();
      setError("Add your name so we know who we are replying to.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setInvalid("email");
      event.currentTarget
        .querySelector<HTMLInputElement>("input[name=email]")
        ?.focus();
      setError("Add an email address we can reply to.");
      return;
    }

    if (message.trim().length > 5000) {
      setError("Please shorten the message before sending.");
      return;
    }
    requestId.current ??= crypto.randomUUID();
    setError(null);
    setSending(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          selections: selections.length ? selections : [NOT_SURE],
          requestId: requestId.current,
        }),
      });
      if (!response.ok) {
        const errors: Record<number, string> = {
          422: "Check your name and enter one valid email address.",
          429: "Please wait a few minutes before sending another inquiry.",
          503: "The form is temporarily unavailable. Please try again later.",
        };
        setError(
          errors[response.status] ??
            "We couldn’t confirm delivery. Your message is still here. Please try again.",
        );
        return;
      }
      const result = await response.json();
      if (!result.ok) throw new Error("Delivery failed");
      setReceipt(result.receipt === true);
      requestId.current = null;
      setSubmitted(true);
    } catch {
      setError(
        "That did not send. Check your connection and try again in a moment.",
      );
    } finally {
      setSending(false);
    }
  };

  const confirmation = useRef<HTMLElement>(null);
  useEffect(() => {
    if (submitted) confirmation.current?.focus();
  }, [submitted]);

  const serviceNames = ESTIMATE_SERVICES.filter((item) =>
    services.includes(item.key),
  ).map(
    (item) =>
      studioServices.find(([id]) => item.key.endsWith(":" + id))?.[1] ??
      item.name,
  );

  return (
    <>
      <Suspense fallback={null}>
        <StartFromQuery onStart={startInquiry} />
      </Suspense>
      {submitted ? (
        <section
          className="inquiry"
          id="inquiry"
          role="status"
          ref={confirmation}
          tabIndex={-1}
        >
          <h3>Thanks, your inquiry is in.</h3>
          <p>
            {receipt
              ? "Check your inbox for a confirmation from pr-axis. Our team will follow up by email."
              : "We’ll use the email you provided to talk through your project."}
          </p>
        </section>
      ) : (
        <form
          id="inquiry"
          className="inquiry"
          onSubmit={submit}
          noValidate
          data-clarity-mask="true"
          aria-label="Project inquiry"
        >
          <section className="fields">
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                value={name}
                aria-invalid={invalid === "name"}
                aria-describedby={invalid === "name" ? "form-error" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (invalid === "name") {
                    setInvalid(null);
                    setError(null);
                  }
                }}
              />
            </label>
            <label>
              Email
              <input
                name="email"
                autoComplete="email"
                type="email"
                required
                maxLength={254}
                value={email}
                aria-invalid={invalid === "email"}
                aria-describedby={
                  invalid === "email" ? "form-error" : undefined
                }
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (invalid === "email") {
                    setInvalid(null);
                    setError(null);
                  }
                }}
              />
            </label>
          </section>
          {showOptions && (
            <details>
              <summary>
                Services (optional) <Icon name="plus" size={18} />
              </summary>
              {services
                .filter((key) => key.startsWith("automate:"))
                .map((key) => (
                  <label key={key}>
                    <input
                      type="checkbox"
                      checked
                      onChange={() => toggleService(key, false)}
                    />
                    {ESTIMATE_SERVICES.find((item) => item.key === key)?.name}
                  </label>
                ))}
              {PILLARS.filter((pillar) => pillar.id !== "automate").map(
                (pillar) => (
                  <fieldset key={pillar.id}>
                    <legend>{pillar.label}</legend>
                    {pillar.services.map((service) => {
                      const key = serviceKey(pillar.id, service.id);
                      return (
                        <label key={key}>
                          <input
                            type="checkbox"
                            name={"need-" + service.id}
                            checked={services.includes(key)}
                            onChange={(e) =>
                              toggleService(key, e.target.checked)
                            }
                          />
                          {studioServices.find(
                            ([id]) => id === service.id,
                          )?.[1] ?? service.name}
                        </label>
                      );
                    })}
                  </fieldset>
                ),
              )}
            </details>
          )}
          {serviceNames.length > 0 && (
            <p className="picked">{serviceNames.join(", ")}</p>
          )}
          {!!selections.length && <Estimate selected={selections} />}
          <label>
            Message <small>(optional)</small>
            <textarea
              name="message"
              maxLength={5000}
              rows={3}
              placeholder="What would you like help with?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          {error && (
            <p id="form-error" role="alert">
              {error}
            </p>
          )}
          <footer>
            <button className="action primary" disabled={sending}>
              {sending ? "Sending…" : "Send inquiry"}{" "}
              <Icon name="up" size={16} />
            </button>
            <a href="/privacy">Privacy</a>
          </footer>
        </form>
      )}
    </>
  );
}
