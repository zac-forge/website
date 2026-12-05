# CLAUDE.md: zacforge-site

Repo memory for the ZAC marketing site. Read this before touching copy.

## What ZAC is

A senior technology studio. Successor practice to Mahalo Media Group, which founder Andrew Johnston ran for 15+ years across 100+ engagements. Not a startup. An established practice operating under new economics.

**The public name is "ZAC Consulting" since 2026-12-04 (Drew), in place of "ZAC Forge":** title suffixes, `og:site_name`, the schema `name` (`SITE_NAME` in `src/lib/site.ts`), `llms.txt`, the result pages, and the form email's sender name. The domain, URLs, email addresses, and Misha's "zacforge" wordmark (with its alt text and the link labels that name it) are unchanged.

**Positioning (v5, adopted 2026-11-03):** one problem, one front door. The problem: AI made everyone an IT expert, it didn't make it work. The front door: a free Reality Check (five questions on anything built with AI tools or inherited). The paid step: the Fix Week (called the Handoff from 2026-11-05 to 2026-11-06, `/handoff` 301s to `/fix-week`). AI Visibility, Rescue, Accessibility, Brand System, Platform Escape, and Web Partner are fixes behind that door. Experience and durability are the proof, not the pitch. Supersedes the v4 positioning below.

## This site is a working copy

**Misha is redesigning the brand and the site. Branch v4 implemented his board as it stood on 2026-09-23, branch v5 pulled the layout toward his comp 7 (`MacBook Air - 7`, node `198:427`), and branch v6-mb11 (2026-11-12) builds the home page from his `MacBook Air - 11` (node `357:763`), cached in `design/mb11/`. MB11 is now the design authority for the home page and for the shared primitives (bands, type, buttons, eyebrows); comp 7 and board `6:2` only where MB11 is silent.** zacforge.com serves v5 until v6 is approved and merged. Treat all of it as a working copy:

- The v4 build follows Misha's Figma board (`MacBook Air - 1`, node `6:2`) read in full through the Figma REST API. The board is a **draft**: lorem ipsum throughout, no mobile version, case study imagery undecided. Expect his values to move, and expect them to arrive as token edits, not rebuilds.
- **Do not introduce a visual direction of your own.** Where the board does not cover a case, extend its nearest scale and record the extension in `design/DESIGN-SYSTEM-NOTES.md`. Where it conflicts with the copy deck or the guardrails, the copy and the guardrails win and the conflict goes in the questions for Misha.
- Copy, structure, positioning, accessibility, performance, and correctness are all live and worth doing properly.
- The old brand red mismatch is moot: the board's accent is purple `#9D4DFF`.

Positioning work is handed to Misha as **input** to the redesign.

## The copy source of truth

`docs/site-copy-v5.md` carries the complete section-by-section copy, amended by `docs/copy-pass-2026-11-05.md` and then by Drew's copy pass of 2026-11-06 (branch `copy-nov6`), which wins where they differ. Together they carry the offer pages, metadata, schema, the contact form spec, and the `llms.txt` replacement. v5 supersedes v4, which stays in `docs/` for history only (the `/ai-visibility`, `/accessibility`, and `/brand-system` body copy still comes from v4, as v5 says). The build steps for v5 are in `docs/site-v5-build-plan.md`.

Do not invent marketing copy. If something is missing, ask rather than filling the gap.

---

## Positioning: visibility leads, durability proves

**Adopted 2026-09-23 (v4), superseded by v5 on 2026-11-03 except where v5 says v4 copy stands.** The site sold the bridge-income offer set: AI Visibility (lead), Web Partner (the retainer), Accessibility and Performance, AI-Ready Brand System (pending Misha, behind a flag), and Fractional Digital Lead. The v3 durability claim, systems built in 2010 still in production and run without ZAC, stays as proof in the hero proof line and in Track record. See `docs/positioning-durability.md` for the reasoning behind that proof.

- **No prices anywhere.** Not on any page, not in `llms.txt`, not in schema. The Backlog Review and Two-Week Proof offers are retired, and so are the Snapshots. The only "$" on the site is the $1 billion Heritage Global Partners figure, written "$1B+" on its v5 case study card.
- **Handover is a practice, not an anecdote.** Numerous projects have been handed over. Say so.
- Do not reintroduce "shelved", "backlog", "affordable", or "cheap" into the promise, and do not bring back the "14 hours" build-speed line.

## Geography: state the region, say nothing else

Other team members are outside the US. **No US state is public since 2026-11-17** (Drew): the Organization schema's `PostalAddress` carries `addressCountry` "US" only, and `areaServed` is "US". No region, street, or city. Before that the region was HI (2026-11-13) and CA (from Andrew in Ventura, California). Drew took "Ventura, California." out of the footer and the locality out of the schema on 2026-11-05, and may add a location back later. Do not add copy that says US only.

This is deliberate, not an oversight. The US anchor is a trust signal for a mid-market US buyer. Advertising a team spread across three continents reads as offshore to that same buyer, which undercuts the seniority and continuity the whole positioning rests on. It is not hidden, it simply is not marketing copy. Do not add other locations without asking.

No geo-targeting or geo-restriction is in place, and none is recommended. The pipeline is US-weighted through Andrew's network, and the buyer does not search locally for this service.

## Hard voice rules

These are not stylistic preferences. They are binding.

