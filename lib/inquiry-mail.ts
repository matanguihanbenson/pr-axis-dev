import { brand } from "./brand";
import { buildQuote, formatQuoteRange } from "./quote";

export type Inquiry = {
  name: string;
  email: string;
  message: string;
  selections: string[];
};

// Always use the studio name, even when the environment value includes
// another display name. Normalize the two spellings of the no-reply mailbox.
function senderName() {
  const configured = process.env.PLATFORM_EMAIL_FROM?.trim();
  const address =
    configured?.match(/<([^<>]+)>$/)?.[1] ??
    configured ??
    "no-reply@pr-axisdev.com";
  const mailbox = address.trim().replace(/^no[-_.]?reply@/i, "no-reply@");
  if (!/^no-reply@pr-axisdev\.com$/i.test(mailbox))
    throw new Error("Invalid sender");
  return "pr-axis <" + mailbox.toLowerCase() + ">";
}
const site = "https://www.pr-axisdev.com";
const { ink, text, surface, accent, muted } = brand;

// Email clients don't load the site's CSS. Use the same palette with inline
// typography and a fluid table, with a text wordmark if images are disabled.
function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function layout(
  subject: string,
  reference: string,
  title: string,
  body: string,
  footnote: string,
) {
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${subject}</title>
</head><body style="margin:0;background:${ink};color:${text}">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="${ink}">
<tr><td align="center" style="padding:5% 3%">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="${surface}" style="max-width:36em;font:100%/1.6 Arial,Helvetica,sans-serif;color:${text};border-radius:1em;table-layout:fixed">
<tr><td style="padding:5% 7%;border-bottom:thin solid ${brand.raised}">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0">
<tr><td><a href="${site}" style="font:bold 1.42em Arial,Helvetica,sans-serif;letter-spacing:-.05em;text-decoration:none;color:${text}"><img src="${site}/apple-touch-icon.png" alt="" width="35" height="35" style="vertical-align:middle;border-radius:25%;border:0">&nbsp;pr-axis</a></td>
<td align="right" style="color:${muted};font:85% monospace;">#${reference}</td></tr></table>
</td></tr>
<tr><td style="padding:7%;overflow-wrap:anywhere;word-break:break-word">
<h1 style="color:${text};font-size:1.95em;letter-spacing:-.045em;line-height:1.14;margin:0 0 .7em">${title}<b style="color:${accent}">.</b></h1>
${body}
</td></tr>
<tr><td style="color:${muted};font-size:.85em;line-height:1.55;border-top:thin solid ${brand.raised};padding:5% 7%">${footnote}</td></tr>
</table>
</td></tr></table></body></html>`;
}

export function inquiryEmails(
  inquiry: Inquiry,
  inbox: string,
  reference: string,
) {
  const sender = senderName();
  const { name, email, message, selections } = inquiry;
  const quote = buildQuote(selections);
  const isPilot = message.startsWith("I’d like to try the CRM pilot.");
  const title = isPilot ? "CRM pilot inquiry" : "New project inquiry";
  const subject = `${title} · ${reference}`;
  const details = quote
    ? [
        ...quote.lines.map((line) => line.label + " · " + line.value),
        "Estimated total · " + formatQuoteRange(quote.low, quote.high),
      ].join("\n")
    : "";
  const note = message || "No message provided.";
  const reply = "Reply to this email to contact the visitor.";
  const lines = (value: string) => escape(value).replace(/\r\n?|\n/g, "<br>");
  const team = {
    from: sender,
    to: [inbox],
    reply_to: email,
    subject,
    text: [subject, name, email, note, details, reply]
      .filter(Boolean)
      .join("\n\n"),
    html: layout(
      subject,
      reference,
      title,
      `<p style="margin:0"><strong>${escape(name)}</strong><br>
      <a href="mailto:${escape(email)}" style="color:${accent}">${escape(email)}</a></p>
      <p style="margin:1.6em 0 0;padding-left:1em;border-left:medium solid ${accent}">${lines(note)}</p>
      ${details ? `<p style="margin:1.6em 0 0">${lines(details)}</p>` : ""}`,
      reply,
    ),
  };

  // Never relay arbitrary visitor content or private project details to an
  // unverified address. The reference connects both sides of the conversation.
  const receiptSubject = isPilot
    ? "We received your CRM pilot inquiry"
    : "We received your inquiry";
  const intro = isPilot
    ? "We’ll review how your business works and email you about whether the CRM pilot fits your needs."
    : "Your inquiry reached our team. We’ll review it and follow up by email to talk through the next steps.";
  const tip =
    "You can reply to this email with a link, a deadline or anything else you’d like us to know.";
  const footer = "If you didn’t send this inquiry, you can ignore this email.";
  const receipt = {
    from: sender,
    to: [email],
    reply_to: "hello@pr-axisdev.com",
    subject: receiptSubject,
    text: [
      "pr-axis · #" + reference,
      "Thanks for reaching out.",
      intro,
      "Want to add something?",
      tip,
      footer,
    ].join("\n\n"),
    html: layout(
      receiptSubject,
      reference,
      "Thanks for reaching out",
      `<p style="margin:0">${intro}</p>
      <p style="margin:1.8em 0 0;padding-left:1em;border-left:medium solid ${accent}"><strong>Want to add something?</strong><br>${tip}</p>`,
      footer,
    ),
  };
  return [team, receipt];
}
