# AIML-Portfolio

Portfolio project for **Santosh Kumar Paital** — AI/ML and Software Engineer (Research and Applied AI).

Active architecture: **Packet Dive** (Next.js App Router, TypeScript, static export, Tailwind CSS, GSAP ScrollTrigger, Lenis, SVG/CSS portal graphics).

> Status: **Project and file setup only.** Implementation has not started yet.

## Repository Structure

```text
AIML-Portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── projects/[slug]/page.tsx
│   ├── research/page.tsx
│   ├── lab/page.tsx
│   ├── notes/[slug]/page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   └── opengraph-image.tsx
├── components/
│   ├── hud/
│   ├── sections/
│   ├── cards/
│   └── ui/
├── zoom/
│   ├── ZoomController.tsx
│   ├── timeline.ts
│   ├── scenes/
│   │   ├── NetworkScene.tsx
│   │   ├── TerminalScene.tsx
│   │   ├── AttentionPortal.tsx
│   │   └── ResponseScene.tsx
│   └── assets/
├── lab/
│   ├── agent-trace/
│   ├── attention/
│   └── embeddings/
├── content/
│   ├── profile.yaml
│   ├── experience.yaml
│   ├── projects/
│   ├── research/
│   └── notes/
├── lib/
│   ├── content.ts
│   ├── capability.ts
│   ├── motion-preference.ts
│   ├── visibility.ts
│   └── analytics.ts
├── public/
│   ├── fonts/
│   ├── posters/
│   └── sequences/
├── styles/
│   └── tokens.css
├── tests/
│   ├── accessibility.spec.ts
│   ├── navigation.spec.ts
│   └── performance.spec.ts
├── docs/
│   └── PORTFOLIO_BLUEPRINT.md
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Notes

- Add your resume PDF at `public/resume.pdf` before launch.
- Replace every `[INSERT: ...]` and confirm every `[VERIFY: ...]` marker in `content/` and `docs/PORTFOLIO_BLUEPRINT.md` before publishing.
- Active blueprint: [docs/PORTFOLIO_BLUEPRINT.md](./docs/PORTFOLIO_BLUEPRINT.md)
- GitHub remote: `https://github.com/SANTOSHPAITAL/AIML-Portfolio.git`

## Roadmap

1. **Phase 1 — Shippable MVP:** Fill content, build semantic pages, HUD, and Index Mode, deploy.
2. **Phase 2 — Zoom engine prototype:** Terminal-to-attention transition prototype and device testing.
3. **Phase 3 — Integration and Lab:** Six scroll stages + agent trace replay and reduced-motion fallbacks.
4. **Phase 4 — Hardening and launch:** Profiling, Lighthouse, SEO, metadata, accessibility, and link checks.