| Rule | Detail |
|---|---|
| **"AI" names the problem, the offers, and the mechanism, never ZAC's identity** | Decided 2026-09-23, revised 2026-11-04 to match the v5 copy. "AI" is allowed in offer names, offer page headlines, plain descriptions of assistants (ChatGPT, Perplexity, Claude), the problem ZAC fixes, and as the mechanism in how the work gets done ("AI does the volume. We do the judgment."). It is never ZAC's identity: no "AI-native", "AI-first", "AI-powered", "AI-driven", and nothing that says ZAC is an AI company or is made of AI. `package.json` and `README.md` describe the studio without it. Approved exception (Drew, 2026-11-18): the team intro "We were already the guys. Now we're the guys with AI." describes the people using AI as a tool, not ZAC's identity, and stays. The voice gate fails on the compounds and flags every bare use for review. |
| **Contractions are fine** | Changed 2026-11-03 (decision 41). Use them where a person would; do not force them. The earlier "no contractions" rule was inferred from v1 copy, never decided. |
| **No em dashes** | Use a full stop or a comma. |
| **No semicolons** | Split the sentence. |
| **No exclamation points** | None. Anywhere. |
| **No emoji** | |
| **Oxford comma** | Yes. |
| **Headings** | Sentence case, 10 words or fewer (Drew, 2026-11-06). Exception (Drew, 2026-11-12): on the home page Misha's MB11 wording and casing win, e.g. "When the Check calls for more", "AI Visibility", and "FREE Reality Check" on buttons. Eyebrows follow MB11: the arrow, then the label in capitals (written in sentence case in the markup, capitalised by CSS), Helvetica bold 16px, unnumbered. |
| **Numbers** | Numerals for anything measurable. "41 states," "20 years." |

**Banned vocabulary:** solutions · synergy · cutting-edge · best-in-class · world-class · seamless · robust · empower · unlock · elevate · passionate about · leverage (as a verb) · AI-native · AI-first · AI-powered · ship fast · 10x · force multiplier

**The test for any new line:** could a firm founded last year write this exact sentence? If yes, it is not doing work. Make it specific or cut it.

---

## Compliance guardrails, do not violate

| Rule | Why |
|---|---|
| **No DoD seals or insignia.** Text describing the Navy/Marines work is fine; anything implying government endorsement is not. | DoD restriction |
| **No IBM logo in a client wall.** IBM is where the team worked, not a client. Write "our team built systems at IBM," never "ZAC built X for IBM." | Accuracy |
| **The $1B is the client's transaction volume, not ZAC's revenue.** Write "over $1 billion in assets sold through the platform." Never "we sold $1 billion in assets." | Accuracy |
| **The 90% figure is client-reported.** Always attribute: "the client reported support calls dropped by over 90%." | Substantiation |
| **Never characterize a named client's leadership or internal problems.** | Professional |
| **Team names** (Drew, 2026-11-18): the cards carry full names, **Andrew Johnston**, **Misha Gervits**, and **Luciano Monegatto**, and the same names are used on `/about`, in the Person schema, and in `llms.txt`. Luciano goes by Luke, so his bio text says "Luke". Since 2026-11-22 his card shows `cardName` Luke Monegatto (briefly Luciano "Luke" Monegatto the same day), while the schema and `llms.txt` keep "Luciano Monegatto". Names live in `src/pages/team.ts`. | Approved |
| **Team titles** (Drew, 2026-11-04): Andrew is **Founder, Principal**, Misha is **Design Principal**, Luke is **Principal Engineer**. These are the role labels in Who we are. "Creative Director" stays off the site, because it is agency vocabulary on a site that sells against agencies. | Positioning |
| **Misha's bio says Ogilvy only.** | Accuracy |
| **IBM in the team copy.** Drew's approved team copy of 2026-11-18 stands: the intro "Three people who've worked together since IBM" and Luke's "building alongside Andrew since IBM". New copy still should not make Andrew the centre with the others as satellites. | Positioning |

---

## Design system

**Adopted 2026-09-23.** Misha's Figma board is the design authority
(`MacBook Air - 1`, node `6:2`). The board was read in full the same day
through the Figma REST API (the MCP quota on Andrew's seat is 20 calls a
month), and every token cites the node it came from. The board has no
variables and no styles, so values are literals. `design/DESIGN-SYSTEM-NOTES.md`
records the reading, every deviation, and the questions for Misha.

MB11 in one line: `#EBEBEB` ground, blue bands (`#227CBA`, the comp's
`#2483C5` darkened for AA) and grey bands (`#D6D6D6`), each with one angular
cut and one curved corner, Helvetica headings mixing light and bold runs,
Avenir and Helvetica Light 14px body, purple `#56246F` pill buttons, yellow
fix titles, white dotted line art, and the gradient Z set. Avenir and
Helvetica ship with Apple devices only, so Figtree (300, 400, 900) is
self-hosted for Avenir and Helvetica falls back to Arial.

### Tokens only

- **Source of truth is `design/tokens.json`.** `src/styles/tokens.css` is
  generated from it by `npm run tokens` and must never be edited by hand. The
  build fails if the two are out of sync.
- **Never write a raw colour.** No hex, no `rgb()`, `rgba()`, `hsl()` with
  numeric channels, anywhere in `src/`. Use `var(--color-*)`. For translucent
  colour use the channel tokens: `rgb(var(--forge-rgb) / .3)`.
  `scripts/lint-tokens.mjs` fails the build on any raw colour outside the
  generated tokens file. Two exceptions, documented in the script: the
  `theme-color` meta in `index.html`, and `tools/`, which never ships.
