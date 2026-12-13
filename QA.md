# pr-axis dev · Landing page QA

## December 13, 2026 · CRM animation preview

The new preview replaces the four industry tabs and three repeated homepage feature examples. The cleaning and dental businesses are fictional. Their module choices illustrate how the tools work together and do not specify availability, prices or plan limits.

- The homepage walkthrough runs for 33.5 seconds. The product page starts with module selection and runs for 22.75 seconds. Both hold briefly on the completed record and loop through the Axis mark while in view. Visitors can follow the links at any time.
- The production build passed compilation, type checking and lint. At 390 × 844 and 1440 × 900 in Edge emulation, the homepage measured 3,441 and 2,674 CSS pixels respectively. Controls fit across 23 tested widths from 320 to 1920. Automated axe checks found no violations on either page at the phone and desktop sizes.
- Checked the centered mobile layout, left-aligned services and Axis labels. The onboarding animation shows Austin, Texas in Central Time. Suggestions narrow from four industries to four home services and finally to Home cleaning.
- Checked the module transition, customer record, pipeline, booking, follow-up and replay frames. Both films paused offscreen and in a simulated hidden tab, resumed, yielded to the small illustrations and showed the finished record with reduced motion. The public demo is illustrative and cannot create an account.
- Checked the main anchors and keyboard menu, the pilot links and existing drafts, service and package selections, favicon, privacy and demo routes. The local test receiver confirmed ordinary and pilot inquiries, validation, a simulated failure and retry. No live inquiries were sent.

## December 13, 2026 · Earlier four-section homepage

The homepage now covers the studio introduction, product preview, custom services and contact. The pilot invitation is part of the product preview. The detailed setup and ten CRM examples live at `/product`. The separate `/crm` package demo retains its original inquiry link and estimate.

- In Edge emulation, the page measured 3,962 CSS pixels at 390 × 844 and 2,899 at 1440 × 900. The previous heights were 7,270 and 4,607. Both pages fit the viewport at 23 widths from 320 through 1920.
- The local production build passed Next.js compilation, type checking and lint. Automated axe checks reported no violations on either page at the two review sizes. These checks do not cover every accessibility requirement.
- Checked the mobile menu, keyboard business type selection, editable pilot prefill, draft retention, six homepage animations, ten product examples and reduced motion. All six package routes, privacy and the ICO were reachable.
- A local test receiver verified ordinary inquiries, pilot requests, the CRM package with a research add-on, a simulated failure and retry. The older service links still select the requested items. No test data was sent to the production webhook.

## Earlier reference audit and release notes

Reviewed December 12, 2026. The implementation is in the v2 workspace. The public website and deployment settings were left unchanged.

## Reference audit

