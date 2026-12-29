# PORTFOLIO_BLUEPRINT.md

**Owner:** Santosh Kumar Paital
**Focus:** AI/ML and software engineering, research and applied AI
**Concept:** Packet Dive. A visitor follows one request from the live internet, into a terminal, through an attention portal, and out into real engineering work.

**Placeholder rule:** Replace every `[INSERT: ...]` before launch. Every `[VERIFY: ...]` is a known detail that you must confirm before publishing. All time estimates assume one developer working part-time and are planning guesses, not commitments.

---

## 1. Strategic Positioning & Core Narrative

### Hero statement

> **I take AI from research question to running software.**

**Subheadline**

> AI/ML and software engineer working in research and applied AI.
> Published work in computer vision and health, and a deployed multi-agent research platform.

`[VERIFY: subheadline matches your publications and that the ResearchForge demo is live]`

### Core metaphor: follow the request

| Depth | World | Question it answers |
|---|---|---|
| 0: Network | A request route across labeled nodes | Who is this? |
| 1: Terminal | The request lands in a shell | What can he run? |
| 2: Attention | Tokens link through attention lines | Does he understand the models? |
| 3: Artifacts | Projects as inspectable systems | What has he built? |
| 4: Evidence | Papers, demos, depth matrix | Can he prove it? |
| 5: Response | The request returns with contact details | How do I reach him? |

### Dual-mode UX

| | Immersive Zoom Mode | Fast Index Mode |
|---|---|---|
| Audience | Peers, engineers, curious hiring managers | Recruiters with 15 seconds |
| Behavior | Scroll drives the camera | Normal document, no pinning |
| Content | Same HTML | Same HTML |
| Entry | Default on capable desktop | `?view=index`, the toggle, or automatic fallback |

**Contract:** Index Mode is the base page. Zoom Mode is an enhancement layered on it. If JavaScript fails, the visitor still gets the full portfolio.

---

## 2. Chosen Concept & Backup

- **Flagship:** Option 1 — Z-axis fly-through and 3D-type portal (SVG mask / `clip-path`, semantic HTML, CSS 3D transforms, GSAP ScrollTrigger, Lenis).
- **Two-week backup:** Flat CSS version of Option 2 (interactive terminal frame scales past viewer).
- **Deferred / Lab-only:** Option 3 (scroll-controlled frame sequence) and Option 4 (3D Gaussian Splatting experiment).

---

## 3. Scroll-by-Scroll Zoom Choreography (`600vh` desktop track)

- **Stage 1: Network (0% to 12%)** — Route lines, 8–12 nodes, request dot travels to `santosh.dev` `[INSERT: your domain]`.
- **Stage 2: Terminal (12% to 28%)** — Frame scales 0.35 → 1; `$ whoami` and `$ ls ./work` resolve line by line.
- **Stage 3: Attention portal (28% to 44%)** — Sentence splits into tokens; curved SVG lines; circular `clip-path` expands 0% → 150%.
- **Stage 4: Artifacts (44% to 72%)** — Three project panels arrive from depth (44–53, 53–63, 63–72).
- **Stage 5: Evidence (72% to 86%)** — Two paper cards, `Open the AI Lab`, short depth matrix.
- **Stage 6: Response (86% to 100%)** — Route lines reverse, `200 OK`, contact panel, footer.

**Global rules:** Animate `transform`, `opacity`, and `clip-path` only. Readable text rests at `scale(1)`. No wheel hijacking or forced snapping.

---

## 4. Routes & Stack

### Routes

- `/` — Journey, or full index
- `/projects/[slug]` — Case study (ResearchForge, Campus Surveillance System, Chronic Disease Prediction)
- `/research` — Publications (CEUR-WS campus surveillance survey, IEEE 2024 pediatric brain stroke detection)
- `/lab` — Browser-based demos (agent trace replay, attention explorer, embedding neighbors)
- `/notes/[slug]` — Optional technical writing (hide until two notes exist)
- `/resume.pdf` — Resume

### Stack

| Layer | Choice |
|---|---|
| Framework | Next.js App Router, TypeScript, static export |
| Styling | Tailwind CSS with CSS variables |
| Motion | GSAP ScrollTrigger |
| Smooth scroll | Lenis, desktop only |
| Portal graphics | SVG and CSS |
| Optional 3D | React Three Fiber, lazy-loaded in Lab |
| Content | MDX with schema validation |
| Hosting | Vercel (or Cloudflare Pages / GitHub Pages) |
| Analytics | Vercel Analytics (or Plausible / Umami) |

---

## 5. Performance Budget

- Desktop: 60 FPS; Mobile: 45 FPS target, 30 floor
- Initial JS gzipped: 180 KB; Initial CSS: 40 KB; Fonts: 120 KB subsetted WOFF2
- Total above-the-fold transfer: 500 KB
- Mobile LCP < 2.5 s; CLS < 0.05; INP < 200 ms
- Lazy Lab chunk: 300 KB plus clearly labeled models

---

## 6. Design Tokens

- `bg`: `#070B14`, `surface`: `#0F1626`, `surface-raised`: `#172136`, `border`: `#94ADD62E`
- `text`: `#EEF3FB`, `text-muted`: `#A9B6CC`
- `accent`: `#5CC8FF`, `attention`: `#FFB454`, `success`: `#4ADE9A`, `warning`: `#F5C451`, `error`: `#FF7A7A`
- Fonts: Bricolage Grotesque (display/headings), IBM Plex Sans (card/body), IBM Plex Mono (terminal/code)
- Motion: `ease-arrive: cubic-bezier(0.16, 1, 0.3, 1)`, `ease-travel: cubic-bezier(0.65, 0, 0.35, 1)`, `scrub: 0.4`, `ui-fast: 140ms`, `ui-standard: 240ms`, `route: 450ms max`

---

## 7. Execution Roadmap

1. **Phase 1 — Shippable MVP (week 1):** Fill profile, three projects, two papers, resume; semantic pages, HUD, Index Mode; deploy.
2. **Phase 2 — Zoom engine prototype (week 2):** Terminal-to-attention transition prototype and device testing.
3. **Phase 3 — Integration and Lab (weeks 3–4):** Six scroll stages + agent trace replay + reduced-motion/mobile fallbacks.
4. **Phase 4 — Hardening and launch (week 5):** Profiling, Lighthouse (90+ perf, 95+ a11y/SEO), metadata, OpenGraph, sitemap, `Person` JSON-LD, link checks, 15-second user test.

## 8. Pre-Launch Checklist

- [ ] No `[INSERT: ...]` or `[VERIFY: ...]` remains on the site
- [ ] Every metric states its dataset and method
- [ ] No confidential employer information
- [ ] No secrets or API keys in the repo or browser bundle
- [ ] Resume matches the site
- [ ] All text is selectable and appears in page source
- [ ] Index, Resume, Projects, Research, and GitHub work from the first screen
- [ ] Keyboard-only and screen-reader passes completed
- [ ] Reduced-motion and no-JavaScript tests pass
- [ ] Back button and deep links work
- [ ] Tested on Chrome, Safari, Firefox, Android, and iOS
- [ ] Copy email, BibTeX, and demo links work
- [ ] Share preview looks correct on LinkedIn
