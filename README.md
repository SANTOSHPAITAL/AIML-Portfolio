# Santosh Kumar Paital · AI/ML portfolio

**Curiosity in Code** is my portfolio of AI engineering, applied machine learning and research. It pairs six project walkthroughs with two publications, an interactive AI lab and a portfolio assistant that answers questions from local notes.

[Live portfolio](https://santoshpaital.github.io/AIML-Portfolio/) · [Explore the code](docs/PORTFOLIO_BLUEPRINT.md) · [Run locally](docs/01-setup.md) · [Update content](docs/02-content.md) · [Test and release](docs/03-release.md)

![Portfolio home with an illustrated welcome, Odia greeting and technology logos](docs/images/home.jpg)

## Run it locally

Use Git, Node.js 22 or newer and npm. From a new working directory, run the following commands in PowerShell.

```powershell
git clone https://github.com/SANTOSHPAITAL/AIML-Portfolio.git
Set-Location AIML-Portfolio
npm.cmd ci
npm.cmd run dev
```

Open [localhost:3000](http://localhost:3000/) or the URL printed by Next.js. If you already have a checkout, start inside the repository with `npm.cmd ci`. On macOS or Linux use `cd AIML-Portfolio` and `npm` in place of `Set-Location` and `npm.cmd`. The portfolio runs without API keys, a database or a model server.

## Take a tour

| Goal | Where to go | What to try |
| --- | --- | --- |
| Review my experience | `/recruiter/` | Scan selected work and download the résumé. |
| Meet the developer | `/introduction/` | Play the introduction and explore the timeline and certifications. |
| Compare projects | `/#projects` | Hover or focus a project, then choose **View project**. On phones, swipe or use the arrows. |
| Inspect an architecture | `/studio/#architecture` | Choose **Agent gateway** and select each stage of a request. |
| Read the research | `/research/` | Open the publisher records or download BibTeX citations. |
| Experiment with models | `/lab/` | Select a word, inspect its attention weights and try the six other experiments. |
| Read design notes | `/notebook/` | Explore five short articles on research, evaluation and agent permissions. |

Use **Ctrl K**, **Cmd K** or the compass to find sections, change the theme, choose introductory translations, turn on AI transparency or play optional ambience. Narration uses browser speech synthesis. Under **English narration**, choose **India**, **US** (default) or **UK** for the welcome, profile and SRD. Your browser remembers a voice for each accent. Available voices vary by device. Online voices may send spoken text to the browser’s speech service.

### Contact

[Send an inquiry](https://santoshpaital.github.io/AIML-Portfolio/#contact) about a role, collaboration, research or another question. Select **Send message** to submit your name, email, topic and message through [FormSubmit](https://formsubmit.co/). The live site shows confirmation when the service accepts the request. If delivery cannot be confirmed, your text remains available to retry, copy or open in Gmail.

### Ask SRD

**SRD** stands for **Source to Reach the Destination**. Select **Ask SRD** and try this sequence.

1. Ask “What is CordonPlane?”
2. Follow up with “How does it manage budgets?”
3. Open the linked project or choose **Listen**.
4. Select **New chat** to clear the conversation.

SRD combines topic matching, a small intent classifier and ranked retrieval over curated portfolio text. It keeps up to 12 exchanges in the current browser tab. It does not call a hosted language model.

## Selected work

![Project selector with the CordonPlane architecture preview and technology logos](docs/images/projects.jpg)

| Project | Engineering focus | Evidence |
| --- | --- | --- |
| CordonPlane | Policy checks, tenant isolation and spending controls for AI agents | [Gateway repository](https://github.com/cordonplane-dev/cordonplane) |
| ResearchForge | Multi-agent research, retrieval and report review | [Code](https://github.com/SANTOSHPAITAL/researchforge) · [Demo](https://researchforge-santosh.streamlit.app/) |
| Campus Surveillance | Video analysis, person recognition and location alerts | [Published survey](https://ceur-ws.org/Vol-3682/Paper12.pdf) · Local implementation is private |
| Pediatric Brain Stroke Detection | ELM, CNN and GAN methods for medical images | [IEEE publication record](https://doi.org/10.1109/ICKECS61492.2024.10617161) |
| Smart Expense Tracker API | Request validation, expense summaries and testing | [Code](https://github.com/SANTOSHPAITAL/smart-expense-tracker) |
| Chronic Disease Prediction | Academic comparison of symptom classifiers | [Code](https://github.com/SANTOSHPAITAL/Chronic-disease-prediction-from-symptoms) |

The medical projects describe research and academic evaluations. Their reported metrics do not establish clinical performance.

## How the portfolio works

[Architecture](#architecture) · [Visitor flow](#visitor-flow) · [Deployment pipeline](#deployment-pipeline)

### Architecture

Next.js turns the portfolio data and page components into static files at build time. GitHub Pages serves those files. The browser handles project selection, interactive experiments and SRD conversations.

```mermaid
flowchart TB
    subgraph Build["Build time"]
        Data["Project records, papers and profile"] --> Next["Next.js App Router"]
        Views["React pages and styles"] --> Next
        Next --> Export["Static export · out/"]
        Assets["Illustrations, logos and résumé"] --> Export
    end
    Export --> Pages["GitHub Pages"]
    Pages --> UI
    subgraph Client["Visitor's browser"]
        UI["Interactive portfolio"] --> Gallery["Gallery and case studies"]
        UI --> Demos["AI Lab and Studio"]
        UI --> SRD["Ask SRD"]
        SRD --> Knowledge["Local intent classifier and portfolio notes"]
        SRD --> History["Session history"]
        SRD --> Speech["Optional speech synthesis"]
    end
```

Follow the code from [project data](lib/projects.ts) through the [gallery](components/Gallery.tsx) to the [project page](app/projects/%5Bslug%5D/page.tsx). The [architecture guide](docs/PORTFOLIO_BLUEPRINT.md) covers every route and browser storage key.

### Visitor flow

A visitor can browse the work directly or ask SRD for a starting point. On a project page, SRD can use the current project as context for the first question.

```mermaid
flowchart TD
    Start["Open the portfolio"] --> Choice{"What interests you?"}
    Choice -->|Experience| Profile["Profile or recruiter view"]
    Profile --> CV["Read credentials or download résumé"]
    Choice -->|Projects| Select["Filter and preview projects"]
    Select --> Case["Read a case study"]
    Case --> Evidence["Open available code, demo or publication"]
    Choice -->|Questions| Ask["Ask SRD"]
    Case --> Ask
    Ask --> Match{"Can SRD identify the topic?"}
    Match -->|Yes| Answer["Show relevant facts and available links"]
    Match -->|Unclear| Clarify["Suggest a topic or offer contact details"]
    Clarify -->|Refine question| Ask
    Answer -->|Follow up| Ask
    Answer -->|Explore a project| Case
    Answer -->|Listen| Voice["Play the answer aloud"]
```

For example, ask **What is CordonPlane?** and then **How does it manage budgets?** The [chat logic](lib/chat.ts) carries the project topic into the second question. Broader questions can use [ranked portfolio notes](lib/answers.ts).

### Deployment pipeline

The [Pages workflow](.github/workflows/pages.yml) runs on pushes to `main` or a manual dispatch. The build job produces a static artifact. Only the deployment job has permission to publish it.

```mermaid
flowchart LR
    Trigger["Push to main or manual run"] --> Build
    subgraph Build["Build job"]
        direction TB
        Checkout["Check out source"] --> Node["Set up Node.js 22"]
        Node --> Install["npm ci"]
        Install --> Compile["npm run build"]
        Compile --> Upload["Upload out/ as a Pages artifact"]
    end
    Build --> Deploy["Deploy to GitHub Pages"]
    Deploy --> Live["Live portfolio"]
```

The workflow sets `NEXT_PUBLIC_BASE_PATH` to `/AIML-Portfolio`. The [URL helper](lib/sitePath.ts) keeps navigation and assets under that path. A failed build stops deployment. Browser and narration checks run locally before release.

[View deployment runs](https://github.com/SANTOSHPAITAL/AIML-Portfolio/actions/workflows/pages.yml) · [Open the live site](https://santoshpaital.github.io/AIML-Portfolio/)


## Build and test

Stop the development server with **Ctrl C**. The preview command uses Python 3. Browser tests use an installed Microsoft Edge.

```powershell
npm.cmd run build
npm.cmd run preview
```

Open [the static preview](http://127.0.0.1:3100/). Keep it running and use a second terminal in the repository.

```powershell
npm.cmd test
```

The local export runs at the domain root. A push to main triggers [GitHub Pages deployment](.github/workflows/pages.yml) with the project URL prefix.

## Maintainer guides

| Guide | Use it to |
| --- | --- |
| [1. Setup and daily development](docs/01-setup.md) | Install dependencies, choose a server and resolve startup problems. |
| [2. Content and features](docs/02-content.md) | Edit the profile, add a project, update SRD, maintain citations and replace assets. |
| [3. Checks and release](docs/03-release.md) | Test desktop, mobile and voice interactions, review public files, push changes and deploy a static build. |
| [Architecture and data flow](docs/PORTFOLIO_BLUEPRINT.md) | Trace routes, browser state, assistant logic and rendering through the code. |

The site uses Next.js App Router, React, TypeScript, CSS, SVG and Canvas. Fonts are bundled through Fontsource. Technology icons are distributed with the [Devicon license](public/tools/LICENSE.txt).

[GitHub](https://github.com/SANTOSHPAITAL) · [LinkedIn](https://www.linkedin.com/in/santosh-kumar-paital-21dataanalyst/) · [Google Scholar](https://scholar.google.com/citations?user=naya_9cAAAAJ&hl=en)
