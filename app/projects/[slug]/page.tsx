import { sitePath } from "../../../lib/sitePath";
import { projects, papers } from "../../../lib/projects";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import StudyResults from "../../../components/StudyResults";
import Tools from "../../../components/Tools";
import ProjectArt from "../../../components/ProjectArt";
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i],
    next = projects[(i + 1) % projects.length],
    paper = papers.find((x) => x.slug === slug);
  const campus = slug === "campus-surveillance";
  return (
    <main className="wrap content case">
      <a href={sitePath("/#projects")} className="back">
        ← All projects
      </a>
      <div className="caseIntro">
        <div>
          <small>
            {p.tag} · {p.role}
          </small>
          <h2>{p.title}</h2>
          <p>{p.summary}</p>
          <div className="actions">
            <a className="primary" href={p.demo || p.source}>
              {p.demo
                ? "Launch demo"
                : p.comparison
                  ? "IEEE record"
                  : paper
                    ? "Read paper"
                    : "View code"}
              <ArrowUpRight />
            </a>
            {p.demo && (
              <a className="secondary" href={p.source}>
                View code ↗
              </a>
            )}
            {paper && (
              <a className="secondary" href={sitePath("/research/#" + p.slug)}>
                Citation &amp; BibTeX
              </a>
            )}
          </div>
        </div>
        <div>
          <ProjectArt slug={slug} />
          <Tools items={p.tools} />
        </div>
      </div>
      <div className="methodFlow">
        {p.steps.map((step, j) => (
          <strong key={step}>
            <small>0{j + 1}</small>
            {step}
          </strong>
        ))}
      </div>
      <div className="caseText">
        <div>
          <h3>{paper ? "Research approach" : "How it works"}</h3>
          <p>{p.detail}</p>
          {p.architecture && (
            <>
              <h3>Inside the gateway</h3>
              <div className="stackDetails">
                {p.architecture.map(([title, body]) => (
                  <details key={title}>
                    <summary>{title}</summary>
                    <p>{body}</p>
                  </details>
                ))}
              </div>
            </>
          )}
          {p.training && (
            <>
              <h3>Transfer learning and augmentation</h3>
              <p>{p.training}</p>
              <h3>What worked in local testing</h3>
              <p>{p.alerts}</p>
            </>
          )}
          {p.comparison && (
            <>
              <h3>Training with limited data</h3>
              <p>{p.augmentation}</p>
              <h3>Reported accuracy</h3>
              <p>{p.comparison}</p>
              <StudyResults />
            </>
          )}
          <h3>
            {campus
              ? "Privacy and evaluation"
              : paper
                ? "Interpreting the results"
                : "What to watch for"}
          </h3>
          <p>{p.limit}</p>
        </div>
        <aside>
          <small>{p.highlight}</small>
          {p.availability && (
            <>
              <h3>Project access</h3>
              <p>{p.availability}</p>
            </>
          )}
          <h3>{paper ? "Publication" : "Project links"}</h3>
          {paper && <p>{paper.title}</p>}
          <a href={p.source}>
            {paper
              ? campus
                ? "CEUR-WS · PDF"
                : "IEEE · DOI"
              : "Source on GitHub"}{" "}
            ↗
          </a>
          {campus && (
            <a href={sitePath("/studio/?system=video#architecture")}>
              Explore video pipeline →
            </a>
          )}
          {paper && <a href={sitePath("/research/#" + p.slug)}>Authors and citation →</a>}
          {p.architecture && (
            <a href={sitePath("/studio/?system=gateway#architecture")}>
              Explore agent gateway →
            </a>
          )}
          {p.demo && <a href={p.demo}>Try ResearchForge ↗</a>}
        </aside>
      </div>
      <div className="actions">
        <a className="secondary" href={sitePath("/#projects")}>
          All projects
        </a>
        <a className="nextCase" href={sitePath("/projects/" + next.slug + "/")}>
          {next.title} <ArrowRight size={18} />
        </a>
      </div>
    </main>
  );
}
