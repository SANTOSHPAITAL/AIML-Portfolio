import { sitePath } from "../../lib/sitePath";
import {
  roles,
  certs,
  projects,
  skills,
  email,
  linkedin,
  github,
} from "../../lib/projects";
export default function Quick() {
  return (
    <main className="wrap content">
      <small>Recruiter view · Bengaluru, India</small>
      <h2>Santosh Kumar Paital</h2>
      <p>
        AI/ML engineer and data scientist with a year at Infosys and two
        research publications. Seeking machine learning, data science,
        generative AI and retrieval roles. Contact me to confirm availability.
      </p>
      <div className="actions">
        <a className="primary" download href={sitePath("/resume.pdf")}>
          Download résumé
        </a>
        <a href={"mailto:" + email}>{email}</a>
        <a href={linkedin}>LinkedIn ↗</a>
        <a href={github}>GitHub ↗</a>
      </div>
      <div className="tiles">
        <article>
          <small>Core skills</small>
          <p>{skills}</p>
        </article>
        <article>
          <small>Selected work</small>
          {projects.slice(0, 3).map((p) => (
            <a key={p.slug} href={sitePath("/projects/" + p.slug + "/")}>
              {p.title} →
            </a>
          ))}
          <a href={sitePath("/research/")}>IEEE &amp; CEUR publications →</a>
        </article>
        <article>
          <small>Credentials</small>
          {certs.slice(0, 3).map((c) => (
            <p key={c[0]}>
              {c[0]} · {c[1]}
            </p>
          ))}
          <a href={sitePath("/introduction/#credentials")}>All highlights →</a>
        </article>
      </div>
      {[roles[3], roles[1], roles[0]].map(([date, title, desc]) => (
        <article key={title} className="panel">
          <small>{date}</small>
          <h3>{title}</h3>
          <p>{desc}</p>
        </article>
      ))}
    </main>
  );
}
