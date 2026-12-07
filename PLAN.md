# Lumina Webworks — Website Plan (v3, complete)

**Decided:** Indian startups & D2C brands · websites + mobile apps · "starting from" pricing · precision-studio direction.
**Basis:** audit of `dharaneesh-sys` (30 repos) and `am-devanand` (37 repos) on 2026-12-07; Indian pricing research (Nov 2026); local design skills; local stack versions (`Next 16.2.3`, `React 19.2.4`, `Tailwind 4`).

**What changed from v1:** added page-by-page section specs with word budgets, per-route SEO metadata, a component inventory and project data model, form and database specs, commercial terms and objection answers, owner-hours per task, asset shot lists, outreach templates, a deferred backlog, and an assumptions log.

**What v3 completes:** the written copy for all eight routes, all three case studies in full, the six FAQ answers, and the SOW, invoice, privacy and terms drafts. Part I is the spec, Part II is the copy you paste, Part III is what you send a client, Part IV is the gate.

**`[CONFIRM: …]`** marks the facts only you two know; the ones that block launch are collected in §H9. Everything else in this document is finished — if it needed your input, it would be marked.

---

## Contents
**Part I — the spec:** `00` Read this first · `01` Decisions & assumptions · `02` The honest read · `03` Positioning · `04` Name, domain, email · `05` Architecture & SEO · `06` Page specs · `07` Case studies · `08` Proof & founding clients · `09` Design system · `10` Pricing & terms · `11` Tech & infra · `12` Build plan · `13` Assets · `14` Content checklist · `15` Launch checklist · `16` First 90 days · `17` Backlog · `18` Risks · Sources

**Part II — final copy:** hero, all eight routes, three case studies, FAQ, form, errors
**Part III — client documents:** SOW, invoice, privacy, terms, founding-client offer
**Part IV — definition of done:** the gate before you call it launched

---

## 00. Read this first

Three claims must land within five seconds of the homepage loading:

1. **They build the website *and* the app.** (Not a design agency that "also does dev".)
2. **The work is real and inspectable.** Three links you can click, not three paragraphs of adjectives.
3. **The price is knowable.** A number on the page, before the call.

If a change to this plan weakens any of those three, don't make it.

**What actually decides success:** three working live links, honest labels on the work, and published prices. Everything else is craft on top. A beautiful site with dead links fails; a plain site where a founder installs your APK in forty seconds wins.

**The one-line answer** for when someone asks what you do:
> "We're two people — we design, build and run websites and mobile apps for startups. One team, so there's no gap between the site and the app."

---

## 01. Decisions & assumptions

| # | Decision | Value | Source | Risk if wrong |
|---|---|---|---|---|
| 1 | Target client | Indian startups & D2C brands | You | Copy will read too "local shop" or too "enterprise" |
| 2 | Positioning | Websites **and** mobile apps | You | Undersells range if you ship a website-only site |
| 3 | Scope | 6 pages + 3 deep case studies + experiments strip | My call | Too thin if case studies are weak — mitigate in §07 |
| 4 | Pricing display | "Starting from" bands | You | Written bands become the real floor; never quote below |
| 5 | Visual direction | Precision studio, near-white, one signal accent | You | Reads cold if the writing is cold |
| 6 | Skills | Use installed only (`ui-ux-pro-max`, `design`, `design-system`, `brand`, `ui-styling`, `banner-design`) | You | None |

### Assumptions to confirm before build (do not ship these unverified)

| Assumption | Why it matters | Confirm by |
|---|---|---|
| **City = Coimbatore** | Appears in the hero and `/studio`; a wrong city is immediately disqualifying | Stating the city you will actually meet clients in |
| **"We" = both of you on every project** | Overclaiming is the fastest way to lose a deal in a reference call | Use the `lead` field in §07; say "led by X" where true |
| **No GST registration yet** | Changes invoice wording and the "prices exclude GST" line | Checking whether either of you is registered |
| **You can expose a public port** | Self-hosting needs inbound 80/443 from your Ubuntu box (currently reached over Tailscale) | Testing from a phone on mobile data |
| **ClutchD apps can be shared as APKs** | The flagship case study's strongest proof | Confirming no dependency on private keys/backend you can't ship |
| **Neither of you has a paying client yet** | Entire §08 is built on this | Telling me if that changed |
| **Both have ~12 hrs/week for three weeks** | The only schedule risk that matters | Agreeing it with each other before week 1 |

---

## 02. The honest read

You are not two beginners with a portfolio. You are two people who have each shipped a complete system end-to-end, and the coverage between you is unusually full for a two-person studio: design → web → native mobile → API → database → deploy → CI.

### Evidence, with named leads

| Evidence | Lead | What it proves | Why a client cares |
|---|---|---|---|
| **ClutchD 2.0** — FastAPI + async SQLAlchemy 2 + PostGIS + Redis, Next.js 16 admin, **two Expo SDK 58 apps**, shared `contracts`/`domain`/`mobile-core` packages, Docker + Caddy + systemd, `make test/lint/typecheck/build/secret-scan` | Devanand | Architecture held across web + iOS + Android + API simultaneously | Website agencies can't ship an app; app shops can't ship a site |
| **ClutchD v1** — FastAPI + PostGIS + Celery + Redis + JWT, 100+ commits each side, live on your Ubuntu server via systemd | Dharaneesh | Deployment and ops are real, not theoretical | You can host it, not just hand over a zip |
| **ClutchD interaction audit** — 340 `onClick` handlers and 35 routes inventoried before any fix | Dharaneesh | You audit before you change things | Change requests get measured, not guessed |
| **SAGE** — deterministic 5-term carbon engine, 15 plants / 14 sectors, 3-mode optimizer, 50 contract tests, cited factors | Devanand | Defensible domain logic with provenance | A co-founder can interrogate the numbers and they hold |
| **SecureMailScope** — SMTP/IMAP/POP3 + TLS analysis over authorised PCAPs | Both | Security literacy, evidence-based reporting | You can be trusted with user data and payments |
| **email-agent** — Bun + Hono + Gmail agent, scoring, summaries, replies, 51 commits | Dharaneesh | LLM integration inside a real flow | "AI feature" without the hype |
| **kavachfuzz-lite** — ruff 100 + **mypy strict** + pytest, packaged CLI | Dharaneesh | You accept engineering gates | Code another developer can inherit |
| **portfolio / clutchD-portfolio `DESIGN.md`** — token tables, type scales, motion rules | Dharaneesh / Devanand | You already think in systems | The site is intentional at 6 pages or 60 |

### The gaps

1. **No paying clients.** No testimonials, logos, or client metrics. §08 is designed around this.
2. **Nothing deployed publicly.** `homepage` is empty on every repo checked. This is task 2, not a paragraph.
3. **No Lumina brand assets.** `~/logo` holds ClutchD screenshots and AI explorations, not a wordmark.
4. **No commercial scaffolding.** No GST assumption, invoice template, SOW, or maintenance terms.
5. **You are early-career.** Devanand's bio says "passionate beginner". Never write "10+ years" or "50+ brands". Credibility comes from depth and process, which you genuinely have.

---

## 03. Positioning

One sentence, reused verbatim in the hero, the OG description, and the first line of outreach:

> **Lumina Webworks is a two-person studio that designs, builds and runs websites and mobile apps for Indian founders — one team from first sketch to the server it runs on.**

**Category you are claiming:** a *product studio*, not an agency and not a freelancer collective. Two named builders, one accountable team, fixed prices.

**The enemy** (name it once, on the homepage, never again): splitting the work between two vendors and living in the gap where the API was supposed to be.

### Who it is for
- Pre-seed/seed Indian startups needing a marketing site **and** an MVP app, who cannot afford two vendors.
- D2C brands already selling regularly, who need a store that isn't a template, or an app beside it.
- Founders who want to talk to the person writing the code.

### Who it is not for
- ₹8,000 template installs — say so on `/services`; it saves a week.
- Tender/procurement work, or anyone needing a 40-slide capability deck.
- Retainer-only SEO or ads with no build.

### Why you, against the four realistic alternatives

| Option | Typical price | Time | Honest weakness |
|---|---|---|---|
| Template shop | ₹8k–25k | ~1 week | Looks like everyone else; no app, no custom logic |
| Solo freelancer | ₹15k–80k | 3–6 weeks | Rarely does mobile *and* infra; bus factor of one |
| Full agency | ₹1.5L–4L+ | 8–14 weeks | You meet the developer at kickoff; account manager in between |
| No-code (Framer/Shopify) | ₹10k–40k | ~2 weeks | Hard ceiling; no bespoke logic; platform lock-in |
| **Lumina** | **₹45k–3.5L** | **3–12 weeks** | **Two people, so limited parallel capacity — say this out loud** |