- **Never write a raw pixel value for a design decision.** Spacing comes from
  `--space-*`, type sizes from `--text-*`, radii from `--radius-*`, shadows
  from `--shadow-*`, durations and easing from `--duration-*` and
  `--ease-out`. Structural CSS (a 1px hairline, a percentage, a grid track)
  is fine. A padding, gap, margin, or font size that is a design choice is not.
- **Adding a token:** add it to `design/tokens.json` with a `$type`, a
  `$value`, and `$extensions.zac.source` saying where the value came from
  (Figma variable, Figma style, read off a frame with the node id, or
  provisional). Run `npm run tokens`. Commit both files.
- **Do not add a value that has no source.** If the board does not cover a
  case, extend the nearest existing scale and record the extension in
  `design/DESIGN-SYSTEM-NOTES.md` under "Extensions made without Figma
  coverage". Do not invent a new style.

### Components to use

Build pages from these. Do not create a second button, card, or eyebrow.

| Need | Use |
|---|---|
| Page column | `.container`, width from `--content-width` and `--gutter` |
| Section frame and rhythm | `.section`, override `--pad-top` and `--pad-bottom` per section |
| Section label | `.eyebrow`: the arrow (a mask, `--eyebrow-arrow`) and the label, capitalised by CSS |
| Copy beside an illustration | `.art-split` with `.art-split-art`, art from `public/art/mb11/` |
| Headings | `.h1` (64px hero), `.h2` (48px), `.h3`; bold by default, `.h-light` for the light run, `.h-aside` light italic, `.h-alert` the red word |
| Body copy at the comp's size | `.copy` (Avenir Light 14px, 16px on phones and at 1024px and wider), `.case-text` (Helvetica Light 14px, 16px at 1024px and wider). Body and caption text is never under 16px at desktop widths (Drew, 2026-11-13); labels stay at 14 |
| Intro under a heading | `.section-intro` |
| Offer page hero | `SubpageHero` (`src/components/SubpageHero.tsx`), art from `public/art/subpage/`, recolour a page with its offer's `heroAccent` (a `--color-hero-*` token). `glyph` takes a coded icon where there is no file (Platform Escape, the same `EscapeGlyph` as its tile) |
| Offer accent | One a page since 2026-11-22: `heroAccent`, set on `<main>` as `--offer-accent` by `OfferPage.tsx` (site blue without one). `--offer-accent-deep` (80% with ink) colours the step discs and list icons, the proof panel and stat cards take it on the case card surface, and the offer's tile capsule takes it on home and in `RelatedOffers` (`capsuleStyle`) |
| Deadlines on a timeline | A block of kind `deadlines` (`Deadlines` in `OfferPage.tsx`): `groups` as the legend, `dates` in date order as date cards under year labels on a line, each card naming its group in a `.chip`, `note` as a card under them, `outro` as fine print. The HTML keeps date order; the rows are lined up by subgrid at 901px and wider. /accessibility "Who has a deadline" |
| Offer page block views | `bullets` with `view: "tiles"` and `icons` (icon tiles, full width), `bullets` with `pair` (side by side with the next block at desktop), `paragraphs` with `view: "card"` (a callout card on the accent panel). All on /accessibility since the density pass of 2026-11-22 |
| Offer proof | One block a page: `proof` (a callout under "Proof" in the accent panel), `proofStat` (a statement, first sentence large), `proofCase` (the home `CaseCard` by slug, under the eyebrow "Case studies"), or a block of kind `stats` (one sentence as stat cards with `CountUp`), `examples`, or the stepper, placed last in `blocks` |
| Primary action | `.btn.btn-primary`, the pill, with the trailing arrow span, wrapped in `<Magnetic>` in the body |
| Secondary action | `.btn.btn-secondary`, the outlined pill |
| Inline text action | `.text-link` |
| Card surface | `.surface`, white, 12px radius, no border. Since the design pass of 2026-11-22 the home cards may carry depth: `--shadow-rest` at rest, `--shadow-raised` on hover or focus and under layered media, and gradients mixed from palette tokens with `color-mix()`, never a raw colour |
| Category label | `.chip`, a small capital label in a keyline pill |
| Undecided imagery | `.placeholder`, the board's grey |
| Colour band (MB11) | `.band` with `.band--blue` or `.band--grey`; the cut and curve come from the `band.*` tokens (`--band-clip-*`, `--band-curve-*`), set per section in `layout.css` and scaled by `--band-k` (the compact cut at 900px and narrower) |
| Dotted line art on a band | `<img class="band-lines">` from `public/art/mb11/lines-*.svg`, laid on the 1280 frame, hidden below 900px |
| Step row with arrows | `FlowRow` (`src/components/FlowRow.tsx`), ring icon, title, arrows that draw once, paragraphs under each |
| Heading left, intro right | `.split-head` with `.split-head-copy` |
| Offer page cross-links | `RelatedOffers` (`src/components/RelatedOffers.tsx`), above the closing CTA: an `.eyebrow` label, an offer card per other live offer (Misha's 423:2428 set), icon from `public/art/offer-cards/`, title and "More" in the site blue, link stretched over the card with `aria-label` "More about …" |
| Header offers menu | `WhatWeDoMenu` in `Header.tsx`, plain link below 860px |
| Case study | Data in `src/pages/caseStudies.ts`, one object a case, read by the home cards (`.proof-card` in `TrackRecord.tsx`) and by `/case-studies` (`.case-study` in `CaseStudiesPage.tsx`). The array's order is the order everywhere: Heritage Global Partners, CCCV, Legacy Studios, Disaster Legal Services California (Drew, 2026-12-04). Colour through `caseColors()`: Misha's picks of 2026-12-03 (`--color-case-hgp`, `-legacy`, `-dlsc`) are the card surface as drawn (`surface: true`), CCCV keeps its purple. Screenshots from `public/work/<base>-360.webp` and `-720.webp`; without one the page shows a block in the case's `accent` with the number |
| Question stepper | `QuestionStepper` (`src/components/QuestionStepper.tsx`), on a blue band: home Check and `/reality-check` "What we check" (a numbered block with `view: "stepper"`) |
| Before-and-after cards, guarantee line | `FixExamples` and `Statement` (`src/components/FixExamples.tsx`): home Fix (short examples) and `/fix-week` (a block of kind `examples`, full length, with `statement`). Since 2026-12-04 (Misha's mock, 503:552 to 503:558) the outcome bars are `--color-fix-blue` and the statement is one centred line under the cards in the same blue at `--text-subtitle` |
| Offer tile | `OfferTile`, `TileBody`, `TileIcon`, `offerTile()` (`src/components/OfferTiles.tsx`): the home Partner bento and `RelatedOffers` on every subpage. A tile is a title and one line. The line is the offer's `line` (`tileLine` where the tile says more, as AI Visibility's "No promises."), the same field the header menu reads, so the three cannot drift. The capsule is the offer's accent |
| Questions | `FaqAccordion` (`src/components/FaqAccordion.tsx`): real buttons with `aria-expanded`, all answers visible with scripting off. Offer pages and `/faq` |
| List with icons | `IconList` (`src/components/IconList.tsx`): check, cross, or calendar, set by a block's `icon`. A row is a line, or a title with a body (a `titled` block with `view: "list"`). `ListIcon` is the icon alone, used in the steps rail's discs when a `numbered` block sets `marker` |
| Page close | `Closing`: the form on home and `/reality-check`, `<Closing cta={...}>` (same section, a button for the form) on every other page |
| Subpage block | `.offer-split` (heading held left in `.offer-split-side`, content right), `.offer-block--alt` for the white surface, `.steps`, `.label-cards`, all in `OfferPage.tsx` |
| Quiet aside | `Callout` (`src/components/Callout.tsx`), `.callout`, the same style everywhere |
| Screenshot in a browser frame | `BrowserFrame` (`src/components/BrowserFrame.tsx`): the home case cards (decorative, cropped) and `/case-studies` (with alt text, full size) |
| Number that counts up | `CountUp` (`src/components/CountUp.tsx`): the real value is the HTML text, counts once in view, static with reduced motion |
| Team photo | Drop `andrew-johnston`, `design-principal`, or `principal-engineer` (.webp, .jpg, .png) in `src/assets/team/` and rebuild; initials or a plain circle until then. The set is grayscale on each photo's original background (cutouts were tried and dropped, 2026-11-22), cropped so the face box is half the frame and the eyes sit 45% down; a new photo should match |
| Contact form | `ContactForm` (`src/components/ContactForm.tsx`) inside `Closing`, fields `.field` / `.field-label` / `.field-input`, posts to `/api/contact` |
| Screen-reader-only text | `.sr-only` |
| Skip link | `.skip-link` in `Header.tsx`, on every page, to `<main id="main" tabIndex={-1}>`. A new page's `main` needs the same id and tabIndex |
| Entrance reveal | `<Reveal>` (CSS, `motion.css`): the block fades and rises once. `<Reveal stagger>` reveals its `.reveal-item` descendants in sequence, each at `style={step(i)}` from `src/lib/reveal.ts`. Timing is the `--duration-reveal`, `--reveal-stagger`, and `--ease-out` tokens, never ad hoc values. A reveal fires as the block's top edge enters the viewport (Drew, 2026-11-22), so nothing sits blank in view |
| Brand | `<Wordmark>` and `<ZacMark>` from `Brand.tsx`, which serve the board's SVG exports, never an SVG or raster of your own |
| Favicon | `public/favicon.svg` (the wordmark's Z, black on `#EBEBEB`), `public/favicon.ico` (16, 32, 48), `public/brand/favicon-64.png`, and the 180px apple-touch icon on a solid ground, all rendered from that SVG |
| Booking and email | `BOOKING_URL`, `CONTACT_EMAIL`, and `CONTACT_ENDPOINT` from `src/lib/links.ts` |

Motion since 2026-11-22 (Drew's follow-up to pass 1) is CSS first: scroll reveals, the hero's staged entrance, the header condensing on scroll, page transitions (cross-document View Transitions, plain load elsewhere), and the case index's scroll-driven progress track all live in `motion.css` and `layout.css`. The Motion library is no longer imported by anything that ships (only the unused `FlowRow`), which took about 40 kB gzipped out of the bundle. Hidden states sit under `html.js`, set by an inline script in `index.html`, so with scripting off everything shows, the stepper shows all five descriptions, and numbers show their final values. Nothing loops or plays on its own, and `prefers-reduced-motion` turns all of it off.
Any new component gets its styles in the matching global stylesheet
(`layout.css` for composition, `interactive.css` for behaviour) using tokens
only, and a row in this table.

---

## Section order (v5)

Hero → LogoBand → Problem → RealityCheck (Check) → FixWeek (Fix) → WhatWeFix (Partner) → TrackRecord (Proof: the case cards, then ExperienceStrip, which it renders) → WhoWeAre → Closing (Drew's pass 1 handoff, 2026-11-22, the home page cut from about 1,300 words to about 570; the FAQ moved to `/faq` on 2026-11-17)

Check, Fix, Partner are the spine: the Check and Fix eyebrows lead with the step word, then the name in the light weight (`.eyebrow-name`), and Partner's is the step word alone. The home How we work section is removed (`HowWeWork.tsx` parked in `.superseded/`, `FlowRow` kept but unused), and so are its nav and footer links and its anchor (Drew, 2026-11-22): Check, Fix, Partner is the how-we-work now. Its three principle lines live in `src/pages/principles.ts`: Fix and Partner show theirs as `Callout`s on home, and all three are on `/about` under "How we work" (the Check line left home on 2026-11-22). Every Reality Check button and closing section says "Get a free Reality Check" (`REALITY_CHECK_LABEL` in `src/lib/links.ts`, Drew, 2026-11-22), in place of "Start with a Reality Check" and "FREE Reality Check". The cut is a removal of text, never a rewrite: home shows subsets of the offer pages' copy from the same source (`RC_HOME_INTRO`, `FIX_HOME`).

**Offer page family (Drew's subpage text cut, 2026-11-22).** Every offer page runs in one order, skipping what it has no content for: hero (accent and the tile's icon), lead and callouts (`introCallouts`), how it works (the steps rail), the lists (the icon list), sections of the page's own (the two-column block), one proof block, questions, other services, closing. The order of `blocks` in each offer's data follows it, so keep new blocks in that order. The cut was removal only: the listed sentences, three questions, and the "Need more than a website?" section are gone, and the tile paragraphs (`summary`) are no longer rendered.

Seven offer pages share one template: `/reality-check`, `/fix-week` (`/handoff` 301s there from `functions/worker.ts`; labelled "The Fix" in nav, footer, eyebrows, buttons, and its title, while body copy and the schema `name` keep "the Fix Week"), `/ai-visibility`, `/accessibility` (hero title and schema name "Accessibility" since 2026-11-22, matching the nav), `/web-partner`, `/platform-escape` (2026-11-18: no FAQ, so the template drops its Questions section and FAQPage schema, and no hero or card icon yet), and `/brand-system`. The last is behind the `BRAND_SYSTEM` flag in `src/lib/flags.ts`, off by default, which keeps the page out of the routes, menus, sitemap, and schema and leaves the What we fix row as plain text. v5's `llms.txt` lists the brand system without a link, as the copy deck has it. The hawaii.surf case study card is behind `HAWAII_CARD`, off until real before and after numbers exist.

Every page is prerendered by `scripts/prerender.mjs` into `dist/<route>.html` with its own title, description, canonical, OG tags, and JSON-LD. Assistants do not run JavaScript, so nothing may depend on client rendering.

## Components

| File | v5 status |
|---|---|
| `Header.tsx` | Blue on every page (clear over an offer page hero until the page scrolls, then condensed by 12px with a shadow at desktop widths, its box height unchanged), nav What we do (menu order from `MENU_ORDER` in `Header.tsx`, names and lines from each offer's `menuTitle` / `navTitle` and `line`, wording from the copy handoff of 2026-11-18, including Platform Escape; the menu no longer opens with a "What we do" link to the home section, a duplicate of its own button, removed 2026-12-02), Case studies (to `/case-studies` since 2026-11-22), About (to `/about`, was Team, 2026-11-18), CTA "Let's talk" to `BOOKING_URL` (Drew, 2026-11-12) |
| `ContactFocus.tsx` | Every `#contact` link scrolls the Name field into view below the sticky header and focuses it, on click and on arrival with the hash |
| `Hero.tsx` | Misha's home banner (412:1907, 2026-11-13) through `SubpageHero variant="home"`: the offer heroes' swoosh band, header clear at the top, MB11's Z on the right (hidden at 760px and narrower since 2026-11-17), no line art, "AI made everyone an IT expert. It didn't make IT work." (copy handoff of 2026-11-18; the two "IT"s get no special styling until Misha decides), button "Get a free Reality Check", no proof line (removed 2026-11-13), outlined "Book a 20-minute call" pill to `BOOKING_URL` beside the primary CTA. each page's OG card in `public/og/` (and `public/og-image.jpg`, the home card) is drawn from its hero by `npm run og` (`tools/og-images.mjs`), so rerun it after any hero, page name, or headline change |
| `LogoBand.tsx` | "Where our team has worked", names as muted text, never labelled as clients |
| `TrackRecord.tsx` | Proof (Drew, 2026-11-13, batch 2 copy, cut 2026-11-22), grey band, eyebrow "Case studies", heading "Built to last", anchor `#track-record`. A bento of four media-led cards (design pass, 2026-11-22) in Misha's tile layout of 2026-12-03 (503:536 to 503:546, applied 2026-12-04): two rows of one height on a 21-column grid, Heritage Global Partners featured at two thirds on the left with CCCV beside it (Drew's order, the mock has them the other way round), then Legacy Studios at about 57% and Disaster Legal Services California at 43%. Each card's surface is Misha's colour for the case as drawn (blue, red, green: white text 5.11:1 or better) or, for CCCV, its purple deepened with ink, the number first, large, in white, counting up on entry, then client, meta line, the first Proof sentence (Legacy Studios and CCCV only), and "Read the case" (`CASE_LINK_LABEL` in `caseStudies.ts`, with the accessible name "Read the case: <client>" from `caseLinkName`, Drew, 2026-11-22, in place of "More"), whose link covers the card, over the case's screenshot in a CSS browser frame cropped by the card. The CCCV card and case show the top of ccconejovalley.com (`public/work/cccv-home-*.webp`, captured 2026-12-04, Misha: "REAL SITE IMAGE Not just background"), not the sunburst art. Then `ExperienceStrip` as a credential band inside the same grey band. The full Problem / What we built / Proof copy, screenshots, and product links are on `/case-studies`. CCCV (in llms.txt since 2026-11-13 at Drew's request, status "Live" and linked to ccconejovalley.com since 2026-12-02; no case is in the schema), Heritage Global Partners, Legacy Studios (Teddy Bear Portraits) with both screenshots and USNA and USMA portal links (academy shot cropped clear of all insignia), Legal Access Alameda (no link, label as text). Hidden hawaii.surf card first behind `HAWAII_CARD` |
| `Problem.tsx` | "Problem", on the ground: a full-width statement at one and a half times the hero size, revealed line by line, "wrong" in red and "without telling you." light italic, then "Someone has to check." (cut 2026-11-22) |
| `FixWeek.tsx` | Fix, in the order of Misha's mock of 2026-12-03 (503:553 to 503:556, applied 2026-12-04): heading and intro with his flag (503:599, `public/art/fix-flag.svg`) to the right in place of MB11's four-piece Z, then the cards, then the guarantee as one centred line in `--color-fix-blue` followed by its terms (`FIX_GUARANTEE_TERMS`), then "What a week can fix" (`FIX_SCOPE_HEADING`) as a row of the AI Visibility, Platform Escape, and Accessibility offer tiles on the ground (`.fix-grid--ground`: the band's tint over the band blue, moved from Partner on 2026-12-04 by Drew, for Misha to revise), the callout, and the link. "Things we've fixed" is three before-and-after cards (design pass, 2026-11-22): a coded illustration (`FixIllustrations.tsx`) that plays from the broken state to the fixed one on reveal and replays on hover or from its button, a category chip (`.chip`: Accessibility, Security, SEO), the problem, and the outcome band in `--color-fix-blue`, rows shared by subgrid so the bands align; whole sentences from `/fix-week` where the full examples are, a callout, link to `/fix-week`. All from `FIX_HOME` in `fixWeek.ts` (cut 2026-11-22). `/fix-week` keeps its own block order and hero icon and takes the blue bars and the small centred guarantee through the shared components |
| `RealityCheck.tsx` | Check, blue band: heading, two intro lines (`RC_HOME_INTRO` in `realityCheck.ts`), one button "Get a free Reality Check" to `#contact`, the "How it works" link, a callout, and the 5 questions as a stepper on the right: one open at a time, first by default, descriptions read from the `/reality-check` "What we check" block, real buttons with `aria-expanded` and `aria-controls`, arrow keys, Home, and End between them (2026-11-22; no booking pill, no line art) |
| `WhatWeFix.tsx` | Partner, anchor `#what-we-do`, blue band, eyebrow "Partner", heading "When the Check calls for more", since 2026-12-04 (Drew) only the Web Partner tile, full width (`.fix-grid--solo`); the other three tiles moved to the home Fix section. Until then a bento grid of four tiles in a darker tint of the band (2026-11-22): Web Partner large, with the ownership callout as an inset panel and Misha's two-piece Z (the old How we work art) inside dotted orbits, then AI Visibility, Platform Escape, and Accessibility, each with its offer icon from `public/art/subpage/` (Platform Escape's is drawn in code until Misha makes one), a gradient capsule in the brand's shape language, a title, one line (the handoff's, the menu subtext), and its pill, whose link covers the tile. The Rescue card's text moved to `/fix-week`; the Brand system card is gone. Tile lines come from each offer's `line` / `tileLine`. Nothing renders an offer's `summary` since 2026-11-22 (only a flagged offer with no `line` falls back to it), and the old Accessibility and Web Partner card paragraphs were deleted from the data the same day (Drew). The Web Partner lead tile carries its accent capsule like the other tiles |
| `LogoBand.tsx` `ExperienceStrip` | The credibility strip as a credential row: four equal columns on Misha's left-to-right blue gradient (503:563, applied 2026-12-04, from `--color-band-blue` to `--color-band-deep`: the comp's lighter start gives the 18px lines 4.10:1, so it starts at the AA blue, 4.51:1) inside Proof, a coded line icon in yellow over each line, the anchor bold (HIPAA first since 2026-12-04, then IBM.com, 20,000 users, since 2010), rendered by `TrackRecord`, label screen-reader only |
| `WhoWeAre.tsx` | On home since 2026-11-22 the compact form (`bios={false}`): the intro's first line "We were already the guys. Now we're the guys with AI." is the headline in place of "Principals", its second line the only supporting line ("Fast, fair and friendly." is on `/about` only), one row of small photos with name and title beside them, no cards, and one "About ZAC" link. `/about` keeps the description that follows. "Team", heading "Principals", the team intro, white band (`.band--white`, Drew, 2026-11-22, over MB11's grey), three 176px white circles with a 1px `--color-image-stroke` keyline, black and white photos on their original backgrounds, faces matched in size and eye height (initials without a photo; each photo's alt is "Portrait of" and the card name, Drew, 2026-12-02) then full name, role, bio paragraphs, all from `src/pages/team.ts`. On home and on `/about` |
| `pages/AboutPage.tsx` | `/about` (Drew, 2026-11-18): `SubpageHero` named "About", h1 "About ZAC" held left with the four "What is ZAC" paragraphs right, the home credential band (`ExperienceStrip`, added 2026-11-22), a "How we work" block of the three principle lines as callouts (`src/pages/principles.ts`, verbatim from the removed home section), `WhoWeAre` with bios, and `Closing` with a button. AboutPage schema with BreadcrumbList Home > About and the three Person entries, OG card `public/og/about.jpg`, in the sitemap and `llms.txt`, linked from the top bar and the footer |
| `pages/CaseStudiesPage.tsx` | `/case-studies` (Drew's pass 1 handoff, 2026-11-22): `SubpageHero` named "Case studies", h1 "Built to last", the intro, a results strip of the four numbers linking to their cases, a client index (sticky column at 1081px and wider with a scroll progress track, scrolling chips below, current case marked), then the cases on alternating ground and white surfaces, the work as the hero (design pass, 2026-11-22): the client name with the facts as a chip row under it (sector, status, each link), the number on the case's accent surface as a bar that pins under the header at 1081px and wider, the screenshot in a large `BrowserFrame` the full width of the column on the same surface (Legacy Studios layers two), and Problem / What we built / Proof as three panels in a row, Proof heaviest on the accent. Drew cut five sentences from the case copy the same day (removal only, noted in `caseStudies.ts`). One colour a case, the same one as its home card (`caseColors()`), on the number bar, the stage, the Proof panel, and the result strip's numbers. The cases run in the home order, and CCCV's lead image is the site screenshot. One CTA "Get a free Reality Check". CollectionPage and BreadcrumbList schema (cases not listed), OG card `public/og/case-studies.jpg`, in the sitemap and `llms.txt`, linked from the top bar and the footer |
| `pages/FaqPage.tsx` | `/faq` (Drew, 2026-11-17), moved off the home page (`HomeFaq.tsx` parked in `.superseded/`): `SubpageHero` with the name "FAQ" and no icon, h1 "Questions" with jump links, the 7 questions from `src/pages/faq.ts` (which also feeds its FAQPage schema) as accordions in four groups (Cost, The work, Ownership, Accessibility: runs of neighbours, so the order is unchanged), `RelatedOffers` labelled "What we do", and `Closing` with a button. BreadcrumbList Home > FAQ, OG card `public/og/faq.jpg`, in the sitemap and `llms.txt`, linked from the footer, not in the main nav |
| `RelatedOffers.tsx` | The offers block on offer pages ("Other services") and `/faq`: label as an `.eyebrow` h2, then the home Partner tiles (`OfferTile`) on the blue band, each with its hero icon, its menu line (`line` / `tileLine`), and "More" (2026-11-22). Misha's white offer cards (423:2429) are no longer rendered; their `.offer-card` styles stay until he decides |
| `Closing.tsx`, `ContactForm.tsx` | "Connect", the form (since 2026-12-04 a reply line, "Andrew replies within one business day...", sits above "Send it", on home and `/reality-check`, which share the form) and the mark beside it on the section's ground (the comp's white circle behind the mark was removed on 2026-12-04 at Drew's request, and `.closing-circle` is now only the box that places the mark), also rendered on `/reality-check`. With scripting on the form validates inline on blur and submit, with the handler's own messages (`functions/api/contact.ts`), `aria-invalid`, `aria-describedby`, and focus moved to the first mistake; with it off the browser's checks apply |
| `pages/ContactResult.tsx` | The pages after the form at `/contact/thanks`, `/contact/not-sent`, `/contact/error`: blue band, Z, noindex, out of the sitemap. The handler fills `[data-slot]` elements and `#contact-data` so hydration matches. It answers at `/api/contact`, which the router does not know, so `#contact-data` names the variant and `main.tsx` moves the address to `/contact/<variant>` before hydrating (2026-12-02; without it every result turned into the 404 page). The thank-you page hides the header CTA |
| `pages/NotFound.tsx` | The 404, in the result pages' layout: "Page not found", one line, links to Home and the five offers. Catch-all route, prerendered to `dist/404.html`, which `functions/worker.ts` serves with status 404 for any path the assets lack. noindex, out of the sitemap |
| `Footer.tsx` | Links absolute so they work from offer pages. The Site group ends with About (`/about`, was Team, 2026-11-18) and FAQ (`/faq`) |
| `Brand.tsx` | Serves the board's wordmark SVG and the closing mark |
| `SubpageHero.tsx` | The offer page hero from Misha's 417:2047 and siblings: band with swoosh art, icon, page name (a `p` at h1 size), `accent` prop for the colour the band fades to: each offer's `heroAccent` (`--color-hero-*`, Misha's question 40 colours, The Fix and Web Partner darkened for AA). Unset on the home banner, which stays flat blue. `variant="home"` is the home banner (412:1907), with the home hero's content as children |
| `pages/OfferPage.tsx` | Shared offer page template, built from the home page's components since 2026-11-22 so Misha's revisions to them reach every page (reuse, never fork: add a prop or a block `view`). `SubpageHero` with the staged entrance, then the headline (the offer's `h1`) and subline (a `Callout`) held left with the intro right, then each block in a two-column section on alternating ground and white: stepper, steps on a rail, icon lists, labelled cards, single-paragraph statements, the before-and-after cards and guarantee, callouts for a block's closing lines and the proof, the FAQ accordion, `RelatedOffers` as the home tiles, and `Closing`. Block data says how it is shown (`view`, `icon`, kind `examples`), never changes what it says. FAQ data also renders the FAQPage schema so the two cannot diverge |
| `pages/offers/*.ts` | Copy for each offer page, straight from `docs/site-copy-v5.md` (v4 body copy where v5 says it stands) |
| `lib/meta.ts`, `lib/schema.ts` | Per-route head and JSON-LD, consumed by the prerender |
| `functions/worker.ts`, `functions/api/contact.ts` | The Worker: static assets, `POST /api/contact`, noindex on every non-production host |
| `public/llms.txt` | Replaced with the v5 text |
| `sitemap.xml` | Written by the prerender from the live routes: home, six offer pages, `/case-studies`, `/faq`, and `/about` |

## Keep these

One v1 interaction survived the move to Misha's light, flat design and should stay:
- The THEN/NOW row-draw. v5 has no comparison table, so it lives on as the arrows in `FlowRow`, which draw once, in order. `ShiftComparison.tsx` is parked in `.superseded/`.

Retired with the redesign, files parked in `.superseded/` until Drew says to delete them: the hero forge artwork, mote and ember fields, the horizon arc, the service row ignition, and, with v5, `Services`, `ServiceCard`, `HowItWorks`, `StartHere`, `FinalCTA`, and `ShiftComparison`. The signal-flow sequence in `HowItWorks` was removed on 2026-09-23 at Drew's request; do not bring it back.
- Motion is **reactive, not ambient**. Nothing animates until a pointer or keyboard arrives. Respect `prefers-reduced-motion` everywhere.

## Stack notes

React 19 + TypeScript + Vite · global CSS (motion included) · Cloudflare Workers static assets
Styling is **global CSS, not CSS Modules**. `src/styles/layout.css` carries section composition, `globals.css` the primitives, `interactive.css` and `motion.css` the behaviour. Fonts: Avenir from the system where it exists, Figtree self-hosted (`@fontsource/figtree`, 400 and 900) as the fallback.
Previews: build locally, then `npx wrangler deploy --name website-<branch>-preview`. Production `website` deploys from main only.
Design tokens live in `design/tokens.json` and are generated into `src/styles/tokens.css` by `scripts/build-tokens.mjs`. See the Design system section below.
There is **no test framework** in this repo. Verification is `npm run build` (runs the token gate, then `tsc -b` and `tsc -p functions`), the voice gate at `scripts/voice-check.sh`, and measuring the running page (`npx wrangler dev` serves the Worker locally).

**Checks by change type** (Drew, 2026-11-22: keep token cost down; a prompt that asks for more wins):
- Text-only edits: build and voice gate only. No Lighthouse, no screenshots.
- Layout, component, asset, or script changes: Lighthouse mobile on the touched pages, local build only. Screenshots at 1280 and 390 of the touched pages only. Layout shift and overflow checks on the touched pages.
- Full sweep (all pages, production Lighthouse, 768, keyboard, reduced motion, no-JS): only when the prompt asks for it.
`wrangler.toml` runs `functions/worker.ts` in front of the static assets (`run_worker_first`). It decides production by hostname: anything not `zacforge.com` gets `X-Robots-Tag: noindex` and a `Disallow` robots.txt. The contact form keys (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `VITE_TURNSTILE_SITE_KEY`) are optional, see README.md.
`functions/api/chat.ts` is a stub returning 501 and is **not** routed by the Worker. Leave it alone unless asked.

## Open slots

Two slots were picked on 2026-08-20 and stand for v4. Ship them exactly as written and do not re-offer either choice.

- **Team bios:** all three replaced by Drew on 2026-11-22 ("A classically trained designer...", "Luke has built alongside Andrew..."), in `src/pages/team.ts`, and carried into each Person schema entry as `description`. Andrew's first sentence changed on 2026-12-04 (Drew) to "He built for the web at startups, his own agency, and IBM, where he was a lead developer for IBM.com North America.", which dropped the "25 years" year count. Add no others.
- **IBM/MMG timeline framing:** "It started while he was still at IBM and has outlasted that tenure." v5 words it "and outlasted that tenure" in Track record.

The v5 deck fills the Web Partner platforms answer, and it ships.

Still open in v5. Slots with working text ship that text; slots without it are left out rather than filled:

- **Legal Access Alameda** URL, years, and its number. The card ships with the 2026-11-05 body and a TODO in `TrackRecord.tsx`.
- **hawaii.surf before and after numbers.** The card and the `/ai-visibility` proof block ship hidden.
- **zacforge.com check result** for the `/ai-visibility` proof block.
- **LinkedIn URL** for the `sameAs` schema property.
- **Misha's review** of Services row 04 and `/brand-system`, and how he is described there. That page also ships with the "Who does the work" paragraph omitted.
- **Design questions for Misha**, 44 of them (20 new since MB11), in `design/DESIGN-SYSTEM-NOTES.md`. The v4 stats row is not built until he answers.

If new copy is ever missing, the rule still stands: ask rather than filling the gap.
