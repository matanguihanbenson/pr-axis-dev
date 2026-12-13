import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { ESTIMATE_SERVICES } from "@/lib/estimate-helpers";
import { findAddOn, findPackage } from "@/lib/packages";
import { buildQuote } from "@/lib/quote";
import { inquiryEmails, type Inquiry } from "@/lib/inquiry-mail";

// Accept only a single mailbox, never a list or a header supplied by the form.
const mailbox =
  /^[a-z0-9.!#$%&'*+/=?^_\x60{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
function isMailbox(address: string) {
  return (
    address.length <= 254 &&
    mailbox.test(address) &&
    !address.startsWith(".") &&
    !address.includes("..") &&
    !address.includes(".@")
  );
}

function isKnownSelection(key: string) {
  if (key === "not-sure") return true;
  if (key.startsWith("package:")) return Boolean(findPackage(key.slice(8)));
  if (key.startsWith("addon:")) return Boolean(findAddOn(key));
  return ESTIMATE_SERVICES.some((service) => service.key === key);
}

function validate(body: unknown): Inquiry | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (!name || name.length > 120 || /[\r\n]/.test(name)) return null;
  if (!isMailbox(email) || message.length > 5000) return null;
  const picks = data.selections;
  if (!Array.isArray(picks) || !picks.length || picks.length > 30) return null;
  if (
    !picks.every(
      (key) =>
        typeof key === "string" && key.length <= 120 && isKnownSelection(key),
    )
  )
    return null;
  return { name, email, message, selections: [...new Set<string>(picks)] };
}

const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");

// A bounded per-instance throttle protects the public confirmation endpoint.
// A repeated submission uses the same Resend key even across server instances.
const recent = new Map<string, { until: number; ids: Set<string> }>();
function limited(key: string, id: string, max: number) {
  const now = Date.now();
  const found = recent.get(key);
  if (found && found.until > now) {
    if (found.ids.has(id)) return false;
    if (found.ids.size >= max) return true;
    found.ids.add(id);
  } else {
    if (recent.size >= 4096) recent.delete(recent.keys().next().value!);
    recent.set(key, { until: now + 10 * 60_000, ids: new Set([id]) });
  }
  return false;
}

const fail = (status: number) => NextResponse.json({ ok: false }, { status });

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  )
    return fail(415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (Number(request.headers.get("content-length")) > 48_000) return fail(413);
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400);
  }
  const inquiry = validate(body);
  if (!inquiry) return fail(422);

  const key = process.env.RESEND_API_KEY?.trim();
  const inbox = process.env.INQUIRY_TO_EMAIL?.trim() ?? "";
  const webhook = process.env.INQUIRY_WEBHOOK_URL?.trim();
  try {
    if (key && isMailbox(inbox)) {
      const id = digest(
        JSON.stringify([
          inbox,
          inquiry,
          typeof body.requestId === "string" ? body.requestId.slice(0, 64) : "",
        ]),
      );
      const ip = process.env.VERCEL ? request.headers.get("x-real-ip") : null;
      if (
        (ip && limited(digest(ip), id, 12)) ||
        limited(digest(inquiry.email.toLowerCase()), id, 3)
      )
        return fail(429);
      const emails = inquiryEmails(
        inquiry,
        inbox,
        id.slice(0, 8).toUpperCase(),
      );
      const response = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
          "Idempotency-Key": "inquiry/" + id,
        },
        body: JSON.stringify(emails),
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(10_000),
      });
      const result = await response.json();
      if (
        !response.ok ||
        !Array.isArray(result?.data) ||
        result.data.length !== emails.length ||
        !result.data.every((item: { id?: string }) => item?.id)
      ) {
        console.error("[inquiry] Resend batch failed", response.status);
        return fail(502);
      }
      return NextResponse.json({ ok: true, receipt: true });
    }

    // Keep existing webhook-only installations working. Never retry a failed
    // Resend request through a second channel, which could duplicate a lead.
    if (!webhook) return fail(503);
    const quote = buildQuote(inquiry.selections);
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...inquiry,
        receivedAt: new Date().toISOString(),
        estimate: quote ? { low: quote.low, high: quote.high } : null,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return fail(502);
    return NextResponse.json({ ok: true });
  } catch {
    console.error("[inquiry] Delivery failed");
    return fail(502);
  }
}