That last cell is deliberate. Naming your own constraint is the most credible thing on the page.

### Five differentiators, each with evidence
1. **Web + native from one team** — a monorepo with two shipped Expo apps in it.
2. **Visible engineering discipline** — types, tests, migrations, secret scans, shown as facts not adjectives.
3. **Design systems, not themes** — every project starts from a token sheet you can read.
4. **We run what we ship** — Docker + Caddy + systemd, or your cloud account.
5. **Two people, no account manager** — the person on the call is the person on the commit.

---

## 04. Name, domain, email, handles

- `luminawebworks.com` — **no whois record on 2026-12-07**. `.in` and `.co.in` also clear at time of check.
- **Collision:** `lumina-design.co` already sells web design + app development + branding. Different market, different name, but "Lumina" is not unique in the category. Always use the full "Lumina Webworks"; check the Class 42 register before any trademark spend; keep the wordmark lowercase so it doesn't read as a licensed brand.
- **Register `.com` first**, add `.in` defensively. Use Cloudflare for registrar + DNS + proxy in one place (no markup, free proxy), or any registrar you already trust.

**Email setup (do this in week 1, before any outreach):**
1. `hello@luminawebworks.com` plus `dharaneesh@` and `devanand@`. Zoho Mail's free tier has historically covered a team this size — verify current limits before committing; Google Workspace only if you need the full suite.
2. DNS records: `MX`, `SPF` (`v=spf1 include:... ~all`), `DKIM` (selector from provider), `DMARC` starting at `p=none` with an `rua` address, tightened to `quarantine` after two clean weeks.
3. Send a test to a Gmail address and check "Show original" for `SPF: pass`, `DKIM: pass`, `DMARC: pass` before you email a single founder. A studio whose own mail fails authentication is not selling engineering discipline.
4. Handles: GitHub org, Instagram, LinkedIn company page, X — same string everywhere, claimed the same day.

---

## 05. Architecture & SEO

| Route | Job | Depth | Primary query |
|---|---|---|---|
| `/` | Position, prove, route | 5–6 sections | `web and app development studio india` |
| `/work` | Index + experiments | 1 screen + list | `react native expo portfolio india` |
| `/work/clutchd-2` | Flagship: web + native + API | Long | `multi app platform case study` |
| `/work/sage` | Deterministic engine + tests | Long | `next.js data product case study` |
| `/work/securemailscope` | Security analysis + reporting | Long | `email security audit tool` |
| `/services` | Two tracks + care + prices | Medium | `website development cost india` |
| `/studio` | Who you are, how you work | Medium | `two person development studio` |
| `/start` | Process + intake | Short | `hire web app developer india` |

**Navigation:** header = `Work` · `Services` · `Studio` · `Start a project` (button). Nothing else. Footer = the four links, `hello@`, phone/WhatsApp, city, privacy, terms, and one mono line: *"Served from a server we run."*

**Internal linking rule:** every page must link to `/start` at least once, and `/` links to each case study by name — never "learn more".

### Per-route metadata (use verbatim, then verify lengths)

| Route | Title (≤60) | Description (≤155) |
|---|---|---|
| `/` | Lumina Webworks — websites and apps, one team | Two people building websites and mobile apps for Indian founders. Design, build, deploy and care, from one team — not two vendors. |
| `/work` | Work — Lumina Webworks | Three builds in detail: a four-app vehicle platform, a carbon grading engine with 50 tests, and a mail security analyser. Real code, real links. |
| `/work/clutchd-2` | ClutchD 2.0 — web, iOS and Android from one backend | One account serving four roles across a web admin and two native apps, on FastAPI, PostGIS and Expo. How ClutchD 2.0 is put together. |
| `/work/sage` | SAGE — industrial carbon grading engine | SAGE grades a plant A–F against 25 sector peers and optimises a plan to budget, with every emission factor cited and 50 contract tests behind it. |
| `/work/securemailscope` | SecureMailScope — mail transport security analysis | Analysis of SMTP, IMAP and POP3 traffic over authorised captures, reported as evidence rather than opinion. |
| `/services` | Services and pricing — Lumina Webworks | Websites from ₹45,000, storefronts from ₹1,25,000, web and mobile product builds from ₹3,50,000. Fixed quotes, written terms, no lock-in. |
| `/studio` | Studio — Lumina Webworks | Two people, one team. Who builds what, how a project runs week to week, and the work we don't take on. |
| `/start` | Start a project — Lumina Webworks | How a project begins: a 20-minute call, a written scope within five days, 40% to start. Tell us what you're building. |

---

## 06. Page specs

Word budgets are hard limits — they are what stops the copy turning into a brochure. Write to the budget, then stop.

### `/` — total ≤ 450 words

| # | Block | Content | Budget |
|---|---|---|---|
| 1 | Nav | 4 links + CTA | — |
| 2 | Hero | H1: *"We build the website and the app. One team, both."* · Sub: *"Lumina Webworks is a two-person studio in **[city]**. Design, build, deploy, maintain — web and native mobile. You talk to the people writing the code."* · CTAs: `Start a project` / `See the work` | H1 ≤ 12 words, sub ≤ 32 |
| 3 | Spec strip | Three spec sheets: ClutchD 2.0, SAGE, SecureMailScope (§09 format) | 3 × 5 rows |
| 4 | The gap | *"Two vendors means two timelines, two invoices, and a gap in the middle where the API was supposed to be. We remove the gap by being both."* | ≤ 50 words |
| 5 | What we build | Two blocks: *Launch site* and *Product build*, one line each, both → `/services` | ≤ 40 each |
| 6 | Selected work | Three projects: spec sheet condensed to name + one line + `View →` | 1 line each |
| 7 | How it runs | Four steps, ≤ 6 words each: *Call · Scope in writing · Weekly demo · Launch* | ≤ 40 total |
| 8 | Facts band | `4 apps, one backend` · `50 contract tests` · `mypy strict` · `PostGIS` · `iOS + Android` | mono strip |
| 9 | Close | `Start a project` + `hello@…` + WhatsApp. One line: *"Replies within one business day."* | ≤ 20 |

### `/work` — ≤ 200 words
Intro (≤25 words): what these three prove together. Then the three spec sheets at full size with a one-line result each. Then **Experiments** — a five-row mono list: kavachfuzz-lite · tn-monsoon-dashboard · email-agent · jarvis-rtx · friday-multiagent. Name, one clause, repo link. No case studies here.

### `/work/*` — fixed template, every time
A reader who finishes one must be able to navigate the next without relearning the page.

1. **Spec sheet** — full size (§09).
2. **The situation**, plain, no adjectives.
3. **The hard part**. One specific technical or product constraint. This is the section that wins the deal.
4. **What we built** + 3–6 screenshots with a caption line each stating *what decision the screen shows*.
5. **A decision we'd defend**. Something you chose against the obvious option, and why.
6. **What it doesn't do**. Honest limitation. Non-negotiable.
7. **Stack table** — 6–8 rows, mono, no marketing.
8. **Links** — live, repo, APK. Every one must work or the block is removed.
9. **Next case** — one link, sized like the section heading.

### `/services` — ≤ 500 words
Intro (≤30) → three price cards (§10) → **what's always included** (6 bullets: fixed quote, written scope, weekly demo, responsive to 375px, deploy and handover, 30-day fix window) → **what's excluded** (content writing, domain/hosting fees, third-party subscriptions, GST) → **terms in plain language** (4 lines) → **FAQ, 6 questions** → CTA.

FAQ — answer these, in this order, in ≤ 45 words each:
1. How much does a website cost? (give the ₹45,000 floor and what moves it up)
2. How long does it take?
3. Do I own the code? (yes, on final payment — say it explicitly)
4. What if I need changes after launch? (care plan + change-order rate)
5. Can you work with our existing site/repo? (yes, after a paid audit)
6. Why shouldn't I use a template or no-code? (honest answer: sometimes you should — then say when)

