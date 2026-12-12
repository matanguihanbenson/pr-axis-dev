"use client";

import { Icon } from "./symbol";

export type RequestKind = "call" | "assessment" | "pilot";
export const requestEvent = "studio-inquiry";
export function selectInquiry(kind: RequestKind) {
  window.dispatchEvent(new CustomEvent(requestEvent, { detail: kind }));
}
export function InquiryLink({
  kind,
  primary = false,
  form = false,
}: {
  kind: RequestKind;
  primary?: boolean;
  form?: boolean;
}) {
  return (
    <a
      className={primary ? "action primary" : "action"}
      href={form ? "#inquiry" : "#contact"}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        selectInquiry(kind);
        if (form)
          requestAnimationFrame(() => {
            document
              .querySelector<HTMLInputElement>("#inquiry input[name=name]")
              ?.focus({ preventScroll: true });
          });
      }}
    >
      {kind === "call"
        ? "Book a call"
        : kind === "pilot"
          ? "Ask about the pilot"
          : "Get an assessment"}
      <Icon name={kind === "call" ? "up" : "right"} size={17} />
    </a>
  );
}

export function Actions({ form = false }: { form?: boolean }) {
  return (
    <nav
      className="actions"
      aria-label={form ? "Inquiry options" : "Get started"}
    >
      <InquiryLink kind="assessment" primary form={form} />
      <InquiryLink kind="call" form={form} />
    </nav>
  );
}
