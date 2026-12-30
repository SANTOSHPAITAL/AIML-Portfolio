import { sitePath } from "../../lib/sitePath";
const notes = [
  [
    "Where a research agent should stop",
    "ResearchForge",
    "A search result can answer a different question from the one a planner asked. Imagine asking for annual growth and getting a quarterly figure. The number looks plausible and the unit looks right. A reviewer needs the reporting period as well as the source.",
    "I would keep the original question beside every extracted number. If the judge asks for another pass, the next search should target the missing period. When the evidence runs out, leave the comparison incomplete.",
    "/projects/researchforge/",
  ],
  [
    "Why retrieval can fail quietly",
    "RAG",
    "Two passages may use the same words while describing opposite policies. An obsolete handbook can outrank the current one simply because its title matches the question.",
    "Test retrieval separately from writing. Label a few questions with the exact passages that should answer them, then inspect the first five results. If the right passage never arrives, investigate filtering, chunk boundaries and document dates before tuning the prompt.",
    "/lab/#experiments",
  ],
  [
    "Reading an attention map",
    "Transformers",
    "Try selecting “video” in the lab. Its query vector scores each key by a dot product. Softmax divides each exponentiated score by their sum, so increasing one weight reduces the share available to others.",
    "This tiny example uses hand-picked features. A trained model learns different projections for multiple heads. One head’s weights alone cannot explain the final prediction.",
    "/lab/",
  ],
  [
    "When an agent asks for permission",
    "CordonPlane",
    "Reading a support ticket and sending it to an external service involve different permissions. Even when a model proposes both in one plan, the application can authorize them separately.",
    "The useful record is the decision at the moment of action. I want to see the caller, tenant, policy and outcome without storing unnecessary sensitive content. A replay can then show what a proposed policy change would affect.",
    "/projects/cordonplane/",
  ],
  [
    "What a survey can establish",
    "Research methods",
    "A detector with a higher reported score may have been evaluated on shorter clips, clearer footage or a different definition of an event. Comparing percentages alone hides those differences.",
    "I start a comparison table with the dataset, unit of evaluation and split. I leave a field blank when the paper omits it. For a campus system, latency, false alerts and privacy belong in the same discussion as detection quality.",
    "/research/",
  ],
];
export default function Notes() {
  return (
    <main className="wrap content">
      <small>Five short reads</small>
      <h2>
        Engineering <em>notebook</em>
      </h2>
      {notes.map(([title, topic, a, b, url]) => (
        <article key={topic} className="panel">
          <small>{topic}</small>
          <h3>{title}</h3>
          <p>{a}</p>
          <p>{b}</p>
          <a href={sitePath(url)}>Explore the example →</a>
        </article>
      ))}
    </main>
  );
}