### `/studio` — ≤ 450 words
H1 → two people, each with *what they own* (Dharaneesh: design systems, frontend, infrastructure, security; Devanand: product architecture, APIs, mobile, data engines) → **how we work** (4 rules: one-week design sign-off, weekly demo, one channel for feedback, written change orders) → **what we won't do** (4 bullets: template reskins, unpaid pitch work, "one more page" for free, work we can't maintain) → the honesty line → CTA.
> *"We are early. That means you get our full attention, our best work, and a price that reflects where we are — not a junior's work at an agency's rate."*

### `/start` — ≤ 250 words + form
What happens in the first 14 days (4 dated steps) → what you need from them (logo, content, access, one decision-maker) → the form (§11) → *"Prefer email? hello@…"* → response promise.

---

## 07. Case studies — mapped, with leads and shot lists

**1. ClutchD 2.0 — flagship. Lead: Devanand.**
Situation: vehicle care for Coimbatore, one account that can be a customer, a mechanic, a virtual garage and a physical garage at once. Hard part: the same person in four roles across a web admin and two native apps, with INR stored as integer paise and English + Tamil in one interface. Defend: why two native apps instead of one shell. Limitation: it is your own product, not a commission — label **Built in-house**.
Shots: customer home · role switcher · booking flow · provider job queue · admin dashboard · the Tamil locale · `packages/contracts` tree · CI make-target output.

**2. SAGE — the credibility piece. Lead: Devanand.**
Situation: a plant needs its carbon footprint graded against sector peers. Hard part: every number traceable — CEA 0.7117 tCO₂/MWh, IPCC 2.68 kgCO₂/L cited inline, 50 contract tests, greedy knapsack under a ₹10M cap. Defend: a deterministic engine instead of an LLM. Limitation: demo plants, not audited client data. Label **Built in-house**.
Shots: scorecard · grade breakdown · optimizer ranking · simulator with live levers · provenance badge · plan export (jsPDF) · test output.

**3. SecureMailScope — the trust piece. Lead: Dharaneesh.**
Situation: an organisation wants to know whether its mail is really encrypted, with evidence. Hard part: analysis across SMTP/IMAP/POP3 + TLS from authorised captures, and reporting a finding without over-claiming. Defend: evidence-first reporting over a red/amber/green dashboard. Limitation: needs captures; it is not a live scanner. Label **Built in-house, co-authored**.
Shots: capture summary · per-protocol breakdown · TLS finding detail · exported report page.

Then **Experiments** on `/work`: kavachfuzz-lite (mypy strict, packaged CLI), tn-monsoon-dashboard (public real-time data), email-agent (LLM triage in a real inbox), jarvis-rtx / friday-multiagent (local agents). One clause each.

---

## 08. Proof & founding clients

**Rule: never imply a client relationship that does not exist.** One invented logo, discovered, ends the sale and the reputation. Research on new studios is consistent — visible honesty about being new, paired with founding-client pricing, converts better than pretending to be an agency.

Proof, in order of power:
1. **Live links.** Deploy SAGE and tn-monsoon-dashboard publicly before launch. Both are self-contained and demo-safe.
2. **The APK.** A signed ClutchD customer build on the case study page. Forty seconds from click to installed.
3. **Repos and commit history.** Public and linked. 100+ commits on a backend is its own testimony.
4. **Facts strip.** `50 contract tests` · `4 apps` · `mypy strict` · `secret-scan on every push` · `PostGIS` · `340 handlers audited`.
5. **Process artifacts.** Screenshot `docs/` and `DESIGN.md`. Very few studios can show an architecture doc and a migration log.
6. **Founding-client offer.** Publish it plainly:
   > *"We're taking three founding clients. You get 25% off the listed price. We ask for a named case study and one reference call when it ships. After three, the listed price applies."*
   Three is a real number. Honour it, and say "two left" only when that's true.

---

## 09. Design system — precision studio

The `ui-ux-pro-max` generator proposed a black, motion-driven portfolio grid. Overridden deliberately: near-black + heavy motion is the most crowded look in the category, and it contradicts the restraint your own `DESIGN.md` files already establish. Its checklists still govern §15.

**Differentiation note:** the ClutchD app already uses warm cream with serif headings. The site must not look like the product — keep paper cooler (`#FBFAF7`, not `#FEF3C7`), headings grotesk not serif, and sharp hairlines instead of rounded cards.

### Colour — seven values, no more

| Token | Value | Use |
|---|---|---|
| `--paper` | `#FBFAF7` | Page background |
| `--surface` | `#FFFFFF` | Spec sheets, cards |
| `--ink` | `#131210` | Headlines, body |
| `--ink-2` | `#55524B` | Secondary text |
| `--line` | `#E5E1D8` | Hairlines, borders |
| `--signal` | `#C2410C` | **Interaction only** — links, focus, active, one per screen |
| `--live` | `#15803D` | Status dots only |

No gradients, no shadows (except the focus ring), no second accent. If a value isn't in this table it doesn't enter the codebase — the same rule ClutchD's system states.

### Type
- Display + body: **Space Grotesk** 400/500/700. Labels, data, metadata: **JetBrains Mono** 400/500. Both SIL OFL — self-host the `.woff2`, `font-display: swap`, and set `size-adjust` to keep CLS at zero.
- Avoid Inter: it is the default of every generated site and reads as "no decision was made".
- Scale: XL `clamp(2.75rem, 7vw, 6rem)`/500/`-0.035em`/`0.98` · display `clamp(2rem, 4.5vw, 3.5rem)` · section `1.375rem` · body `1.0625rem`/`1.65`, max `68ch` · label `.75rem` mono uppercase `0.09em` · data `.8125rem` mono `tabular-nums`.

### Space & grid
Spacing scale: `4 8 12 16 24 32 48 64 96 128`. Container `1240`, gutters `24/64/96`, 12 columns. Breakpoints `375 / 768 / 1024 / 1440`. Radius `0` for rules, `2px` inputs, `4px` cards maximum. **Hairlines carry the structure**; no card shadows, no blobs. Sections numbered `01`–`06` in mono. If a rule looks accidental, delete it.

### The signature element: the spec sheet

Every project — homepage strip, work index, case study header — is an instrument data plate, not a thumbnail:

```
CLUTCHD 2.0                        BUILT IN-HOUSE
─────────────────────────────────────────────────
SURFACE     web · iOS · Android
STACK       Next.js 16 · FastAPI · PostGIS · Expo 58
SCALE       4 apps · 1 shared contracts package
GATES       pytest · ruff · tsc · secret-scan
STATUS      ● live            VIEW →
```

Mono labels left, values right, hairline rows, `--live` dot. It is honest (it states "built in-house"), dense, and exactly the aesthetic your engineering culture already produces. Keep the values in data, not markup (§09 model) so they can't drift.

### Motion
Three rules: content rises `4px` and fades on first view (`240ms`, `cubic-bezier(0.2,0,0,1)`, `60ms` stagger, once); links grow an underline from the left (`160ms`); the status dot pulses once on entry. No parallax, no scroll-jacking, no letter-by-letter, no magnetic cursor. `prefers-reduced-motion: reduce` removes all transforms. Precision is restraint.

### Component inventory (14, no more at launch)
`Button` (primary/secondary/ghost × default/hover/active/disabled/loading) · `Nav` · `Footer` · `SpecSheet` · `ProjectCard` · `SectionHeader` (numbered) · `FactStrip` · `StepList` · `PriceCard` · `FAQItem` (`<details>`) · `Field` + `FormError` · `StatusDot` · `InlineLink` · `SkipLink`.
Every interactive element: visible focus (`2px --signal`, offset `2px`), `cursor: pointer`, 44px minimum touch target.

### Project data model

```ts
type ProjectStatus = "live" | "in-progress" | "archived";
type Attribution = "built-in-house" | "client-work" | "co-authored";

interface Project {
  slug: string;
  name: string;
  year: number;
  attribution: Attribution;          // renders in the spec sheet header
  lead: "Dharaneesh" | "Devanand" | "Both";
  surfaces: ("web" | "ios" | "android" | "api" | "cli")[];
  stack: string[];                   // max 5 rendered
  scale: string;                     // "4 apps · 1 shared contracts package"
  gates?: string[];                  // ["pytest", "ruff", "tsc", "secret-scan"]
  status: ProjectStatus;
  summary: string;                   // one line, <= 90 chars
  links: { label: string; href: string; kind: "live" | "repo" | "apk" }[];
  caseStudy: boolean;
}
```

