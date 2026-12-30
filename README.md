# Santosh Kumar Paital · AI/ML portfolio

Next.js static site with a procedural Canvas sculpture, separate introduction, project walkthroughs, research summaries and an interactive attention calculation.

## Local development

Run `npm ci` and `npm run dev` with Node.js 22 or newer.
Run `npm run build` to generate the static site in `out/`. Serve that directory at the root of the host.

For a local production preview with Python installed, run `npm run preview` and open http://127.0.0.1:3100/. With that server running, `npm test` uses installed Microsoft Edge to check desktop and phone layouts.

## Editing

- Profile, projects, selected credentials and publications live in `lib/projects.ts`. Résumé figures are self-reported. The public PDF is the supplied document, including contact details. Review it before a public deployment.
- `lib/chat.ts` handles SRD (Source to Reach the Destination), project context and follow-ups with a small Naive Bayes classifier. The last 12 turns stay in the current tab until New chat clears them. `lib/answers.ts` ranks general answers by term overlap and rarity. Update these summaries with their sources. The assistant uses no external language model. Narration uses the browser speech API. On Windows it prefers Microsoft Ravi. Select another installed Indian English voice using the compass menu or Ctrl K. Devices without a local Indian English voice use their browser’s language fallback.
- Press Ctrl K or use the compass for navigation, night mode, introductory translations, AI transparency and optional synthesized music. Longer technical articles remain in English.
- The illustrated character stays on the home page. Add `public/portrait.jpg` (or .jpeg, .png, .webp) and rebuild to replace the introduction illustration.
- Project stacks and profile skills come from the résumé and linked repositories. Devicon assets and their license are in `public/tools/`. The original content templates are reference material only.
- Before publishing, review the first-person notebook drafts, confirm your preferred contact details and add personal credential verification URLs if available.
