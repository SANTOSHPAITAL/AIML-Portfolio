import { answer } from "./answers";
import { projects, papers } from "./projects";

export const meaning = "Source to Reach the Destination";
export type Reply = {
  text: string;
  url?: string;
  label?: string;
  topic?: string;
  suggestions?: string[];
};
export const defaults = [
  "What does SRD mean?",
  "Campus Surveillance",
  "Pediatric stroke",
  "Featured projects",
  "Research papers",
  "Infosys experience",
  "Certifications",
];
const aliases: Record<string, RegExp> = {
  "pediatric-stroke":
    /stroke|pa?ediatric|\belm\b|\bgans?\b|alexnet|extreme learning machine/,
  "campus-surveillance":
    /campus|surveill?ance|violence|computer vision|open ?cv|c3d|bi[- ]?lstm/,
  researchforge: /research ?forge/,
  cordonplane: /cordon ?plane/,
  "disease-prediction": /chronic|disease prediction/,
  "smart-expense-tracker": /expense|expense tracker/,
};
const stacks: Record<string, string> = {
  "campus-surveillance":
    "Python, TensorFlow and OpenCV for computer vision. The research design combines CNNs, a bidirectional LSTM and C3D.",
  researchforge:
    "Python, LangGraph, DuckDuckGo search, Groq or Mistral, Streamlit and Plotly.",
  cordonplane: projects[0].stack!,
  "smart-expense-tracker": "Python, FastAPI, Pydantic v2, pytest and HTTPX.",
  "disease-prediction":
    "Python and scikit-learn for comparing classification models.",
};
// Small multinomial Naive Bayes model for project follow-up intents.
const examples = {
  stack:
    "technologies technology tools tools stack frameworks framework libraries library languages used built using tech stack language toolkit software packages programming use",
  limit:
    "risks challenges limitations limits drawbacks concerns privacy safety errors weaknesses issues tradeoffs false positives constraints risks limitations",
  details:
    "explain work works how architecture pipeline details more workflow describe stages designed approach model models process steps role contribution",
  source:
    "source link github code repository repo paper published publication article read demo live download url report citation",
  training:
    "training train trained learning transfer imagenet augmentation data augmented training",
  alerts:
    "alert alerts notification notify notifications detection personnel behavioral behavioural profiling alerts response",
  results:
    "accuracy precision performance score recall metrics f1 evaluation results numbers achieved measured",
};
const tokenize = (s: string) => s.toLowerCase().match(/[a-z0-9]+/g) || [];
const samples = Object.entries(examples).map(([intent, s]) => ({
  intent,
  words: tokenize(s),
}));
const vocab = new Set(samples.flatMap((s) => s.words));
function classify(q: string) {
  const tokens = tokenize(q).filter((t) => vocab.has(t));
  if (!tokens.length) return "";
  return samples
    .map(({ intent, words }) => ({
      intent,
      score: tokens.reduce(
        (a, t) =>
          a +
          Math.log(
            (1 + words.filter((w) => w === t).length) /
              (words.length + vocab.size),
          ),
        0,
      ),
    }))
    .sort((a, b) => b.score - a.score)[0].intent;
}
export function chat(question: string, previous?: string): Reply {
  const q = question
    .toLowerCase()
    .replace(/\bs[.\s-]*r[.\s-]*d\b/g, "srd")
    .trim();
  const mentioned = projects.filter((p) => aliases[p.slug].test(q));
  const defines =
    /full\s*form|stand[s]? for|meaning|expand|acronym|abbreviation|what (does|is) srd|who is srd|srd mean|your name|who are you|what are you/.test(
      q,
    );
  if (
    /^srd[?!. ]*$/.test(q) ||
    /\b(what|why)\b.*\bsrd\b.*(called|name|short for|stands|represent|expand|shortened|abbreviat)|^expand srd|^srd (ka|fullform)|what do you stand for/.test(
      q,
    ) ||
    (defines && /srd|your name|who are you|what are you|full\s*form/.test(q)) ||
    /^(hi |hey |hello )?srd[!?. ]*$/.test(q) ||
    /what can you do/.test(q)
  ) {
    return {
      text:
        "SRD stands for " +
        meaning +
        ". I’m Santosh’s portfolio assistant. I can compare projects, explain a technology or point you to a paper. What would you like to explore?",
      topic: previous,
      suggestions: [
        "Campus Surveillance",
        "Compare ResearchForge and CordonPlane",
        "Research papers",
      ],
    };
  }
  if (
    /^(thanks|thank you|great|cool|awesome)\b/.test(q) &&
    q.split(" ").length < 5
  )
    return {
      text: "You’re welcome! Want to explore another project or see Santosh’s résumé?",
      topic: previous,
      suggestions: ["Featured projects", "Download résumé", "Contact Santosh"],
    };
  if (
    mentioned.length > 1 ||
    (/compare|versus|\bvs\b/.test(q) &&
      mentioned.length &&
      previous &&
      previous !== mentioned[0].slug)
  ) {
    const pair =
      mentioned.length > 1
        ? mentioned
        : [projects.find((p) => p.slug === previous)!, mentioned[0]];
    if (pair[0])
      return {
        text: pair.map((p) => p.title + " — " + p.summary).join("\n\n"),
        url: "/#projects",
        label: "Explore both",
        suggestions: pair.map((p) => p.title),
      };
  }
  const intent = classify(q);
  const active = projects.find((p) => p.slug === previous);
  const switchTopic =
    /certificat|infosys|varcons|internship|education|college|resume|résumé|contact|linkedin|availability|other projects|featured projects|skills|research papers|stroke|publications|santosh.s experience/.test(
      q,
    );
  const p =
    mentioned[0] ||
    (!switchTopic &&
    (intent ||
      /that|this|it\b|deploy|patent|public|private|location|suspect|recognition|redis|tenant|postgres|cel policy|opentelemetry|prometheus|terraform|aws|docker|monitoring|github actions|dataset|timing|benchmark|limitation|accuracy|precision|recall|sample size|validation|test split|random forest|cnn|mri|\bct\b|classifier|alexnet|speed|augmentation|paper|doi|ieee record|pdf/.test(
        q,
      ))
      ? active
      : undefined);
  if (p) {
    if (p.architecture) {
      const section = [
        /identity|mask|redact|presidio|oidc|admin|role.based|authentication|jwt/,
        /redis|budget|tenant|postgres|isolation|rate limit/,
        /monitor|tracing|observability|opentelemetry|prometheus|pytest|testing/,
        /terraform|aws|deployment|deployed|production|github actions|ci.cd|render/,
      ].findIndex((r) => r.test(q));
      if (section >= 0)
        return {
          topic: p.slug,
          text: p.architecture[section][1],
          url: "/projects/cordonplane/",
          label: "Open CordonPlane",
          suggestions: [
            "Tech stack",
            "Tenant isolation",
            "Monitoring",
            "Deployment",
          ],
        };
    }
    if (p.slug === "pediatric-stroke") {
      const paper = papers.find((x) => x.slug === p.slug)!;
      const base = {
        topic: p.slug,
        url: "/projects/pediatric-stroke/",
        label: "View study",
        suggestions: [
          "How does ELM work?",
          "What were the results?",
          "Study limitations",
          "IEEE record",
        ],
      };
      if (
        /dataset|sample size|test split|validation|clinical|limitations/.test(q)
      )
        return { ...base, text: p.limit };
      if (
        /link|read|doi|author|published|citation|source|where|ieee record|pdf/.test(
          q,
        )
      )
        return {
          ...base,
          url: p.source,
          label: "IEEE record",
          text:
            paper.title +
            " · " +
            paper.short +
            ". Santosh Kumar Paital is the second author.",
        };
      if (
        /result|compar|precision|accuracy|recall|benchmark|timing|speed|score|performance|alexnet|random forest/.test(
          q,
        )
      )
        return {
          ...base,
          text:
            p.comparison +
            " The paper does not give numerical precision, recall or detection time for the hybrid model.",
        };
      if (intent === "limit") return { ...base, text: p.limit };
      if (/gan|augmentation|synthetic|classifier/.test(q) && !/elm|cnn/.test(q))
        return { ...base, text: p.augmentation! };
      return { ...base, text: p.detail + " " + p.augmentation };
    }
    const campus = p.slug === "campus-surveillance";
    const suggestions = campus
      ? [
          "What tools did he use?",
          "How was it trained?",
          "Privacy risks",
          "Is there a public demo?",
          "Read the paper",
        ]
      : ["Tech stack", "How does it work?", "Limitations", "Source link"];
    const url = "/projects/" + p.slug + "/";
    const base = { topic: p.slug, url, label: "Open project", suggestions };
    if (
      campus &&
      /deploy|production|live system|demo|patent|github|repository|source code|open source|public access|is it public|private/.test(
        q,
      )
    )
      return {
        ...base,
        text: p.availability!,
        url: p.source,
        label: "Read public survey",
      };
    if (
      campus &&
      /location|suspect|recognition|test scenario|identif|what worked/.test(q)
    )
      return {
        ...base,
        text: p.alerts!,
      };
    if (campus && /summari[sz]e|overview|abstract|about the paper/.test(q))
      return { ...base, text: papers[0].summary + " " + papers[0].finding };
    if (intent === "source" || /paper|github|demo|repository/.test(q)) {
      if (q.includes("demo") && p.demo)
        return {
          ...base,
          text: "Try ResearchForge in the Streamlit dashboard.",
          url: p.demo,
          label: "Launch demo",
        };
      if (campus && /github|repo|code/.test(q))
        return {
          ...base,
          text: "The implementation is private. You can read the public survey here.",
          url: p.source,
          label: "Read paper",
        };
      return {
        ...base,
        text: campus
          ? papers[0].title +
            " appeared in SCI 2024, CEUR-WS volume 3682. Santosh is the corresponding author."
          : "Here’s the public repository for " + p.title + ".",
        url: p.source,
        label: campus ? "Read paper" : "View code",
      };
    }
    if (intent === "results")
      return {
        ...base,
        text:
          p.slug === "disease-prediction"
            ? p.detail
            : "I don’t have verified performance figures for " +
              p.title +
              ". " +
              p.limit,
      };
    if (intent === "stack" || /tech stack|tools|technologies/.test(q))
      return {
        ...base,
        text: p.title + " uses " + stacks[p.slug],
        suggestions: campus
          ? ["How does C3D work?", "Transfer learning", "Privacy risks"]
          : ["How does it work?", "Limitations", "Source link"],
      };
    if (intent === "limit" || /privacy/.test(q))
      return { ...base, text: p.limit };
    if (campus && intent === "training") return { ...base, text: p.training! };
    if (campus && intent === "alerts") return { ...base, text: p.alerts! };
    if (campus && /c3d|cnn|lstm/.test(q))
      return {
        ...base,
        text: "CNNs extract visual features from each frame. A bidirectional LSTM reads the sequence in both directions. C3D applies 3D convolutions across neighboring frames to capture motion.",
        url: "/studio/?system=video#architecture",
        label: "Inspect architecture",
      };
    if (!mentioned.length && !intent)
      return {
        ...base,
        text:
          "I’m following " +
          p.title +
          ". Are you asking about the tools, the design or its limitations?",
      };
    return { ...base, text: p.detail };
  }
  if (intent === "stack" && !switchTopic && !/santosh|his skills/.test(q))
    return {
      text: "Which project should I show you the tools for?",
      suggestions: projects.map((p) => p.title + " tech stack"),
    };
  const found = answer(q.replace(/résumé/g, "resume"));
  return {
    ...found,
    label:
      found.url === "/resume.pdf"
        ? "View résumé"
        : found.url === "/#contact"
          ? "Contact Santosh"
          : "Source",
    suggestions:
      found.url === "/research/"
        ? ["Campus Surveillance", "Pediatric stroke", "Certifications"]
        : undefined,
  };
}