### What makes this not slop — the ten prohibitions
1. No stock photography, ever. 2. No "passionate about crafting delightful digital experiences". 3. No fake logos, testimonials or metrics. 4. No gradients, glows or glassmorphism. 5. No custom cursor, parallax or scroll-jacking. 6. No emoji as icons. 7. No autoplay carousel, no circular "our process" diagram. 8. No sentence that would survive on a competitor's site unchanged. 9. No dark-mode toggle at launch. 10. No "AI-powered" badge.

Plus one positive: every page carries **one** idea a reader could describe a week later. On this site, that's the spec sheet.

---

## 10. Pricing & terms

Market research (Nov 2026, India): freelancer business sites ₹15k–80k, agency ₹50k–1.5L; freelancer stores ₹40k–1.5L, agency ₹1L–3L; freelancer web apps ₹1L–5L, agency ₹2L–15L. A two-person studio with genuine full-stack depth belongs in the **upper freelancer / lower agency** band — and should say so out loud.

| Package | Starting from | Includes | Timeline |
|---|---|---|---|
| **Launch site** | **₹45,000** | 5–8 pages, custom design, responsive, SEO basics, analytics, deploy + handover, 30-day fix window | 3–4 weeks |
| **Storefront** | **₹1,25,000** | Catalogue ~100 SKUs, UPI + cards via Razorpay, orders, GST invoices, shipping, admin | 5–7 weeks |
| **Product build** | **₹3,50,000** | Web app + native app (Expo, iOS + Android), auth and roles, API + DB, deploy, 30-day fix window | 8–12 weeks |
| **Care plan** | **₹6,000/mo** | Hosting, backups, dependency + security updates, 4 hrs of changes, 1-business-day response | ongoing |

**Terms, in the words a client will read:**
- 40% to start, 30% at design sign-off, 30% before launch.
- Prices exclude 18% GST where applicable. Domain, hosting and third-party subscriptions at actual cost.
- **A revision round** = one consolidated written pass. Not an open channel.
- **Change orders** at ₹1,500/hr, quoted and approved before work starts.
- **Cancellation:** work completed is payable, plus 20% of the remainder.
- **Ownership:** full source and IP transfer on final payment. Until then, licence only.
- **Portfolio rights:** you may show the work and name the client after it ships — put this in the SOW, get it signed up front.
- **Care plan** does not include new features, content writing, or marketing.

**Qualification rules:** never quote below ₹45,000. If the budget is genuinely below it, refer out with a one-line reason — a referral builds more goodwill than a bad ₹20k project. If the ask is a template reskin, say no in the first reply.

**Objection answers, prepared — not improvised:**
- *"That's expensive."* → "It is. The floor here is a custom build with a written scope and code you own. If that's not the budget, I'd rather point you to a template than take a fee I can't deliver against."
- *"Can you do it for less?"* → "The price matches the scope; the scope can change. Cut pages or cut the app and the number moves."
- *"You have no clients."* → "Correct. That's why the work is live, the repos are public, and the founding-client rate is 25% off. Judge the code, not the logo wall."
- *"What if you disappear?"* → "You own the repo, the server and the domain from day one, and we hand over an architecture doc. There's nothing to be locked into."

---

## 11. Tech & infrastructure

- **Next.js 16 App Router + TypeScript strict + Tailwind 4**, case studies as MDX in the repo. Static where possible; server actions for the form.
- **Self-host on the Ubuntu box** — Docker + Caddy (automatic TLS) + Cloudflare proxy. Cheapest option, no new vendor, and *"served from a server we run"* is a live demo of differentiator #4.
- **Repo layout:**
```
lumina-webworks/
├── app/
│   ├── page.tsx
│   ├── work/{page.tsx, clutchd-2/page.tsx, sage/page.tsx, securemailscope/page.tsx}
│   ├── services/page.tsx
│   ├── studio/page.tsx
│   ├── start/{page.tsx, thank-you/page.tsx}
│   ├── api/start/route.ts
│   ├── privacy/page.tsx  ·  terms/page.tsx  ·  not-found.tsx
│   └── layout.tsx
├── content/{projects.ts, case-studies/*.mdx}
├── components/{spec-sheet,project-card,section-header,price-card,faq-item,form/*}.tsx
├── lib/{validators.ts, mail.ts, db.ts}
├── public/{fonts,og,screens}
└── infra/{Dockerfile,compose.yml,Caddyfile}
```

- **Contact form** (`POST /api/start`): fields `name`, `email`, `company`, `need` (select: launch site / storefront / product build / not sure), `budget` (select: <45k / 45–125k / 125–350k / 350k+ / not sure), `timeline` (select: <1mo / 1–3mo / 3mo+ / exploring), `message` (optional, ≤500 chars). Server-side validation with zod-shaped rules, `_gotcha` honeypot, minimum 3s fill time, 3 submissions/hour/IP. On success: insert row, notify `hello@` with the visitor as `Reply-To`, send one auto-reply, redirect to `/start/thank-you`.
  - Auto-reply copy: *"Thanks — this is a real inbox and a real person reads it. You'll hear from one of us within one business day. If it's urgent, WhatsApp the number in the footer."*
  - Error copy: state the field, not "something went wrong". Errors announced with `role="alert"` and `aria-describedby`.
- **Database:** Postgres on the same box, one table —
```sql
create table submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null, email text not null, company text,
  need text not null, budget text not null, timeline text not null,
  message text, source text, ip_hash text not null, user_agent text
);
```
  Store `sha256(ip + salt)`, never the raw IP. Retention: delete after 12 months.
- **Email sending:** no form SaaS at ~50/month. The service catalog's only email entry is **Knock**, an orchestration layer that still requires SendGrid or Postmark beneath it — wrong shape at this volume. Use your own route + the mailbox's SMTP.
- **Analytics:** the catalog returned no provider. Don't add one yet — Cloudflare Web Analytics is free, cookieless, and already behind the proxy, so no consent banner. Events to track: `cta_click` (which CTA), `spec_sheet_view`, `case_study_75`, `form_start`, `form_submit`, `form_error`.
- **Gates:** `tsc --noEmit`, ESLint, `next build`, link checker (curl every internal + external href), secret scan. Same bar you hold elsewhere.
- **Ops:** nightly `pg_dump` to object storage, restore tested once before launch, uptime check every 5 minutes with a phone alert, Caddy logging enabled, one `docker compose up -d` deploy script.

**Performance budget:** LCP < 1.8s on 4G mobile · CLS < 0.02 · homepage JS < 120KB · no third-party script except analytics.

---

## 12. Build plan — three weeks, ~70 hours

`D` = Dharaneesh (design systems, frontend, infra, security) · `V` = Devanand (product architecture, APIs, mobile, data)

| Week | Task | Owner | Hrs |
|---|---|---|---|
| 1 | Domain, DNS, `hello@` + SPF/DKIM/DMARC verified | D | 3 |
| 1 | Deploy SAGE + tn-monsoon-dashboard publicly | V | 4 |
| 1 | Token layer, fonts, primitives | D | 6 |
| 1 | `SpecSheet` + `ProjectCard` from real data | D | 3 |
| 1 | Homepage, all 9 blocks | D | 8 |
| 2 | Case study — ClutchD 2.0 (+ shot capture) | V | 7 |
| 2 | Case study — SAGE | V | 5 |
| 2 | Case study — SecureMailScope | D | 5 |
| 2 | `/work` index + experiments strip | D | 3 |
| 2 | `/services` + FAQ | V | 4 |
| 2 | `/studio` | V | 3 |
| 2 | `/start` + form + API + DB + auto-reply | D | 7 |
| 3 | OG images (8), favicon set, sitemap, robots, JSON-LD | D | 4 |
| 3 | Accessibility + performance pass, real Android test | Both | 5 |
| 3 | `/privacy`, `/terms`, invoice + SOW templates | V | 3 |
| 3 | Deploy, DNS cutover, launch, first ten emails | Both | 3 |

**Week 1 done when:** homepage holds at 375/768/1440, Lighthouse ≥95 perf and a11y, spec sheet renders from `projects.ts` rather than hardcoded markup.
**Week 2 done when:** every claim traces to a repo, a live URL, or a stated in-house label. If you can't link it, you can't claim it.
**Week 3 done when:** the form has been submitted from a real phone on mobile data and the email arrived with a working Reply-To; a keyboard-only pass reaches every CTA; a mid-range Android loads the homepage under 2.5s on 4G.

**If capacity collapses** (ClutchD 2.0 will demand it): ship Home + Work + 3 case studies + Start. Cut Experiments, `/studio` prose, and the care-plan block. Never cut the case studies or the live links.

