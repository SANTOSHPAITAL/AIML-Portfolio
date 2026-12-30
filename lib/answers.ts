import {
  roles,
  projects,
  profile,
  skills,
  certs,
  papers,
  email,
} from "./projects";
const resume = "/resume.pdf";
const records = [
  [
    "hello hi namaskar namaste hey",
    "Namaskar! I’m SRD, Santosh’s portfolio assistant. Ask me about projects, experience, publications or certifications.",
    "/introduction/",
  ],
  [
    "rag retrieval embeddings vector langchain faiss chromadb",
    "Santosh lists RAG, LangChain, FAISS and ChromaDB among his skills. In ResearchForge, web search supplies evidence for synthesis and a quality check. The résumé does not specify a vector database for that project.",
    resume,
  ],
  [
    "resume cv download pdf",
    "The résumé lists Santosh’s roles, skills, projects and qualifications. Open the source to download it.",
    resume,
  ],
  [
    "linkedin",
    "Connect with Santosh on LinkedIn.",
    "https://www.linkedin.com/in/santosh-kumar-paital-21dataanalyst/",
  ],
  [
    "github repositories code",
    "Browse Santosh’s public repositories on GitHub.",
    "https://github.com/SANTOSHPAITAL",
  ],
  [
    "profile who background introduction bio about yourself Bengaluru location based bangalore",
    profile,
    resume,
  ],
  [
    "experience internship employer work jobs worked Infosys career",
    roles[3].join(". ") +
      " Before Infosys, Santosh worked at Varcons Technologies in 2023.",
    resume,
  ],
  ["varcons internship intern", roles[1].join(". "), resume],
  [
    "education college university degree cgpa graduation vtu",
    roles[0].slice(1).join(". "),
    resume,
  ],
  [
    "contact email reach hire availability available seeking roles ai ml engineer suitable job fit interested",
    "Santosh is seeking AI/ML engineering, data science, generative AI, agentic AI and RAG roles. For availability or a conversation, email " +
      email +
      ".",
    resume,
  ],
  [
    "skills languages stack frameworks technologies tools coding python java sql",
    skills,
    resume,
  ],
  [
    "certifications credentials certificates certified microsoft oracle fabric dp badges",
    certs.map(([issuer, title]) => issuer + " · " + title).join(". "),
    resume,
  ],
  [
    "projects portfolio strongest best featured built github repositories",
    "Two featured projects are CordonPlane, a gateway for agent permissions and budgets, and ResearchForge, a research and reporting assistant. Explore the expense API, symptom classification project and two publications in the project gallery.",
    resume,
  ],
  [
    "papers publications published research surveys scholar",
    papers.map((p) => p.title + " (" + p.short + ")").join(". "),
    "/research/",
  ],
  ...papers.map((p) => [
    p.title + " " + p.short,
    p.title + ". " + p.summary,
    p.url,
  ]),
  ...projects.map((p) => [
    p.title + " " + p.tag + " " + p.tools.join(" "),
    p.title + ". " + p.detail,
    p.slug === "disease-prediction" ? resume : p.source,
  ]),
  [
    "demo live streamlit",
    "Try ResearchForge in the Streamlit dashboard. The dashboard displays agent activity and generated reports.",
    projects[1].demo!,
  ],
];
function words(s: string) {
  return (
    s
      .toLowerCase()
      .replace(/research forge/g, "researchforge")
      .replace(/cordon plane/g, "cordonplane")
      .match(/[a-z0-9]+/g)
      ?.filter(
        (w) =>
          ![
            "santosh",
            "paital",
            "his",
            "he",
            "what",
            "how",
            "can",
            "does",
            "did",
            "your",
            "is",
            "the",
            "tell",
            "me",
            "a",
            "an",
            "you",
            "of",
            "has",
            "in",
            "to",
            "with",
            "for",
            "and",
            "are",
            "on",
            "do",
            "from",
            "i",
            "my",
            "at",
            "which",
            "about",
            "ai",
            "ml",
          ].includes(w),
      )
      .map((w) => w.replace(/s$/, "")) || []
  );
}
export function answer(query: string) {
  const terms = [...new Set(words(query))];
  const docs = records.map(([tags, text, url]) => ({
    tags: words(tags),
    body: words(text),
    text,
    url,
  }));
  const ranked = docs
    .map((d) => ({
      ...d,
      score: terms.reduce(
        (sum, t) =>
          sum +
          (d.tags.includes(t)
            ? 4
            : d.body.includes(t) && t.length > 3
              ? 1
              : 0) *
            Math.log(
              1 +
                docs.length /
                  (1 + docs.filter((x) => x.tags.includes(t)).length),
            ),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0];
  return best.score >= 2.9
    ? { text: best.text, url: best.url }
    : {
        text: "I couldn’t find that in the portfolio. Try a project name, skills or certifications, or contact Santosh directly.",
        url: "/#contact",
      };
}
