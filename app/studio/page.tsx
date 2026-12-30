"use client";
import { sitePath } from "../../lib/sitePath";
import { useState, useEffect } from "react";
import { projects } from "../../lib/projects";
const systems = [
  [
    "Agent orchestration",
    "Plan|LangGraph separates a question into tasks and shares their state.",
    "Retrieve|Search agents collect evidence. A statistics step handles numeric results.",
    "Judge|A quality gate scores a draft and can route it back for another pass.",
    "Deliver|Streamlit presents logs and charts alongside a PDF report.",
  ],
  [
    "Agent gateway",
    "Identify|Resolve the caller and tenant before accepting an action.",
    "Authorize|CEL policies check permissions. Redis enforces spending limits. Sensitive actions can require human approval.",
    "Execute|Only permitted calls reach an upstream model or tool.",
    "Audit|PostgreSQL separates tenant audit records. OpenTelemetry traces requests and Prometheus tracks metrics.",
  ],
  [
    "RAG pipeline",
    "Chunk|Divide a document into passages with source identifiers.",
    "Index|Store passage embeddings in a vector index such as FAISS.",
    "Retrieve|Rank passages against the question. Weak matches should trigger abstention.",
    "Answer|Construct a response with citations and check each claim against its passage.",
  ],
  [
    "Video analysis",
    "Sample|Python and OpenCV prepare the video frames for analysis.",
    "Encode|TensorFlow supports the CNN and C3D networks. ImageNet transfer learning and data augmentation help prepare the feature extractor.",
    "Sequence|A Bi-LSTM uses earlier and later frames, adding latency.",
    "Alert|In the local deployment, the alert paired an incident location with a possible identity match. A reviewer should verify the match against the footage.",
  ],
  [
    "Model deployment",
    "Validate|Compare on held-out examples and important subgroups.",
    "Package|Version preprocessing and model artifacts together.",
    "Release|Serve a small traffic share first to limit exposure.",
    "Monitor|Track latency, errors and drift. Revert if thresholds are exceeded.",
  ],
  [
    "CI / CD",
    "Commit|Start with a small reviewed change and a pinned environment.",
    "Test|Run pytest, schema checks and regressions before packaging.",
    "Build|Build a versioned Docker image and run a smoke test.",
    "Promote|Deploy the same image after sign-off. Keep the previous version available.",
  ],
];
const thinking = [
  "Question|Can a reader tell whether a generated report is supported by evidence?",
  "Data|Collect passages with their URLs so a reviewer can follow the evidence.",
  "Design|Separate planning, search and review in a graph with shared state.",
  "Evaluate|Compare the report against retrieved passages. Inspect omissions and unsupported claims.",
  "Deploy|Expose logs and charts in Streamlit so a user can inspect the run.",
  "Impact|Track the share of supported claims and the review time per report. These are proposed measures.",
];
function Diagram({ items }: { items: string[] }) {
  const [active, set] = useState(0);
  return (
    <div className="diagram">
      <div className="nodes">
        {items.map((item, i) => (
          <button aria-pressed={i === active} key={item} onClick={() => set(i)}>
            <small>0{i + 1}</small>
            {item.split("|")[0]}
          </button>
        ))}
      </div>
      <article key={active} aria-live="polite">
        <h3>{items[active].split("|")[0]}</h3>
        <p>{items[active].split("|")[1]}</p>
      </article>
    </div>
  );
}
export default function Studio() {
  const [index, set] = useState(0);
  useEffect(() => {
    const system = new URLSearchParams(location.search).get("system");
    if (system === "video") set(3);
    if (system === "gateway") set(1);
  }, []);
  const project = [projects[1], projects[0], null, projects[3]][index];
  return (
    <main className="wrap content">
      <small>Engineering studio / ResearchForge</small>
      <h2>
        Inside my <em>AI brain</em>
      </h2>
      <p>
        Follow the decisions behind a research assistant. Select a step to
        inspect it.
      </p>
      <aside className="explain">
        These maps use hand-written descriptions. Selecting a stage changes the
        explanation without calling a deployed agent.
      </aside>
      <Diagram items={thinking} />
      <section id="architecture">
        <small>Interactive system maps</small>
        <h2>Architecture playground</h2>
        <div className="chips">
          {systems.map(([title], i) => (
            <button
              aria-pressed={index === i}
              key={title}
              onClick={() => set(i)}
            >
              {title}
            </button>
          ))}
        </div>
        <small>
          {project
            ? project.title + " / Conceptual map"
            : "Illustrative reference design"}
        </small>
        <Diagram key={index} items={systems[index].slice(1)} />
        {project && (
          <a className="secondary" href={sitePath("/projects/" + project.slug + "/")}>
            Open project →
          </a>
        )}
      </section>
    </main>
  );
}