---

## 13. Assets to produce

| Asset | Spec | Owner |
|---|---|---|
| Wordmark | SVG, lowercase `lumina` + mono `webworks`, one axiom: the signal-orange full stop. Mono and reversed variants. | D |
| Favicon | 16/32/180/512 + `site.webmanifest`; a single `L` glyph, not the full word | D |
| OG images | 1200×630 per route, 8 total, spec-sheet layout so the card reads as a data plate | D |
| Screenshots | 18–24 at 2× — ClutchD 8, SAGE 7, SecureMailScope 4, experiments 3. Device frames drawn in CSS, no third-party mockup images | Both |
| Founder photos | Optional. If none, use name + role + what they own, which often reads stronger | Both |
| Facts strip values | Verified numbers only, in `projects.ts` | Both |
| Email signature | Name, role, studio, `hello@`, one link | Both |
| 1-page capability sheet | PDF, generated from the same content — only for clients who ask | V |

---

## 14. Content checklist

- [ ] Final wordmark + favicon decision
- [ ] Confirm the city, and the exact sentence about where you work from
- [ ] Who is "we", and which projects carry which lead
- [ ] 18–24 screenshots at 2×, including at least one hard/ugly screen per case study
- [ ] Two APK links + the SAGE demo URL, both tested from a phone
- [ ] Two short bios, no unearned titles
- [ ] Phone/WhatsApp, `hello@`, city, GST status
- [ ] Founding-client wording both of you will honour
- [ ] The written answer to *"why trust two people I found on the internet?"*
- [ ] Verified facts-strip numbers, typed into `projects.ts`

---

## 15. Launch checklist

- [ ] Every project has a truthful label and a working link; no dead "View live"
- [ ] No stock photos, emoji icons, fake logos, invented metrics or testimonials
- [ ] Lighthouse mobile: ≥95 perf, ≥95 a11y, 100 best practices, 100 SEO
- [ ] Contrast 4.5:1; touch targets ≥44px; visible focus everywhere
- [ ] `prefers-reduced-motion` honoured; no custom cursor; form usable by keyboard
- [ ] OG/Twitter cards previewed in a debugger; favicons at all four sizes
- [ ] 404 page, `/privacy`, `/terms`, and a `mailto:` fallback beside the form
- [ ] Form tested end-to-end on a real phone; auto-reply received; Reply-To correct
- [ ] SPF/DKIM/DMARC pass on the studio's own mail
- [ ] Tested on a mid-range Android on mobile data, not only desktop DevTools
- [ ] Backup restored once, successfully
- [ ] Prices, terms and the response promise match what you will actually honour

---

## 16. First 90 days

The site is not the business. Twenty conversations beat a thousand visits.

- **Week 1:** send the link to ten founders you already know. Ask for one introduction each, not a sale.
- **Ongoing:** two free teardowns a month — a real review of a real site, sent as a short PDF. Cheapest way for a new studio to be taken seriously, and it produces the testimonials the site lacks.
- **Publish one spec sheet per shipped project** on LinkedIn and X. The format is the content.
- **Track one number** for the quarter: qualified conversations started. Not traffic.

**Intro ask** (send to someone you know, 3 lines):
> "We've started a studio — Lumina Webworks. Websites and apps, two of us, fixed prices. Site's up: [link]. Not asking you to buy anything. If you know one founder who's about to pay two vendors for the same project, I'd like to meet them."

**Teardown offer** (to a target, 4 lines):
> "I looked at [site] on my phone. Three things are costing you enquiries: [specific], [specific], [specific]. I've written them up in a page, no charge, no call needed. If you want us to fix them, we start at ₹45,000 and take three weeks. If not, the notes are yours."

**Follow-up** (after 7 days of silence, 2 lines):
> "Closing the loop on this — happy to leave it here. If timing's the issue, tell me the month and I'll come back then."

---

## 17. Deferred backlog (do not build now)

