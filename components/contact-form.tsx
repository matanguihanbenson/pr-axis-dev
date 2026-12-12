"use client";

import { Suspense, useCallback, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  PACKAGES,
  addOnKey,
  findPackage,
  formatAddOnPrice,
  packageKey,
} from "@/lib/packages";
import { ESTIMATE_SERVICES } from "@/lib/estimate-helpers";
import { PILLARS, formatMoney, serviceKey } from "@/lib/services";
import { buildQuote } from "@/lib/quote";
import { Icon } from "./symbol";
import { Estimate } from "./estimate";
import { requestEvent, type RequestKind } from "./inquiry-link";
import { studioServices } from "@/lib/workspace";

const NOT_SURE = "not-sure";
const call = "I’d like to arrange a call.";
const pilot = "I’m interested in the founding CRM pilot.";

/**
 * Reads ?package= and ?services= after hydration and on client-side navigation,
 * so a link from the pricing cards, a demo page, or Ask Marcus works from the
 * same page as well as from another route. It lives in its own component
 * because useSearchParams needs a Suspense boundary on a statically rendered
 * page. It is mounted before the form fields on purpose: on a fresh load the
 * browser jumps to #contact before React hydrates.
 */
function StartFromQuery({
  onPackage,
  onServices,
}: {
  onPackage: (slug: string) => void;
  onServices: (keys: string[]) => void;
}) {
  const params = useSearchParams();
  const slug = params.get("package");
  const services = params.get("services");

  useEffect(() => {
    if (slug && findPackage(slug)) {
      onPackage(slug);
      return;
    }
    if (!services) return;
    const keys = services
      .split(",")
      .map((key) => key.trim())
      .filter((key) =>
        ESTIMATE_SERVICES.some((service) => service.key === key),
      );
    if (keys.length > 0) onServices([...new Set(keys)]);
  }, [slug, services, onPackage, onServices]);

  return null;
}

export function ContactForm() {
  const [crm, setCrm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [choice, setChoice] = useState<string>(NOT_SURE);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const packageSlug = choice === NOT_SURE ? null : choice;
  const selectedPackage = packageSlug ? findPackage(packageSlug) : undefined;

  useEffect(() => {
    const handle = (event: Event) => {
      const kind = (event as CustomEvent<RequestKind>).detail;

      setMessage((previous) => {
        const rest = [call, pilot].reduce(
          (s, prefix) =>
            s.startsWith(prefix) ? s.slice(prefix.length).trimStart() : s,
          previous,
        );
        return (
          (kind === "call" ? call + " " : kind === "pilot" ? pilot + " " : "") +
          rest
        ).trimStart();
      });
      if (kind === "pilot") setCrm(true);
      setSubmitted(false);
      setInvalid(null);
      setError(null);
    };
    window.addEventListener(requestEvent, handle);
    return () => window.removeEventListener(requestEvent, handle);
  }, []);

  // A package link replaces the current choices: one clear starting point.
  const startFromPackage = useCallback((slug: string) => {
    setCrm(false);
    setChoice(slug);
    setServices([]);
    setAddOns([]);
    setSubmitted(false);
  }, []);

  // A service link does the same, for a project that fits no package.
  const startFromServices = useCallback((keys: string[]) => {
    setChoice(NOT_SURE);
    setCrm(false);
    setServices(keys);
    setAddOns([]);
    setSubmitted(false);
  }, []);

  const choosePackage = (value: string) => {
    setChoice(value);
    // Add-ons belong to a package, so a different package starts clean.
    setAddOns([]);
  };

  const toggleService = (key: string, checked: boolean) => {
    setServices((current) =>
      checked
        ? [...current.filter((item) => item !== key), key]
        : current.filter((item) => item !== key),
    );
  };

  const toggleAddOn = (key: string, checked: boolean) => {
    setAddOns((current) =>
      checked
        ? [...current.filter((item) => item !== key), key]
        : current.filter((item) => item !== key),
    );
  };

  const selections = [
    ...services,
    ...(packageSlug ? [packageKey(packageSlug)] : []),
    ...addOns,
  ];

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

    if (message.trim().length > (crm ? 4990 : 5000)) {
      setError("Please shorten the message before sending.");
      return;
    }
    const quote = buildQuote(selections.length ? selections : [NOT_SURE]);
    setError(null);
    setSending(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: [crm ? "Niche CRM" : "", message.trim()]
            .filter(Boolean)
            .join("\n"),
          selections: selections.length ? selections : [NOT_SURE],
          estimate: quote ? { low: quote.low, high: quote.high } : null,
        }),
      });
      if (!response.ok) throw new Error("not sent");
      setSubmitted(true);
    } catch {
      setError(
        "That did not send. Check your connection and try again in a moment.",
      );
    } finally {
      setSending(false);
    }
  };

  const [invalid, setInvalid] = useState<"name" | "email" | null>(null);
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
  if (crm) serviceNames.unshift("Niche CRM");

  return (
    <>
      <Suspense fallback={null}>
        <StartFromQuery
          onPackage={startFromPackage}
          onServices={startFromServices}
        />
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
          <p>We’ll use the email you provided to talk through your project.</p>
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
          <h3>
            {message.startsWith(call)
              ? "Request a call"
              : message.startsWith(pilot)
                ? "Pilot inquiry"
                : "Project inquiry"}
          </h3>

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
          <details>
            <summary>
              Product or services (optional) <Icon name="plus" size={18} />
            </summary>
            <label className="crm-choice">
              <input
                type="checkbox"
                name="need-niche-crm"
                checked={crm}
                onChange={(event) => setCrm(event.target.checked)}
              />
              Niche CRM
            </label>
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
                          onChange={(e) => toggleService(key, e.target.checked)}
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
          {serviceNames.length > 0 && (
            <p className="picked">{serviceNames.join(", ")}</p>
          )}
          {selectedPackage && (
            <label>
              Package <small>(optional)</small>
              <select
                name="package-choice"
                value={choice}
                onChange={(e) => choosePackage(e.target.value)}
              >
                <option value={NOT_SURE}>Not sure yet</option>
                {PACKAGES.map((bundle) => (
                  <option key={bundle.slug} value={bundle.slug}>
                    {bundle.name} · {formatMoney(bundle.price)}
                  </option>
                ))}
              </select>
            </label>
          )}
          {selectedPackage && (
            <fieldset>
              <legend>Optional add-ons</legend>
              {selectedPackage.addOns.map((addOn) => {
                const key = addOnKey(selectedPackage.slug, addOn.id);
                return (
                  <label key={key}>
                    <input
                      type="checkbox"
                      name={
                        "need-addon-" + selectedPackage.slug + "-" + addOn.id
                      }
                      checked={addOns.includes(key)}
                      onChange={(e) => toggleAddOn(key, e.target.checked)}
                    />
                    {addOn.label}, {formatAddOnPrice(addOn)}
                  </label>
                );
              })}
            </fieldset>
          )}
          {!crm && !!selections.length && <Estimate selected={selections} />}
          <label>
            Message <small>(optional)</small>
            <textarea
              name="message"
              maxLength={crm ? 4990 : 5000}
              rows={3}
              placeholder="For a call, include your time zone and availability."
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
