# pr-axis

A Next.js introduction to the software and automation studio. The homepage covers the studio, CRM, custom work, frequently asked questions and inquiries. The [original reference audit](QA.md) documents the earlier design.

## Local setup

Use Node 22.13 or newer and the supplied npm lockfile. Run development and production separately because both use `.next`.

```sh
npm ci
npm run dev
```

For a production check, stop the local development server first.

```sh
npm run lint
npx tsc --noEmit
npm run build
npx astryx doctor --built .next
npm start
```

## Inquiry delivery

Set server-only variables in the project's ignored `.env` file. Vercel needs its own environment settings before deployment. Restart the server after local changes.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend sending key authorized for the verified pr-axisdev.com domain |
| `INQUIRY_TO_EMAIL` | Private inbox for team notifications. Replies to visitor confirmations go to `hello@pr-axisdev.com`. |
| `PLATFORM_EMAIL_FROM` | Optional sender. Use `"pr-axis <no-reply@pr-axisdev.com>"`. The display name is always pr-axis. |

A submission sends one Resend batch with a team notification and a visitor confirmation. The team can reply directly to the visitor. Both messages share a reference. Only the team receives the submitted message, name and estimated costs. An unchanged retry reuses the same delivery key. The rate limit operates per server instance.

For a local delivery test, point both recipients at separate [Resend simulator addresses](https://resend.com/docs/dashboard/emails/send-test-emails) and use fictional details. A completed send means Resend accepted both messages. Delivery to a mailbox is a separate event.

With no complete Resend configuration, an existing `INQUIRY_WEBHOOK_URL` can still receive inquiries without a confirmation email. With neither destination, the route returns 503 and keeps the visitor's draft.

## Where to edit

| Source | Purpose |
| --- | --- |
| `app/page.tsx`, `components/hero.tsx`, `components/studio.tsx` | Introduction, product preview with inline pilot invitation, three services and contact |
| `app/product/page.tsx` | CRM pilot details, dental walkthrough, ten feature examples and setup |
| `app/services/page.tsx`, `app/services/[slug]/page.tsx`, `lib/offerings.ts` | Service directory and six static pages with examples, related services and FAQs |
| `app/resources/page.tsx`, `app/contact/page.tsx` | Project guides and the same validated inquiry form used on the homepage |
| `lib/site.ts`, `components/structured-data.tsx`, `app/sitemap.ts`, `public/robots.txt`, `public/llms.txt` | Search metadata, public site name and crawlable links |
| `components/light-path.tsx`, `components/surface-light.tsx` | Pointer lighting and reduced-motion aware accents |
| `lib/workspace.ts` | Shared navigation, ten CRM capabilities, eight individual services used by legacy estimates |
| `components/axis-engine.tsx`, `components/assembly.tsx` | Projected SVG plates and the phone, calendar and contact record built in HTML |
| `components/product.tsx`, `components/crm-film-motion.ts` | SVG business examples and the onboarding and module tour timelines |
| `components/axis-label.tsx` | Three-layer Axis artwork shared by section labels and the CRM replay |
| `components/service-scene.tsx` | Individual feature and service illustrations |
| `components/story-playback.tsx` | One visibility observer and a single playback queue for the page |
| `components/inquiry-link.tsx`, `components/contact-form.tsx`, `components/estimate.tsx` | General inquiries, editable pilot message, service prefills, validation, estimates and submission |
| `lib/services.ts`, `lib/packages.ts`, `lib/quote.ts` | Individual service keys, empty bundle catalogue and estimate rules |
| `app/api/inquiry/route.ts`, `lib/inquiry-mail.ts`, `lib/brand.ts` | Inquiry validation and delivery, email templates and shared palette |
| `components/faq.tsx` | Homepage FAQ questions and answers |
| `app/layout.tsx`, `components/site-header.tsx`, `components/site-footer.tsx` | Metadata, analytics, privacy, menu and section anchors |
| `app/landing.css` | Import order for the site, banner, stories, workspace, illustrations, form and responsive rules |
| `app/theme.ts`, `app/pr-axis-dark.css`, `app/globals.css` | Astryx theme, generated tokens and shared route styles |

## Site artwork

The horizontal SVG in `public/pr-axis.svg` labels the home links. The animated center plate uses `public/pr-axis-mark.svg`. The brand and social examples use these same vectors and the square avatar. The studio name stays pr-axis dev in accessible labels, metadata and copy.

The primary browser icon is `public/favicon.ico`. It contains 16, 24, 32, 48, 64, 128 and 256 px images. The old `/favicon.svg` URL serves the matching new mark. Apple devices have a separate 180 px touch icon. The link preview remains at `/axis-studio.png`.

## Motion

The banner runs on a shared 22-second CSS clock. The phone rings, the call is missed, the pivot receives it, a text goes out, a reply returns, the time lands in the calendar and the scene rests before the next call. CSS handles the motion. No frame-by-frame React updates run.

Each small scene has one 4.4-second slot. The main movement finishes within three seconds. The extra time holds the result. Visible scenes play in document order, then remain still. A completed scene can play again after a full exit. An interrupted scene keeps its elapsed time. The tab’s visibility and the system motion preference apply to all stories. With reduced motion, the markup and base CSS show the final outcome.

The homepage CRM demo follows a cleaning business in Austin, Texas through profile entry, industry search, module selection and a customer visit. Animated suggestions narrow to Home cleaning as the search fills in. The product page starts at module selection and follows a dental appointment instead. Both are illustrative examples. The module combinations do not define a plan or a list of supported industries. The demos use SVG and the Web Animations API. Each tour repeats through a shared Axis transition while in view. Scrolling away or hiding the tab pauses playback. The final record and an accessible summary are available without motion.

## Inquiry and product access

“See the CRM” scrolls to the CRM preview. “Talk to us” takes visitors to the name, email and message fields. Both pilot links use /?interest=pilot#contact to prepare an editable message. The CRM pilot carries no estimate. Asking about it does not create an account.

The CRM pilot is available at `/product`. The old `/crm` address permanently redirects there. The retired package pages at `/launch`, `/branding`, `/social-media`, `/rebrand-rebuild` and `/full-automate` return HTTP 404. Keep them crawlable so search engines can see that response. The canonical site is https://www.pr-axisdev.com/.

The sitemap at /sitemap.xml is generated from the service list. Service links use /contact?interest= followed by a service slug. Keep the short editable opening in components/contact-form.tsx in sync when adding a service. Studio aliases belong to the organization in lib/site.ts. The preferred website name remains pr-axis.

Old package query strings no longer select an offer. Individual service links such as `/?services=design:brand,build:websites#contact` still prefill those choices. The Design, Development and Internal systems links on the public site open an editable draft.

## Existing integrations

Vercel Analytics, Speed Insights and Microsoft Clarity remain in the layout. The form retains Clarity masking and the footer links to privacy. Development and QA should keep production secrets outside the source tree.

The Ask Marcus launcher appears on the privacy page. Both the external knowledge base and the fallback snapshot can contain retired pricing bundles. The route filters these entries before retrieval and refers package requests to the inquiry form.

### Where things live

| Piece | Path |
| --- | --- |
| Route (server only) | `app/api/ask-marcus/route.ts` |
| Launcher (first-load) | `components/ask-marcus.tsx` |
| Panel (lazy chunk) | `components/ask-marcus-panel.tsx` |
| KB retrieval | `lib/ask-marcus/kb.ts` |
| Intent + quote answers | `lib/ask-marcus/intent.ts` |
| Free-tier model chain | `lib/ask-marcus/ai.ts` |
| Hourly limiter | `lib/ask-marcus/limits.ts` |
| KB snapshot (generated) | `lib/ask-marcus/kb-snapshot.json`, `content/ask-marcus/*.md` |

### Knowledge base

The KB API (`matanguihanbenson/pr-axis-kb-api`) is canonical. The chatbot reads
it server-side through `KB_API_URL`. The bundled snapshot is the fallback when
the API cannot be reached, so the site never depends on it being up.

`scripts/kb-snapshot.mjs` regenerates both the markdown snapshot under
`content/ask-marcus/` and the JSON the route imports. Run it after any KB
change, and commit the result:

```bash
node scripts/kb-snapshot.mjs
```

Nothing is written if the fetch fails.

### Answer order (retrieval-first, mostly $0)

1. Price question, custom build, or two or more services: `lib/quote.ts` prices
   it, no model call.
2. A confident keyword hit, or a short question: the entry is returned as
   written, no model.
3. No hit at all: "I don't have that in my notes" plus the form. Nothing is
   invented.
4. Only open questions with retrieved context reach a model.

### Cost and providers

Tried in order, each one only when its key is set: Groq, Gemini, OpenRouter.
No SDKs, no paid billing attached; when a free tier is exhausted or a provider
fails, the route answers with the resting message and the form link.

Default models (override with `GROQ_MODEL`, `GEMINI_MODEL`,
`OPENROUTER_MODEL`): `openai/gpt-oss-120b` on Groq, `gemini-2.5-flash-lite` on
Gemini, `meta-llama/llama-3.3-70b-instruct:free` on OpenRouter. Re-check the
live free-tier limits and model names in each console before relying on them;
the spec's numbers are illustrative.

### Limits

- 20 messages per visitor per hour, in memory in `lib/ask-marcus/limits.ts`.
  Vercel runs routes in separate short-lived instances, so this is best-effort,
  not a guarantee.
- Burst cooldown in the widget: 3 messages in 10 seconds starts a 15 second
  cooldown, extended by 10 seconds per further message to a 60 second maximum.
  Held messages go out as one request. A refresh starts a new session.
- No conversation is stored. The session id lives in the tab.

### Environment

`.env.local` is gitignored (`.env*` with `!.env.example`); `.env.example` lists
every name with placeholders. Production and Preview need the same names in
the Vercel dashboard.