Journal/writing (content debt you won't service) · pricing calculator (wait until 10 real quotes) · client portal · public status page · testimonials page (only once earned) · Tamil/Hindi toggle · newsletter · referral programme · case study #4 · PDF capability deck · dark mode.

Revisit each at the 90-day mark, not before.

---

## 18. Risks

| Risk | Mitigation |
|---|---|
| Site reads as a personal portfolio | Two named people with owned areas, company voice in the hero, "Built in-house" as a feature |
| Credibility gap on first contact | Founding-client framing, live demos, repo links, published prices, honest `/studio` |
| Overclaiming joint work | `lead` field per project; say "led by" where true |
| Wrong city or availability claim | Confirm before build; it's the cheapest disqualifier to avoid |
| Single server is a single point of failure | Nightly backup to object storage, tested restore, uptime alert, docs in `infra/` |
| Fixed price + moving scope | Written scope, revision rounds defined, ₹1,500/hr change orders |
| Case studies rot | Version/date on each; `status` field allowed to say "archived" honestly |
| Both busy with ClutchD 2.0 | Three-week scope ships anyway; cut Experiments first, never the case studies |
| Name collision with `lumina-design.co` | Always use the full name; check Class 42 before trademark spend |
| Clients expect ranking from "SEO basics" | Say plainly: technical SEO only; ranking is a separate engagement |

---

## Sources
- Market bands: neweb.ai (Nov 2026), mohitgoyal.in (Nov 2026), nuwizo.com, brightinfonet.com, manastudio.in, apricornsolutions.com
- Site patterns: themencode.com (2026 agency guide), avoxan.com (new-studio teardown), venvider.com, replo.app (24 agency sites scored), framer.com small-business examples
- Design data: `~/.opencode/skills/ui-ux-pro-max` (styles, colour, typography, pre-delivery checklist)
- Stack versions: `ClutchD/ClutchD-App/package.json` (Next 16.2.3, React 19.2.4, Tailwind 4)

---

# Part II — Final copy

Paste-ready. The word budgets live in §06, and this copy is written to fit inside them — count when you paste, and cut rather than add. Where a sentence needs a fact you hold, it is marked `[CONFIRM: …]` and listed in §H9.

**Voice rules, applied in everything below:** one idea per sentence, no adjectives doing the work of evidence, no sentence that could sit on a competitor's site unchanged. Read it aloud — if it sounds like a brochure, cut it.

---

## H1. Homepage

### 01 Hero

> # We build the website and the app.
> ## One team, both.

*Body:*
> Two people, one team. We design, build, deploy and maintain websites and native apps — so there is no gap between the site and the app where the API was supposed to be.

*Buttons:* `Start a project` → `/start` · `See the work` → `/work`

*Under the buttons, mono, one line:* `Websites from ₹45,000 · Product builds from ₹3,50,000 · Replies in one business day`

*No city. It is unverified, and the sentence is stronger without it. If you want it, add it as the final clause of the body: "…in [city]."*

### 02 The gap

*Heading:* Two vendors, one seam
*Body:*
> You need a site that explains the company and an app your customers will actually open. Split that between two vendors and you get two timelines, two invoices, and an integration nobody owns. We do both, so the seam is our problem, not yours.

### 03 What we build

*Heading:* Two ways to work with us

**Launch site** — A five to eight page site designed from scratch, deployed and handed over. From ₹45,000, three to four weeks. → `/services`
**Product build** — A web app and a native app on one backend. From ₹3,50,000, eight to twelve weeks. → `/services`

### 04 Selected work

*Heading:* Three builds, in detail

| Project | One line | |
|---|---|---|
| **ClutchD 2.0** | One account, four roles, four apps — web admin, iOS and Android on a single FastAPI backend. | `View →` |
| **SAGE** | Industrial carbon graded A–F against 25 sector peers, every factor cited, 50 contract tests. | `View →` |
| **SecureMailScope** | Mail transport analysed as evidence rather than opinion. | `View →` |

### 05 How it runs

*Heading:* Four steps, no surprises

`01` **Call** — 20 minutes, no deck.
`02` **Scope** — Written, fixed price, five days.
`03` **Build** — Weekly demo, one channel.
`04` **Launch** — Deploy, handover, 30-day fixes.

### 06 Facts

`4 apps, one backend` · `50 contract tests` · `mypy strict` · `PostGIS` · `iOS + Android`

### 07 Close

> ## Tell us what you're building.
> One call, then a written scope within five days. One of us answers every message.

*Buttons:* `Start a project` · `hello@luminawebworks.com` · `WhatsApp [CONFIRM: number]`

---

## H2. Work index

> ## Work

*Intro:*
> Three builds, chosen because each proves something different — breadth, rigour, and trust. All three were built in-house, and the code is public. That is the honest version, and it is also the useful one: you can read how we think before you email.

Then the three spec sheets at full size (§I.09), each followed by one line stating the result:

- **ClutchD 2.0** — Four surfaces, one backend, two native binaries sharing a single contracts package.
- **SAGE** — A deterministic grading engine where every number traces to a cited factor and a test.
- **SecureMailScope** — A transport analysis that reports what it observed and refuses to state what it didn't.

*Then:*
> ### Experiments
> Smaller things we built to answer a question.

| | |
|---|---|
| **kavachfuzz-lite** | A Python fuzzer held to `mypy strict` with a packaged CLI. |
| **tn-monsoon-dashboard** | Real-time monsoon, reservoir and alert data for Tamil Nadu. |
| **email-agent** | An inbox that ranks what matters and drafts the reply. |
| **jarvis-rtx** | A local agent on Ollama and Whisper with an allowlist. |
| **friday-multiagent** | Voice, orb and desk HUD across FastMCP and LiveKit. |

---

## H3. Case study — ClutchD 2.0 (lead: Devanand)

**Spec sheet**

```
CLUTCHD 2.0                        BUILT IN-HOUSE
─────────────────────────────────────────────────
SURFACE     web · iOS · Android
STACK       FastAPI · PostGIS · Next.js 16 · Expo 58
SCALE       4 apps · 1 shared contracts package
GATES       pytest · ruff · tsc · secret-scan
STATUS      ● live            VIEW →
```

**The situation**

> Coimbatore runs on vehicle service. A customer books a repair, a mechanic accepts it, a garage schedules it, and a fleet owner wants all of it in one place — and in most software those are four products with four logins. ClutchD 2.0 asks the opposite question: what if one account could be all four at once, on the web and on a phone, in English or Tamil, with every rupee stored the same way?

**The hard part**

> One identity, four roles, and permission that changes with the role rather than the user. The API has to answer "what can this person see right now" for a customer browsing a garage, for the same person accepting a job as a mechanic, and for the same person closing the books as an owner. We modelled it as role-scoped access on one account, stored money as integer paise so no floating point ever touches an invoice, and resolved every user-facing string through one i18n layer shared by the web admin and both apps. The contracts package is why it holds: wire formats are defined once and imported everywhere.

**What we built**

> A monorepo with four deployables and three shared packages. `apps/api` is FastAPI on async SQLAlchemy 2 over PostgreSQL with PostGIS for service areas, and Redis for rate limits and cache. `apps/web` is a Next.js 16 admin console — App Router, React 19, Tailwind 4. `apps/mobile-customer` and `apps/mobile-provider` are separate Expo SDK 58 apps, not one app with a mode switch, sharing `mobile-core`: API client, secure session, i18n, theme and UI primitives. `packages/domain` holds the canonical taxonomy as JSON with pure TypeScript helpers; `packages/contracts` holds the wire types. `infra` has Compose, Dockerfiles, Caddy and systemd units. `scripts` runs a secret scan. `docs` holds the V1 audit, a reuse matrix and a migration log. The gates are `make test`, `lint`, `typecheck`, `build` and `secret-scan`.

**A decision we'd defend**

> Two apps instead of one shell. The obvious move is a single binary that hides the mechanic interface behind a role flag. We shipped two because a customer and a provider have different jobs, different failure modes and different update cadences — the provider needs job queues and tolerance for a bad connection, the customer needs booking and status. One app would have carried both payloads and both risks in every release. The split costs us a shared package and saves us a thousand conditional branches.

**What it doesn't do**

> It is not a payments business yet: invoices and settlement records exist, money movement does not. There is no fleet analytics dashboard. The Tamil copy is a solid first pass that a native speaker should review before launch. And it is our own product, not a client commission — worth saying plainly.

**Stack**

| Layer | What |
|---|---|
| API | FastAPI · async SQLAlchemy 2 |
| Database | PostgreSQL 16 · PostGIS 3.4 |
| Cache and limits | Redis 7 |
| Web | Next.js 16 App Router · React 19 · Tailwind 4 |
| Mobile | Expo SDK 58 · React Native, iOS and Android |
| Shared | `contracts` · `domain` · `mobile-core` |
| Infra | Docker Compose · Caddy · systemd |
| Gates | pytest · ruff · tsc · next build · secret-scan |

**Links** — `Repository` · `Customer APK [CONFIRM: link]` · `Provider APK [CONFIRM: link]`

---

## H4. Case study — SAGE (lead: Devanand)

**Spec sheet**

```
SAGE                                BUILT IN-HOUSE
─────────────────────────────────────────────────
SURFACE     web
STACK       Next.js 15 · React 19 · Tailwind 4 · TS 5
SCALE       15 plants · 14 sectors · 25 peer bands
GATES       50 contract tests · Vitest
STATUS      ● live            VIEW →
```

**The situation**

> A textile plant in Tiruppur wants to know whether it is a bad plant or a normal one, and what to fix first. Carbon accounting usually answers with a single number and no provenance — one figure, one factor, no way to check the arithmetic. SAGE answers with a grade against peers, a ranked action plan against a budget, and a citation behind every factor it used.

**The hard part**

> Making the arithmetic interrogable. Every emission factor is a named, cited constant — CEA's 0.7117 tCO₂/MWh for grid electricity, IPCC's 2.68 kgCO₂/L for diesel, plus the TERI and landfill terms — applied per source and traced to the plan line that consumed it. The optimizer is a greedy knapsack under a ₹10M cap that can be asked for the cheapest, biggest or fastest wins, and it refuses recommendations the plant cannot physically execute. Fifty contract tests hold the engine: same plant, same inputs, same grade, every run. A grade that changes between two page loads is not a grade.

**What we built**

> Next.js 15 App Router with React 19, Tailwind 4 and TypeScript 5. Fifteen demo plants across fourteen sectors — textiles, steel, cement, aluminium, copper, glass, paper, ceramics, e-waste, battery — each with a full inventory. Five screens: dashboard, scorecard, optimizer, simulator, plan. The simulator exposes four levers (renewable procurement, waste, logistics, materials) behind a 600ms debounce, so the number settles before you read it. Plants can be registered through `POST /api/plants` and merged into a local registry, deduped by name and validated. Plans export to PDF. Vitest runs the contract suite, and the repository is MIT.

**A decision we'd defend**

> No model in the loop. Wrapping an LLM around the numbers and calling it an advisor would have been a weekend's work and a worse product. We kept the engine deterministic and put the intelligence into ranking and constraint-checking instead, because a plant manager signing a capital plan needs to reproduce the arithmetic, not trust a paragraph. A grade has to survive an auditor who asks where the number came from.

**What it doesn't do**

> The demo inventory is real-shaped, not audited client data, and the peer set is 25 sector bands rather than a live benchmark service. Scope 1 and 2 are modelled; scope 3 supply-chain emissions are not. It grades and plans — it does not verify what a plant reports.

**Stack** — `Next.js 15 (Turbopack)` · `React 19` · `Tailwind 4` · `TypeScript 5` · `Vitest` · `jsPDF`

**Links** — `Repository` · `Live demo [CONFIRM: deploy first]`

---

## H5. Case study — SecureMailScope (lead: Dharaneesh)

**Spec sheet**

```
SECUREMAILSCOPE                    CO-AUTHORED
─────────────────────────────────────────────────
SURFACE     cli · report
STACK       Python · PCAP · SMTP · IMAP · POP3 · TLS
SCALE       authorised captures only
STATUS      ● in-house        VIEW →
```

**The situation**

> Most organisations believe their mail is encrypted because a padlock appears in a client. Transport security is decided somewhere else: which protocols a server still offers, which ciphers it accepts, whether a STARTTLS upgrade can be stripped in the middle. SecureMailScope reads authorised captures and reports what the transport actually did, which is a different question from what the client claims.

**The hard part**

> Reconstructing the negotiation, not just the traffic. A session that starts in clear text and never upgrades is the finding that matters, and it is invisible if you only look at whether a certificate was presented. The analyser parses SMTP, IMAP and POP3 sessions out of a capture, extracts the handshake and cipher details per session, and reports each finding against the evidence that produced it. The discipline is in the reporting as much as the parsing: state what was observed, and refuse to state what was not. `[CONFIRM: name the report's actual sections]`

**What we built**

> A Python analyser that takes authorised PCAPs, reconstructs per-protocol sessions, and produces a findings report organised by evidence rather than by severity colour. Each finding names the capture, the session and the negotiation step it came from, so a reader can check it without re-running the tool. `[CONFIRM: what the output actually is — terminal report, HTML, PDF?]`

**A decision we'd defend**

> Evidence first, not a red-amber-green score. A score is easy to argue with and easy to ignore; a captured handshake that never upgraded is neither. We would rather hand over three defensible findings than a dashboard nobody trusts.

**What it doesn't do**

> It analyses captures you already have. It is not a live scanner, it does not test credentials, and it does not attempt exploitation. Co-authored with Devanand.

**Links** — `Repository` · `Sample report [CONFIRM: sanitised example]`

---

## H6. Services

> ## Services and pricing

> Two tracks and a care plan. Every figure below is a floor, not an estimate, and every quote is fixed in writing before work starts. If your budget sits under the floor, we will say so on the first call instead of quoting something we cannot deliver.

### Launch site — from ₹45,000 · 3–4 weeks

For a company that needs to exist properly online this month.

5–8 pages · custom design, no template · responsive to 375px · technical SEO (metadata, sitemap, schema) · analytics · contact form with spam protection · deploy and handover · 30-day fix window.

### Storefront — from ₹1,25,000 · 5–7 weeks

For a brand already selling, that needs a store it owns.

Catalogue to ~100 SKUs · UPI and cards via Razorpay · orders and fulfilment states · GST invoices · shipping integration · admin panel · analytics · 30-day fix window.

### Product build — from ₹3,50,000 · 8–12 weeks

For a team that needs software, not a brochure.

Web app and native app (iOS + Android) on one backend · auth and roles · API and database design · staging environment · deploy · 30-day fix window.

### Care plan — ₹6,000/month

For anyone who does not want to think about servers again.

Hosting · nightly backups with tested restore · dependency and security updates · four hours of changes a month · one-business-day response · cancel any month.

**Always included:** a fixed written quote · a weekly demo · mobile down to 375px · a staging URL you can share · deployment and handover · the 30-day fix window.
**Never included:** content writing · domain, hosting and third-party fees · GST · new features after launch.

**Terms, in plain language:** 40% to start, 30% at design sign-off, 30% before launch. A revision round is one consolidated written pass, not an open channel. Changes outside scope are ₹1,500/hour, quoted and approved before anyone starts. You own the code and the repository on final payment — until then, a licence to use it.

### Questions we actually get asked

**How much does a website cost?**
₹45,000 is the floor for a custom five-page site. It moves up with page count, custom animation, a CMS, third-party integrations, or copywriting. It does not move down, because the floor is a real build, not a template.

**How long does it take?**
3–4 weeks for a launch site, 5–7 for a storefront, 8–12 for a product build. The clock starts when the advance clears and we have your content — not when the contract is signed.

**Do I own the code?**
Yes. Full source and IP transfer on final payment, including the repository and any infrastructure configuration. Before that you hold a licence to review and use it in staging.

**What happens after launch?**
Thirty days of fixes are included. After that, either the care plan or change orders at ₹1,500/hour. Nothing auto-renews.

**Can you work with our existing site or codebase?**
Yes, after a paid audit — ₹15,000, and it is credited against the build if you go ahead. We do not quote on someone else's code we have not read.

**Shouldn't we just use a template or no-code?**
Sometimes you should. If you need a five-page brochure and nothing custom, a template is cheaper and faster, and we will tell you that on the call. If you need an account system, an app, or a design nobody else has, a template is the expensive choice.

---

## H7. Studio

> ## Two people. That's the studio.

> Lumina Webworks is Dharaneesh and Devanand. We started it because the work we kept seeing was split badly: a designer who could not ship, a developer who would not design, and a client paying both of them to argue. We would rather be the two people who own the whole thing.

**Dharaneesh** — Design systems, frontend, infrastructure, security.
> Builds the interface and the box it runs on. Wrote an email transport analyser that reads packet captures, audited 340 interaction handlers across 35 routes before changing a single one, and keeps the design tokens in a file anyone can read. Runs the servers, the backups and the gates.

**Devanand** — Product architecture, APIs, mobile, data engines.
> Designs the system behind the screens. Built a four-app vehicle platform on one FastAPI backend with two native Expo apps, and a carbon grading engine where every emission factor is cited and fifty tests hold the arithmetic. Thinks in contracts and migrations before pixels.

**How we work**

- **One-week design sign-off.** We design the first screen set in week one and you approve or redirect it there. No designing in the dark for a month.
- **A demo every Friday.** Working software, on staging, not a status email.
- **One channel.** WhatsApp for speed, email for anything that changes the scope. Decisions live in writing, so nobody remembers the meeting differently.
- **Change orders, not goodwill.** If it is outside the written scope, it gets quoted. That protects your budget as much as ours.

**What we won't do**

- Reskin a template and call it custom.
- Pitch for free. We will do one free teardown and tell you what we think; after that it is paid work.
- Add "just one more page" at the end of a build without a change order.
- Take on work we cannot maintain after launch.

**The honest part**

> We are early. That means you get our full attention, our best work, and a price that reflects where we are — not a junior's work at an agency's rate. It also means we are two people: we run at most two projects at once, and we will tell you when the calendar is full rather than overbook and deliver late.

---

## H8. Start a project

> ## Start a project

> Tell us what you are building. One of us reads every message and replies within one business day.

**What happens next**

`Day 0` You send the form.
`Day 1` A 20-minute call. No deck, no pitch.
`Day 5` A written scope with a fixed price. 40% to start.
`Week 1` Kickoff, and the first screen set by Friday.

**What we need from you**

One decision-maker. A logo and content, or a budget for copywriting. Access to whatever exists today. The date you actually need it live.

### Form

| Field | Type | Options / rule |
|---|---|---|
| Your name | text | required |
| Email | email | required, validated |
| Company | text | optional |
| What do you need? | select | Launch site · Storefront · Product build · Not sure yet |
| Budget | select | Under ₹45,000 · ₹45,000–1,25,000 · ₹1,25,000–3,50,000 · ₹3,50,000+ · Not sure |
| Timeline | select | Under a month · 1–3 months · 3 months+ · Exploring |
| Anything else | textarea | optional, 500 characters |

*Submit:* `Send it` · *Under the button:* `We reply within one business day. No newsletter, no CRM sequence.`

> Prefer email? `hello@luminawebworks.com` · WhatsApp `[CONFIRM: number]`

### Thank-you page

> ## Got it.
> One of us will reply within one business day. If you would rather not wait, the WhatsApp number in the footer reaches a phone, not a bot.

### Form errors

- Name: "We need a name to reply to."
- Email: "That address doesn't look right — check the domain."
- Budget or timeline missing: "Pick the closest option; guessing is fine."
- Server failure: "Sending failed on our side, not yours. Email hello@luminawebworks.com and we'll pick it up from there."

### 404

> ## This page doesn't exist.
> The work does. → `See the work`

---

## H9. The eleven things only you can confirm

1. `[CONFIRM: number]` — the WhatsApp/business number, in the footer and on `/start`.
2. `[CONFIRM: city]` — optional in the hero; required if you want local search traffic.
3. `[CONFIRM: APK links]` — customer and provider builds, tested from a phone.
4. `[CONFIRM: deploy first]` — the SAGE live URL.
5. `[CONFIRM: sanitised example]` — a SecureMailScope sample report with no client data.
6. `[CONFIRM: report sections]` — what the SecureMailScope report actually contains.
7. `[CONFIRM: output format]` — terminal, HTML or PDF for SecureMailScope.
8. `[CONFIRM: GST status]` — registered or not; it changes the invoice and the price line.
9. `[CONFIRM: photos]` — founder photos, or ship with names and roles only.
10. `[CONFIRM: bios]` — edit the two bios above until you would defend every clause in an interview.
11. `[CONFIRM: founding clients]` — whether you will honour the three-client, 25%-off offer in §I.08.

Everything else in Part II is finished copy. Paste it, then edit only where a sentence is no longer true.

---

# Part III — Client documents

These are templates, not legal advice. They are deliberately plain enough that a first client will actually read them, which is worth more than clauses nobody reads. If a client's lawyer pushes back, take the edits.

---

## III.1 Statement of work — one page

```
STATEMENT OF WORK
Lumina Webworks · hello@luminawebworks.com · [CONFIRM: address, if any]

Client            ______________________________
Contact           ______________________________
GSTIN (if any)    ______________________________
Project           ______________________________
Date / SOW no.    ____________ / LWW-____

1. SCOPE
   The deliverable is [project name], consisting of:
   · [page count] pages / [screens]
   · [features, listed, no adjectives]
   · Deployment to [hosting] and handover of the repository
   Anything not listed here is not in scope.

2. WHAT THE CLIENT PROVIDES
   Logo and brand assets · written content for every page · access to any
   existing accounts · one named decision-maker · feedback within 3 business days.

3. TIMELINE
   Kickoff [date] → first screen set [date] → build complete [date] →
   launch [date]. The schedule assumes the client's content and feedback
   arrive on time; a delay in either moves the dates by the same number of days.

4. PRICE
   Total ₹__________ (excluding GST at 18% where applicable).
   40% on signature · 30% at design sign-off · 30% before launch.
   Domain, hosting and third-party subscriptions are billed at cost.

5. REVISIONS
   Two revision rounds are included, each defined as one consolidated written
   pass over the current build. Additional rounds are ₹1,500/hour.
   A change of direction after design sign-off is a change order, not a revision.

6. CHANGE ORDERS
   Any work outside section 1 is quoted at ₹1,500/hour, approved in writing
   before it starts, and may move the launch date.

7. OWNERSHIP
   On receipt of the final payment, all source code, designs and configuration
   transfer to the client, free of encumbrance. Until then Lumina Webworks
   retains ownership and grants a licence for review and staging use.
   Third-party components keep their own licences.

8. PORTFOLIO RIGHTS
   Lumina Webworks may display the work and name the client in its portfolio
   and case studies after launch. The client may ask for specific screens to be
   excluded; that request is honoured in writing.

9. CONFIDENTIALITY
   Both parties keep the other's non-public information confidential, for two
   years after this agreement ends. Credentials are shared through a password
   manager, never by email.

10. CANCELLATION
    Either party may cancel with 14 days' written notice. Work completed to that
    date is payable, plus 20% of the remaining contract value as a stop fee.

11. LATE PAYMENT
    Invoices are due in 7 days. Overdue amounts carry 1.5% interest per month.

12. WARRANTY
    Lumina Webworks fixes any defect in the delivered scope free of charge for
    30 days after launch. This does not cover new features, content changes,
    or failures caused by third-party services.

13. ACCEPTANCE
    The work is accepted on launch, or 7 days after delivery to staging if the
    client has not responded, whichever comes first.

Signed for the client            Signed for Lumina Webworks
______________________           ______________________
Name / date                      Name / date
```

**Why these clauses exist:** §5 stops "one more little change" from eating the margin. §7 is the answer to "what if you disappear". §8 is the only reason you will ever have a portfolio. §10 means a cancelled project still pays.

---

## III.2 Invoice template

| Field | Notes |
|---|---|
| Number | `LWW-2027-001`, sequential, never reused |
| Date | Issue date |
| Due date | Issue + 7 days |
| Billed to | Client legal name, address, GSTIN |
| Description | The SOW title + milestone ("Design sign-off — ClutchD Phase 2") |
| Amount | Excluding GST |
| GST | 18% if registered; if not, omit the line and the word GST entirely |
| Total | Amount + GST, in figures and words |
| Payment | UPI ID and bank details, both |
| Reference | "Please quote `LWW-2027-001` in the transfer note" |
| Notes | "Work on the next milestone begins when this invoice clears." |

Send as PDF. Keep every invoice in `~/lumina-webworks/invoices/`, one file per year, and a single spreadsheet with number, client, amount, GST, date paid. Your accountant will ask, and "I'll find it" is not an answer.

---

## III.3 Privacy policy — plain language

> ## Privacy
>
> **What we collect.** When you use the form on `/start`, we store the name, email, company, project type, budget, timeline and message you type, plus a hashed version of your IP address and your browser's user agent. We do not store the raw IP.
>
> **Why.** To reply to you and to keep spam out of the inbox. Nothing else.
>
> **How long.** Twelve months, then deleted.
>
> **Who sees it.** The two of us, and the mail provider that delivers the notification. We do not sell, rent or share it with anyone else, and we do not add you to a mailing list.
>
> **Cookies.** None. Analytics is cookieless and aggregated, which is why there is no consent banner on this site.
>
> **Your rights.** Ask us to show, correct or delete what we hold about you: `hello@luminawebworks.com`. We will respond within seven days.
>
> **Hosting.** This site runs on a server we manage, behind a CDN. Access logs are kept for 14 days for security.
>
> Last updated: [date]

---

## III.4 Terms of use — plain language

> ## Terms
>
> **The content.** Case studies describe work we did and the decisions we made. Stack details and test counts are accurate at the date shown on each case study. If something has changed since, we will correct it — tell us.
>
> **Pricing.** The figures on `/services` are floors, not quotes. A quote is only binding when it is written in a statement of work and signed by both sides.
>
> **Our work.** The site, its copy and its design belong to Lumina Webworks. Client work shown here remains the client's property; it appears with permission under the portfolio clause of their agreement.
>
> **Third-party links.** We link to GitHub and to live demos. We do not control those sites and are not responsible for them.
>
> **Liability.** This site is provided as it is. We are not liable for decisions taken on the basis of its content.
>
> **Governing law.** Indian law. Disputes are subject to the courts of `[CONFIRM: city]`.
>
> Last updated: [date]

---

## III.5 Founding-client paragraph — publish on `/services`

> **We are taking three founding clients.** You get 25% off the listed price. In return, we ask for a named case study and one reference call once it ships. After three, the listed price applies and does not come back down. `[CONFIRM: whether you will honour this]`

Put it below the price cards, not at the top. It is a reason to act, not the reason to trust you.

---

## III.6 Form mail — the two messages

**Internal notification** (to `hello@`, `Reply-To` set to the visitor):

```
Subject:  [New enquiry] {need} · {budget} · {company}
Reply-To: {email}

{name} — {company}
{email}

Need:     {need}
Budget:   {budget}
Timeline: {timeline}

{message}

Received {timestamp} · source {source}
Reply within one business day.
```

**Auto-reply** (to the visitor):

```
Subject: We have your message — Lumina Webworks

Hi {first name},

Thanks — this is a real inbox and one of us reads it, not a form robot.
You will hear back within one business day.

If it is urgent, the WhatsApp number in the footer reaches a phone.

Meanwhile, the work is here: https://luminawebworks.com/work

— {name}
Lumina Webworks
```

---

# Part IV — Definition of done

Launch is a gate, not a date. All nine must pass; if one fails, you fix it or you do not ship.

| # | Test | How you check it |
|---|---|---|
| 1 | **Every link works.** No dead "View live", no 404 on a repo. | `curl -sI` every href in `projects.ts` and the nav; zero non-200s |
| 2 | **Nothing is claimed that cannot be linked.** | Read every paragraph on `/work`; each factual sentence traces to a repo, a live URL, or a stated label |
| 3 | **The form works from a phone on mobile data.** | Submit from a real Android, receive the auto-reply, hit Reply and confirm it goes to the visitor |
| 4 | **Keyboard only.** | Tab from the top: skip link, nav, every CTA, every form field, submit. Focus always visible |
| 5 | **Performance on a mid-range device.** | Lighthouse mobile ≥95 perf and a11y; homepage JS <120KB; LCP <1.8s |
| 6 | **Reduced motion and no-JS.** | Toggle `prefers-reduced-motion`; content still appears. Disable JS: copy and links still work |
| 7 | **Metadata is real.** | OG preview renders on WhatsApp and LinkedIn; sitemap submitted; titles under 60 characters |
| 8 | **Mail authenticates.** | Send from `hello@` to a Gmail address; show original; SPF, DKIM and DMARC all pass |
| 9 | **You would defend it in a call.** | Screenshare the site to a friend and answer "why should I trust this?" without flinching |

**The one question that decides whether it ships:** if a founder installs your APK, reads one case study, and asks "who built this?", does the site give them the answer before they have to ask? If not, the case studies are still too thin.

**After it passes:** deploy, close the laptop, and send the ten emails in §I.16 the same day. A launched site nobody visits is a nice repository.

---

*End of plan. Part I is the reasoning, Part II is the words, Part III is the paperwork, Part IV is the gate. If a future change contradicts §00, the change is wrong.*
