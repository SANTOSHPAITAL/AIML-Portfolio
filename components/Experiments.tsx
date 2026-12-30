"use client";
import { useState } from "react";
const demos = [
  "Tokenizer",
  "Neural network",
  "Semantic search",
  "Image classifier",
  "RAG simulator",
  "Agent trace",
];
const library = [
  [
    "ResearchForge",
    "ResearchForge uses LangGraph to coordinate search and report generation.",
    "research report agents search web graph langgraph researchforge retrieval groq",
  ],
  [
    "CordonPlane",
    "CordonPlane checks permissions and budgets before agent actions.",
    "safety security policy controls agents budgets permissions gateway cordonplane",
  ],
  [
    "Expense tracker",
    "The expense tracker validates API requests with Pydantic.",
    "money finance api backend validation fastapi expenses tracker expense",
  ],
  [
    "Campus surveillance",
    "The survey explores spatial and temporal video features.",
    "camera images surveillance motion campus video vision cnn safety",
  ],
];
function Search({ rag }: { rag: boolean }) {
  const [q, ask] = useState("How do agents search the web?");
  const tokens = q.toLowerCase().match(/[a-z]+/g) || [];
  const vector = library.map(
    ([, , terms]) => tokens.filter((t) => terms.split(" ").includes(t)).length,
  );
  const norm = Math.hypot(...vector);
  const ranked = library
    .map(([name, passage], i) => ({
      name,
      passage,
      score: vector[i] / (norm || 1),
    }))
    .sort((a, b) => b.score - a.score);
  return (
    <>
      <p>
        Try “video motion” or “agent permissions”. A hand-built vocabulary
        counts matches in four topics.
      </p>
      <input
        aria-label="Search question"
        value={q}
        onChange={(e) => ask(e.target.value)}
      />
      <small>Query vector [{vector.join(", ")}]</small>
      {ranked.map((r) => (
        <div className="score" key={r.name}>
          <span>{r.name}</span>
          <meter value={r.score} />
          {r.score.toFixed(2)}
        </div>
      ))}
      {rag && (
        <article>
          <small>Retrieved passage → extractive answer</small>
          <p>
            {ranked[0].score
              ? ranked[0].passage + " [" + ranked[0].name + "]"
              : "No matching evidence. Try another question."}
          </p>
        </article>
      )}
      <details>
        <summary>How the scores work</summary>
        <p>
          Each document represents one topic axis. Divide each count by the
          vector’s length to get cosine similarity with that axis. This toy
          index uses keyword groups. The simulator quotes its top passage
          directly.
        </p>
      </details>
    </>
  );
}
function Classifier() {
  const [result, set] = useState("");
  return (
    <>
      <p>
        Choose an image to classify its dominant light level. This simple pixel
        rule runs locally and never uploads your file.
      </p>
      <input
        aria-label="Choose image"
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const bitmap = await createImageBitmap(file);
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 32;
            const ctx = canvas.getContext("2d")!;
            ctx.fillStyle = "white";
            ctx.fillRect(0, 0, 32, 32);
            ctx.drawImage(bitmap, 0, 0, 32, 32);
            bitmap.close();
            const data = ctx.getImageData(0, 0, 32, 32).data;
            let total = 0;
            for (let i = 0; i < data.length; i += 4)
              total +=
                0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
            const avg = total / 1024;
            set(
              (avg < 85 ? "Dark" : avg < 170 ? "Midtone" : "Bright") +
                " · mean brightness " +
                avg.toFixed(1) +
                " / 255",
            );
          } catch {
            set("Unable to decode this image. Choose a PNG, JPG or WebP.");
          }
        }}
      />
      <p aria-live="polite">{result}</p>
      <details>
        <summary>Inspect the rule</summary>
        <p>
          Sample a 32 × 32 image over white. Average 0.2126 R + 0.7152 G +
          0.0722 B. The thresholds are 85 and 170. This is a deterministic
          baseline.
        </p>
      </details>
    </>
  );
}
export default function Experiments() {
  const [demo, choose] = useState(0),
    [value, write] = useState("Welcome to Odisha!"),
    [x, change] = useState(0.6),
    [step, move] = useState(0);
  const tokens = value.match(/[\p{L}\p{N}\p{M}]+|[^\s]/gu) || [];
  const a = Math.max(0, 2 * x - 0.4),
    b = Math.max(0, 1 - x),
    output = 1 / (1 + Math.exp(b - a));
  const trace = [
    "Planner → Compare the two agent projects.",
    "Router → Send a query for each project.",
    "Research → Find permission checks and evidence gathering in the summaries.",
    "Reviewer → Identify the different goals. Avoid unsupported performance claims.",
    "Writer → ResearchForge creates reports. CordonPlane controls tool access.",
  ];
  return (
    <section id="experiments">
      <small>Local experiments / Interactive</small>
      <h2>
        Try a <em>small model</em>
      </h2>
      <div className="chips">
        {demos.map((name, i) => (
          <button
            key={name}
            onClick={() => choose(i)}
            aria-pressed={i === demo}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="panel">
        <h3>{demos[demo]}</h3>
        {demo === 0 && (
          <>
            <p>
              Split words and punctuation with a Unicode rule. Model-specific
              tokenizers can split the same words differently.
            </p>
            <input
              aria-label="Text to tokenize"
              value={value}
              maxLength={160}
              onChange={(e) => write(e.target.value)}
            />
            <small>{tokens.length} tokens</small>
            <div className="chips">
              {tokens.map((t, i) => (
                <code key={i}>{t}</code>
              ))}
            </div>
          </>
        )}
        {demo === 1 && (
          <>
            <p>
              Slide the input through two fixed ReLU units and a sigmoid output.
            </p>
            <input
              aria-label="Network input"
              type="range"
              min="0"
              max="1"
              step=".01"
              value={x}
              onChange={(e) => change(+e.target.value)}
            />
            <div className="nodes" key={x}>
              <span>Input {x}</span>
              <span>
                2x − 0.4 → {a.toFixed(2)}
                <br />1 − x → {b.toFixed(2)}
              </span>
              <span>Output {output.toFixed(3)}</span>
            </div>
            <p>
              Clamp each hidden value at zero. Apply sigmoid to the first value
              minus the second.
            </p>
          </>
        )}
        {(demo === 2 || demo === 4) && <Search rag={demo === 4} />}
        {demo === 3 && <Classifier />}
        {demo === 5 && (
          <>
            <small>Illustrative replay · No live model</small>
            {trace.slice(0, step + 1).map((t) => (
              <p key={t}>{t}</p>
            ))}
            <button
              className="secondary"
              onClick={() => move((step + 1) % trace.length)}
            >
              {step === 4 ? "Replay" : "Next agent →"}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
