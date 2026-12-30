import { sitePath } from "../../lib/sitePath";
import Tools from "../../components/Tools";
import { papers, projects } from "../../lib/projects";

export default function Research() {
  return (
    <main className="wrap content">
      <small>Research library / 2024</small>
      <h2>
        Two questions about <em>detection</em>
      </h2>
      {papers.map((p, i) => {
        const project = projects.find((x) => x.slug === p.slug)!;
        const bib =
          "@inproceedings{Paital2024" +
          (i ? "Stroke" : "Campus") +
          ",\n title={" +
          p.title +
          "},\n author={" +
          p.authors +
          "},\n booktitle={" +
          p.venue +
          "},\n year={2024},\n pages={" +
          p.pages +
          "},\n " +
          (i ? "doi={" + p.url.slice(16) + "}" : "volume={3682}") +
          ",\n url={" +
          p.url +
          "}\n}";
        return (
          <article className="publication" id={p.slug} key={p.title}>
            <div>
              <small>{p.short}</small>
              <h3>{p.title}</h3>
              <p className="byline">{p.authors.replaceAll(" and ", ", ")}</p>
              <h4>Approach</h4>
              <p>{p.summary}</p>
              <h4>{i ? "Reported comparison" : "Alert workflow"}</h4>
              <p>{p.finding}</p>
              {i === 1 && <p>{project.limit}</p>}
              <Tools items={project.tools} />
              <div className="actions">
                <a className="primary" href={p.url}>
                  {i ? "IEEE DOI" : "Read paper"}
                </a>
                <a
                  className="secondary"
                  href={
                    "data:text/plain;charset=utf-8," + encodeURIComponent(bib)
                  }
                  download={"Paital2024-" + i + ".bib"}
                >
                  Download BibTeX
                </a>
                <a href={sitePath("/projects/" + project.slug + "/")}>
                  Explore project →
                </a>
              </div>
            </div>
          </article>
        );
      })}
      <a
        className="secondary"
        href="https://scholar.google.com/citations?user=naya_9cAAAAJ&hl=en"
      >
        Google Scholar ↗
      </a>
    </main>
  );
}
