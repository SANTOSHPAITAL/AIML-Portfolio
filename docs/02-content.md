# 2. Edit the portfolio

[Setup](01-setup.md) · [Architecture](PORTFOLIO_BLUEPRINT.md) · [Release checklist](03-release.md)

Start the development server with `npm.cmd run dev`. Follow the section for your change, then rebuild and test the export. Edit the source files below. A rebuild replaces edits made directly in `out/`.

## Update the introduction, profile and résumé

1. Edit the headline, quote and home sections in [app/page.tsx](../app/page.tsx). Change the rotating greetings and their order in [Welcome](../components/Welcome.tsx). Check that the opening Odia greeting, pause and skip controls still work.
2. In [lib/projects.ts](../lib/projects.ts), edit `profile` for the visible biography, `spokenProfile` for the profile narration and `intro` for the welcome narration. Read the spoken copy aloud. Short sentences give the browser natural places to pause.
3. Update `roles` in date, title, description order and `certs` in issuer, title, focus order. Confirm spelling against the credential. Put the three most relevant certifications first. Check [Introduction](../app/introduction/page.tsx) and [Recruiter](../app/recruiter/page.tsx) for selected entries and direct array references.
4. To use a photo, add one approved image named `public/portrait.jpg`. [Portrait](../components/Portrait.tsx) checks jpg, jpeg, png and webp in that order at build time. With no matching file it shows `public/avatar.webp`. Remove location metadata from a photo before publishing. Check the crop on a narrow screen.
5. Replace `public/resume.pdf` only with the intended public version. Open the download from the recruiter page and check every page and contact detail. Anything in `public/` can be downloaded directly.
6. Keep contact constants in `lib/projects.ts`, [social links](../components/Social.tsx), [assistant answers](../lib/answers.ts) and the [README](../README.md) consistent. Update title and description in [layout](../app/layout.tsx) when the positioning changes.

## Add a project

1. Append a record to `projects` in [lib/projects.ts](../lib/projects.ts). Existing papers, Studio and SRD use numeric references. Preserve the current array order unless you update those references together. Use a stable, lowercase slug. Changing a published slug breaks its existing links.
2. Use the following fictional example as a shape reference. Replace the content and URL with verified details before publishing.

```ts
{
  slug: "forecast-demo",
  title: "Forecast Demo",
  group: "Applied ML",
  tag: "Time series",
  role: "Model evaluation",
  highlight: "Weekly demand forecasting",
  tools: ["python"],
  summary: "Compare a weekly forecast with a seasonal baseline.",
  steps: ["Prepare history", "Train model", "Compare errors"],
  detail: "I split observations by date and evaluated on the most recent weeks.",
  stack: "Python for data preparation and evaluation.",
  limit: "The evaluation covers one store.",
  source: "https://example.org/forecast-demo",
},
```

3. Choose `Software`, `Publications` or `Applied ML`. Keep the summary short enough for one preview. Put implementation decisions and evidence under `detail`, the full technology list under `stack` and a real constraint under `limit`. Include `demo` only for a working public demo.
4. Place the slug in `order` in [Gallery](../components/Gallery.tsx). An omitted slug sorts ahead of the others. Gallery order is independent of the project page sequence and the recruiter page’s first three entries.
5. Add the slug to [ProjectArt](../components/ProjectArt.tsx) with five imported Lucide icons, one central and four surrounding it. For custom colors, follow the `.art.cordonplane` rule in [projects.css](../app/projects.css) and set `--deep` and `--tone`.
6. Choose a few recognizable tools for the preview. Match the IDs in [Tools](../components/Tools.tsx). For a new logo, add a licensed SVG in [public/tools](../public/tools/), register its readable name and retain the required attribution. Check the icon and label on both themes.
7. Review the [project page template](../app/projects/%5Bslug%5D/page.tsx). It generates routes from the array. Inspect conditional panels before adding fields such as `architecture`, `training` or `comparison`. Confirm the page at `/projects/forecast-demo/` using your actual slug.
8. Add SRD coverage below. Update the project list, counts and order in [browser checks](../tests/check.cjs) and the README. Test the filter, keyboard selection, phone swipe, project link and next project.

## Update research

1. Edit the matching project and `papers` entry in [lib/projects.ts](../lib/projects.ts). Confirm the title, author order, venue, pages, URL and finding against the published record. Keep ` and ` between authors for citation handling.
2. Review [Research](../app/research/page.tsx). The current labels and citation logic distinguish two entries by position. Extend those branches for another publication. Download the BibTeX and compare it with the publisher record.
3. Keep the campus survey separate from the locally deployed implementation. Describe the local recognition and location alerts without publishing private code, footage, identities or patent material.
4. For pediatric stroke research, link the public DOI only. Keep the supplied PDF outside the repository and export. Check comparison labels in [StudyResults](../components/StudyResults.tsx) against the paper. Preserve reported bounds and distinguish study results from clinical validation.

## Teach SRD about a change

1. Update the relevant facts, keywords and destination links in [answers](../lib/answers.ts).
2. Check topic aliases, intent examples, comparisons and follow-up handling in [chat](../lib/chat.ts). Add common spellings of the project name. Keep the expansion of SRD as **Source to Reach the Destination**.
3. Start **New chat**. Ask about the project by name, follow up with “What tools did it use?” and open the suggested link. Repeat with a second project to catch stale context. Check an unrelated question for a useful fallback.
4. Test **Listen** and **Stop**. Adjust voice selection and sentence pacing in [Narration](../components/Narration.tsx). The controls depend on installed browser voices.

## Maintain other sections

| Change | Source and verification |
| --- | --- |
| Navigation or languages | Keep [Header](../components/Header.tsx) links, [Experience](../components/Experience.tsx) commands and translated labels aligned by index. Check English, Hindi and Odia in a narrow window. |
| Architecture Studio | Edit [Studio](../app/studio/page.tsx). Open `/studio/?system=gateway#architecture` and `/studio/?system=video#architecture` directly and select each stage. |
| AI Lab | Edit the attention example in [Lab](../app/lab/page.tsx) and other demos in [Experiments](../components/Experiments.tsx). Check that changing inputs updates the explanation. |
| Notebook | Edit the entries in [Notebook](../app/notebook/page.tsx). Verify each title opens its corresponding text. |
| Branding | Check `public/mark.svg`, `wheel.svg` and `weave.svg` against the backgrounds in both themes. Keep the motifs subtle enough for text to remain readable. |

## Refresh the README images

Build and preview the export. Use a clean browser tab at 1360 pixels wide with reduced motion enabled. Capture the home section at 1360 × 840 and the project selector at 1360 × 600 with all actions visible. Save the JPEGs as [home.jpg](images/home.jpg) and [projects.jpg](images/projects.jpg). Review the rendered README before committing.

Continue to [checks and release](03-release.md).
