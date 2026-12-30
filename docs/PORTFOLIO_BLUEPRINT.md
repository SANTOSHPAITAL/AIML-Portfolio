# Portfolio architecture

[README](../README.md) · [Setup](01-setup.md) · [Edit content](02-content.md) · [Test and release](03-release.md)

The portfolio is a statically exported Next.js App Router application. TypeScript holds the project and profile data. React components handle interactions in the visitor’s browser. The site can run on a static file server.

```mermaid
flowchart TD
  Data["lib/projects.ts"] --> Pages["App Router pages"]
  Layout["Layout, fonts and CSS"] --> Pages
  Pages --> Build["Next.js static export"]
  Assets["public assets"] --> Build
  Build --> Files["out directory"]
  Files --> Browser["Browser"]
  Browser --> UI["Gallery, Studio and Lab"]
  Browser --> Experience["Experience and SRD"]
  Experience --> Chat["Intent matching and local answers"]
  Experience --> Storage["Browser storage"]
  Experience --> Voice["Speech synthesis"]
```

## Rendering sequence

1. [Layout](../app/layout.tsx) loads metadata, local Fontsource fonts, shared styles, navigation and the client experience. Manrope and Space Grotesk are paired with script-specific Noto fonts.
2. [Project data](../lib/projects.ts) supplies project records, papers, credentials, experience and narration copy. The [project template](../app/projects/%5Bslug%5D/page.tsx) enumerates slugs with `generateStaticParams`.
3. [Next configuration](../next.config.mjs) selects static export and trailing slashes. A build emits HTML, styles, JavaScript and public assets to `out/`. Each project gets a directory with an `index.html`.
4. After the browser loads a page, React activates interactive controls. Changing source data requires another build. There is no runtime content database.

## Route map

| URL | Entry point | Responsibility |
| --- | --- | --- |
| `/` | [Home](../app/page.tsx) | Welcome, `#projects`, `#explore` and `#contact` |
| `/introduction/` | [Profile](../app/introduction/page.tsx) | Biography, narration, journey and credentials |
| `/recruiter/` | [Recruiter](../app/recruiter/page.tsx) | Selected work, qualifications and résumé |
| `/projects/<slug>/` | [Project detail](../app/projects/%5Bslug%5D/page.tsx) | Methods, limitations, supporting evidence and next project |
| `/research/` | [Research](../app/research/page.tsx) | Publication records and citations |
| `/studio/` | [Studio](../app/studio/page.tsx) | Interactive system diagrams with URL-selectable examples |
| `/lab/` | [Lab](../app/lab/page.tsx) | Attention visualization and browser experiments |
| `/notebook/` | [Notebook](../app/notebook/page.tsx) | Short technical articles |

## Visual system and motion

- [Base styles](../app/style.css) define the ivory and terracotta palette, typography, layout and theme rules. The wheel and weave SVGs add low-opacity references to Odisha.
- [Additional styles](../app/extras.css) and [project styles](../app/projects.css) cover specialized views. [Welcome](../components/Welcome.tsx) handles greetings and tilt. [ZoomController](../zoom/ZoomController.tsx) draws procedural scenes.
- [Gallery](../components/Gallery.tsx) filters an ordered list and selects one preview at a time. [ProjectArt](../components/ProjectArt.tsx) selects icons by slug. [Tools](../components/Tools.tsx) resolves tool IDs to local SVGs and labels.

## How Ask SRD answers a question

1. [Experience](../components/Experience.tsx) accepts up to 300 characters and provides the previous topic or initial project context.
2. [Chat](../lib/chat.ts) recognizes names and aliases, checks patterns and uses a small multinomial Naive Bayes classifier to distinguish intents. Project context lets a visitor ask “What tools did it use?” without repeating a title.
3. [Answers](../lib/answers.ts) ranks local portfolio entries using keyword and text matches. Specific tags carry more weight than ordinary body words. Low-confidence queries can fall back to contact guidance.
4. The interface displays a response and relevant links. [Narration](../components/Narration.tsx) uses browser speech synthesis for optional playback. The assistant has no hosted model, live web search or access to private project systems.

| State | Lifetime |
| --- | --- |
| Chat history | `sessionStorage` key `srd:turns:v1` holds up to 12 exchanges in the tab. **New chat** clears history. |
| Language, theme and transparency | `localStorage` retains preferences for this origin. Introductory translations cover selected interface text. |
| Voice preference | `localStorage` stores the accent in `portfolio.englishAccent` and remembers voices in `portfolio.indianEnglish`, `portfolio.voice.en-US` and `portfolio.voice.en-GB`. Available voices depend on the browser and operating system. |

## AI Lab and Studio

The Lab uses small, inspectable examples. The attention view computes scores from example vectors and normalizes them with softmax. [Experiments](../components/Experiments.tsx) illustrates tokenization, neural activations, similarity, image brightness, retrieval and agent steps. Studio diagrams explain design decisions. Neither feature connects to the private campus system.

## Historical material

The [original Packet Dive design brief](https://github.com/SANTOSHPAITAL/AIML-Portfolio/blob/64a3a59ecf7a94966a6418745b576d3c085fcfac/docs/PORTFOLIO_BLUEPRINT.md) records earlier concepts. Templates under `content/`, files ending in `.todo` and placeholder specs are outside the active publishing and testing paths. Follow the [editing guide](02-content.md) for current source files.
