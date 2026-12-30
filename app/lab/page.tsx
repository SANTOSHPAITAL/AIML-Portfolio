"use client";
import { useState } from "react";
import Field from "../../zoom/ZoomController";
import Tools from "../../components/Tools";
import Experiments from "../../components/Experiments";
const words = ["Vision", "models", "read", "video", "frames"];
const vectors = [
  [1, 0],
  [0.6, 0.6],
  [0.05, 1],
  [0.9, 0.15],
  [0.8, 0.25],
];
export default function Lab() {
  const [index, set] = useState(3);
  const [x, y] = vectors[index];
  const scores = vectors.map(([a, b]) => x * a + y * b);
  const exp = scores.map((s) => Math.exp(s * 4));
  const total = exp.reduce((a, b) => a + b);
  return (
    <main className="wrap content">
      <aside className="sculpture">
        <Field />
      </aside>
      <div className="eyebrow">AI Lab / Interactive demonstration</div>
      <h2>
        Inside <em>attention</em>
      </h2>
      <p>
        Choose a word to see how it distributes attention across the sentence.
        This simplified example uses hand-picked vectors with two features,
        visual content and processing. All calculations run in your browser.
      </p>
      <Tools items={["react", "typescript"]} label="Built with" />
      <div className="flow">
        {words.map((s, i) => (
          <button key={s} aria-pressed={index === i} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
      <div className="chart" aria-live="polite">
        <small>
          Query / {words[index]} [{x}, {y}]
        </small>
        {words.map((s, i) => (
          <div key={s}>
            <strong>{s}</strong>
            <div>
              <div style={{ width: (exp[i] / total) * 100 + "%" }} />
            </div>
            <code>{((exp[i] / total) * 100).toFixed(1)}%</code>
          </div>
        ))}
      </div>
      <details>
        <summary>Inspect the calculation</summary>
        <p>
          Each word uses the same vector for its query and key. Multiply
          corresponding features and add them to get the dot product. Scale by
          four for contrast, then apply softmax so the weights sum to one.
        </p>
        {words.map((s, i) => (
          <p key={s}>
            {s} · {x} × {vectors[i][0]} + {y} × {vectors[i][1]} ={" "}
            {scores[i].toFixed(3)}
            <br />
            exp(4 × {scores[i].toFixed(3)}) / {total.toFixed(3)} ≈{" "}
            {(exp[i] / total).toFixed(3)}
          </p>
        ))}
      </details>
      <aside className="explain">
        The particle sculpture is generative art. The chart above recomputes
        attention from five fixed vectors. No trained model is loaded. The
        experiments below run entirely in your browser.
      </aside>
      <Experiments />
    </main>
  );
}
