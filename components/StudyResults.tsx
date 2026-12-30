// Values in Table I preserve the paper's bound and interval.
const models = [
  ["ELM + CNN + GAN", ">96%"],
  ["CNN", "95.12%"],
  ["Random Forest", "91.8%"],
  ["Backpropagation ANN", "95%"],
  ["Deep belief network", "94.5%"],
  ["K-nearest neighbors", "89.6%"],
  ["Support vector machine", "87.3%"],
  ["SegNet", "85–87%"],
];

function Scores({ rows }: { rows: string[][] }) {
  return (
    <dl>
      {rows.map(([model, score]) => (
        <div key={model}>
          <dt>{model}</dt>
          <dd>{score}</dd>
        </div>
      ))}
    </dl>
  );
}
export default function StudyResults() {
  return (
    <section className="studyResults" aria-label="Reported accuracy comparison">
      <small>ICKECS 2024 · Table I · Page 4</small>
      <Scores rows={models.slice(0, 3)} />
      <details>
        <summary>Five more methods</summary>
        <Scores rows={models.slice(3)} />
      </details>
      <p>
        The survey gives a lower bound for the hybrid model. It does not
        establish that every method used the same test set.
      </p>
    </section>
  );
}