The [public site](https://www.pr-axisdev.com/) already has a recognizable wordmark, a specific service catalog, real project estimates and a short path to an inquiry. Its rotating service pitches and packages make visitors piece together the relationship between the studio and its first product. The revised page introduces the company in the first screen. The CRM demonstrates how it works. One secondary section covers design and custom builds.

The public HTML was fetched again for this pass and matched the earlier reference snapshot by SHA-256. The matching Next.js source supplied the form contract and routes. The existing v2 implementation, copied earlier from the sibling source tree, was revised in place.

## What changed

| Section | Change |
| --- | --- |
| Studio banner | Kept “You bring the idea, we build it.” and the projected Axis Engine. Added a phone, conversation, calendar and synchronized contact record. Both inquiry actions appear with the headline. |
| At a glance | Three linked entries identify the studio, its first product and its other services. Header and footer use the same names. |
| First product | Four sample businesses update the vocabulary, stages, record, booking, time zone, follow-up and active modules. The setup explanation covers self-service, the included limit, verification and optional paid modules. All automation examples sit here. |
| Also from the studio | Eight design and build services share one compact section. Each example shows a different deliverable, without a second service menu or pitch. |
| AXISS | Five visible stages apply to both routes. Attract identifies the current step. Explore asks for one task that slows the visitor down. |
| Proof | The working front-end examples and a founding pilot invitation carry the proof. The invitation asks for feedback. There are no published client claims, availability counters or fabricated releases. |
| Next step | Two actions, three expectations and one inquiry form replace the landing-page pricing catalog. The existing project routes and their inquiry parameters still work. |

The axis connects one event to several parts of the business. The pivot is where the missed call becomes a reply and where the chosen time becomes a booking. HTML and SVG keep the words, plates and connectors sharp. Only the business type selector changes the product example. Watching the story is optional.

## Evidence and decisions

**Confirmed on the reference or in its matching source**

- The reference directs inquiries to `#contact`. Name and email are required. The server accepts optional choices, message and estimate through `/api/inquiry`. The existing validation, Clarity mask, server webhook key and fallback selection remain.
- The four design and four build capabilities come from the published catalog. Lead capture was also in the original catalog. The separate project packages have existing USD prices. Their CRM project and add-ons have separate keys from interest in the niche product.
- Preserved the apex canonical, privacy page, verification file, sitemap, robots, llms.txt, Clarity project, Vercel Analytics and Speed Insights. The studio name remains in metadata. The approved pr-axis artwork replaces the text wordmark and favicon, including on the existing social preview. The [apex link](https://pr-axisdev.com/) followed its existing redirect to the www homepage and returned HTTP 200.

**Confirmed by the addendum**

- pr-axis dev is the software and automation studio. The niche CRM is its first product. It configures a workspace by business type and supports the booking, communication, reporting and automation flows shown. The verified client starts immediately. Design and custom development are the other ways to work together.
- No client proof is approved for publication. No signup, subscription price, trial, checkout, website builder or onboarding destination appears on the landing page. No dated public release entries were available to substantiate a build log.

**Creative decisions**

- The same sample appointment links the phone, record and calendar. The smaller examples separate ten CRM tasks and eight studio services. Sample names, the won job’s value, weekly activity and the review interaction are illustrative. The stars are inside the sample feedback request. They do not rate the studio.
- The headline appears once. The final question asks where work gets scattered. The action names recur for navigation and access. The studio descriptions, specific tasks and prices are not repeated as another sales catalog.
- The earlier standalone pricing components and pillar switcher are retired. Ask Marcus remains on secondary routes because its knowledge base describes the earlier offers. The preserved package demos retain their own controls outside the landing page.

**Assumptions for the owners to confirm**

- The reference has no separate booking calendar. “Book a call” prepares an editable call request through the real form. Scheduling by email is proposed. Clicking does not reserve a slot. “Get an assessment” uses the same inquiry destination. The pilot also uses this form.
- HVAC, cleaning, dental and plumbing are example workspaces. Confirm the launch catalog, included module limit, supported markets and actual pilot arrangements before making any more specific claim. The examples do not enroll users, send real texts or change a live calendar.
- The existing CRM project estimate applies only to its published project links. Product access has an optional, unset action that requires its own verified URL, label and terms. A genuine result with permission can replace the invitation block later.

## Brand update

The new vector lockup appears in the header, footer and privacy page. The symbol moves with the Axis Engine’s center plate. The branding and social media examples, browser favicon, Apple touch icon and social sharing preview use the same artwork. The automated checks below for the landing page redesign preceded this artwork change.

The branded production build passed TypeScript, ESLint and Astryx Doctor with the same Windows CLI warning. Edge loaded the new logo on all eight public pages. There was no header overlap at 15 widths between 320 and 1920 CSS pixels. The primary `/favicon.ico` URL returned 200 on both local servers. Edge decoded all seven embedded sizes and the 180 px Apple icon. The Windows System.Drawing icon selector chose 128 px for a 256 px request. Direct decoding of the largest frame and the browser both confirmed 256 px. This check covers local builds only.

## Browser and engineering checks

Tests used a separate production build on loopback in headless Microsoft Edge. Analytics requests were blocked. The form receiver accepted only synthetic local test mail.

| Check | Observed result |
| --- | --- |
| Build | Next.js generated 12 static entries and retained both server routes. TypeScript, ESLint and production build passed. Hash comparisons matched the application source and public assets to the tested copy. The test folder’s second lockfile produced a root inference warning. |
| Astryx | Doctor reported 15 passes, one warning and zero failures. Its Windows path warning points to the npm wrapper that invokes the pinned Astryx CLI. The build check verified bundled CSS and did not inspect compiled JSX. |
| Layout | Inspected 390, 820 and 1440 px compositions. No horizontal overflow at 320, 360, 375, 390, 430, 600, 760, 761, 768, 820, 901, 970, 1024, 1051, 1160, 1280, 1440 or 1920 px. At 390 px, the primary button is 48 px high and appears before the phone. |
| Length | With content laid out, the page measured 7,270 CSS px at 390 px wide and 4,607 at 1440 px. The previous full-page captures were 8,532 and 5,968 px respectively. This is about 15% shorter on mobile and 23% shorter on desktop. |
| Keyboard and touch | Checked skip link, Tab order, Enter, Escape and focus return on the menu. ArrowRight changed all four native options. Verified eight changing record fields or field groups. Tapped the menu, niche and call action in mobile emulation. |
| Accessibility | axe found zero violations under the tested WCAG A/AA rule tags on desktop, phone and the expanded form. The banner has a text equivalent. Repeated SVG examples are hidden from assistive technology. The configurator announces the selected record. |
| Controls | The landing page has a menu button and a submit button. Navigation, inquiry links, the four radios and form controls serve actual tasks. No playback buttons, workflow selectors, progress controls or interactive AXISS stages remain. |
| Banner | Observed a normal-speed 22-second cycle through the next incoming call. PNG captures at 21,999 ms and 22,001 ms were byte-identical at both 390 and 1440 px. The clock paused offscreen and resumed. A simulated document visibility change verified hidden-tab pause and resume. |
| Small stories | All 18 scenes emitted start and finish events from scrolling alone on both widths. Zero simultaneous playing markers. A partially watched scene paused offscreen and a finished scene replayed after exiting and returning. The complete queue test accelerated the browser animation clocks. A second check confirmed the normal-speed handoff from text-back to booking. |
| Reduced motion | Browser emulation reported zero animations. Missed call, outgoing text, delivery, reply, booked record and calendar confirmation were visible together. Each example showed its resolved artwork. A separate JavaScript-disabled check also rendered the introduction, finished booking and all 18 illustrations. Form interaction requires JavaScript. |
| Inquiry | Checked both actions from the banner and closing section, pilot prefill, missing name and invalid email focus, local success, a deliberate HTTP 502, retained input and retry. The server rejected invalid input with 422. A product-only call request carried the CRM message with `not-sure` and no estimate. A legacy CRM project plus research add-on delivered the original $1,800 test estimate. |
| Destinations | All nine distinct landing targets were checked. The local homepage, privacy page, six demo routes and six public assets returned 200. Public asset bytes matched. Checked the old fragments and package and service query prefills. The old automation anchor landed on the CRM example. The assistant opened and closed on the privacy page. |
| Console | No unexplained console or page errors in tested production flows. The synthetic delivery failure generated the expected 502. |

Preserved demo routes are `/launch`, `/branding`, `/social-media`, `/crm`, `/rebrand-rebuild` and `/full-automate`. Legacy `#design`, `#build`, `#automate`, `#offer` and `#pricing` resolve within the new structure. The latter points to the scope and price discussion. Both `/api/inquiry` and `/api/ask-marcus` remain available in the build.

## Performance before the logo update

[Lighthouse 13.8 mobile report](docs/lighthouse.html) measured **96 performance, 100 accessibility and 100 SEO** in the final local run. First and largest contentful paint were 1.4 s, CLS was 0.001, total blocking time was 210 ms and transfer was 263 KiB. The previous run before the last spacing and timing changes scored 96, 100 and 100. Next.js reported 117 kB first-load JS on the home route.

The final audit identified render-blocking resources, about 21 KiB of unused JavaScript and main-thread work. The inline SVGs and translucent moving layers still cost paint and compositing time. The queue limits simultaneous work. Measure real scrolling and interaction latency on ordinary phones with the deployed analytics before making a performance claim.

## Confusion test

This is a first-screen and content review by the implementer. It is not a timed study of new visitors.

| Question | Finding |
| --- | --- |
| 1. Does the message survive covering the logo? | Yes in the [covered view](docs/covered.png). The studio type, name, first product and further services are all in the first screen. Ten-second recall remains unmeasured. |
| 2. Is automation explained only within the CRM? | Yes. The banner demonstrates one CRM outcome. The product section owns the individual capabilities. Navigation, services and footer have no separate Automate offer. |
| 3. Does each service have one place? | Yes. Ten product examples and eight design or build services have separate jobs. The form uses the same names to select them. |
| 4. Could a whole section be moved unchanged to another company? | No generic sales section stood out on review. The studio’s pivot, business-specific records, AXISS stages, founding invitation and scope discussion carry the same story. Conventional action and field labels remain familiar. |
| 5. Does it work without animation? | Yes. The first screen, business type, short service descriptions and next steps remain understandable with all motion disabled. |

## Simplicity test

| Question | Finding |
| --- | --- |
| 1. Is anything sold or explained twice? | No duplicate offer or catalog. The required overview and repeated actions help navigation. The banner shows the full appointment. The smaller text-back scene collects a repair detail and the booking scene demonstrates time selection. |
| 2. Can each section be scanned in seconds? | Yes on review. One heading and a sentence or short list lead each block. No accordion hides the service list. |
| 3. Can a phone visitor act immediately? | Yes in emulation. The header and hero expose assessment before the first movement finishes. The call action sits alongside it. |
| 4. Do the unusual visuals keep interactions conventional? | Yes. Normal scrolling, anchors, menu, radio buttons and labeled fields carry the interaction. There is no pinned story. |
| 5. Does the page still make its case when motion is off? | Yes on review. The finished record, conversation and calendar show the outcome. The niche selection and inquiry flow still work with reduced motion. |

## Limits

No physical one-handed, bright-light, distracted-user, mid-range phone, screen-reader, Safari or Firefox session was run. Emulated touch and automated accessibility checks cannot establish field usability or full WCAG conformance. The continuing banner has no in-page pause control by request. Review that choice against moving-content accessibility requirements before claiming conformance.

No live inquiry, calendar event, CRM provisioning, model request or deployment was made. The production webhook, analytics ingestion, actual booking operations, real-user INP and customer outcomes remain unverified. No ownership or availability is implied for a sample business.

## Screenshots

[Desktop](docs/desktop.png) · [Tablet](docs/tablet.png) · [Phone](docs/mobile.png) · [Incoming call](docs/ringing.png) · [Reduced motion](docs/reduced.png) · [CRM](docs/demo.png) · [Studio services](docs/services.png) · [Inquiry](docs/inquiry.png)

