import { CertificationStrip } from "../components/Certifications";
import { sitePath } from "../lib/sitePath";
import { Voice, Local } from "../components/Experience";
import { intro, email, github } from "../lib/projects";
import Welcome from "../components/Welcome";
import Tools, { toolkit } from "../components/Tools";
import Inquiry from "../components/Inquiry";
import { linkedin } from "../components/Social";
import {
  Mail,
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  UserRound,
} from "lucide-react";
import Gallery from "../components/Gallery";
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap stage">
          <Welcome />
          <div className="intro">
            <div className="eyebrow">
              <i />
              <Local hi="कोड में जिज्ञासा" or="କୋଡ୍‌ରେ ଜିଜ୍ଞାସା">
                Curiosity in code
              </Local>
            </div>
            <h1>
              Santosh
              <br />
              <em>Kumar Paital</em>
            </h1>
            <h3>AI/ML &amp; Software Engineer</h3>
            <p>
              <Local
                hi="ओडिशा से जुड़ा हूँ। मैं शोध और सुरक्षित एआई एजेंटों पर काम करता हूँ।"
                or="ଓଡ଼ିଶା ସହ ମୋର ସମ୍ପର୍କ। ମୁଁ ଗବେଷଣା ଓ ସୁରକ୍ଷିତ ଏଆଇ ଏଜେଣ୍ଟ ଉପରେ କାମ କରେ।"
              >
                Rooted in Odisha. Engineering intelligence.
                <br />I build research agents and the systems that keep their
                actions accountable.
              </Local>
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                <Local hi="परियोजनाएँ" or="ପ୍ରକଳ୍ପ">
                  Explore projects
                </Local>{" "}
                <ArrowDown />
              </a>
              <a className="secondary" href={sitePath("/introduction/")}>
                <UserRound />
                <Local hi="परिचय" or="ପରିଚୟ">
                  Introduction
                </Local>
              </a>
            </div>
            <Voice text={intro} />
          </div>
          <div className="strip">
            <Tools items={toolkit} label="My toolkit" />
          </div>
        </div>
      </section>
      <CertificationStrip />
      <blockquote className="wrap motto">
        <Local
          hi="मॉडल उदाहरणों से सीखता है। एक इंजीनियर उन उदाहरणों से सीखता है जहाँ मॉडल चूक जाता है।"
          or="ମଡେଲ୍ ଉଦାହରଣରୁ ଶିଖେ। ଯେଉଁ ଉଦାହରଣରେ ମଡେଲ୍ ଭୁଲ୍ କରେ, ସେଥିରୁ ଜଣେ ଇଞ୍ଜିନିୟର ଶିଖନ୍ତି।"
        >
          A model learns from examples.
          <br />
          An engineer learns from the ones <em>it gets wrong.</em>
        </Local>
      </blockquote>
      <section className="wrap content" id="projects">
        <aside className="explain">
          The greeting rotates on a timer. The character follows pointer
          movement using CSS. Choose AI Lab to try calculations or Ask SRD to
          search the portfolio.
        </aside>
        <Gallery />
        <div className="actions">
          <a className="secondary" href={sitePath("/research/")}>
            View research <ArrowRight />
          </a>
          <a className="secondary" href={sitePath("/lab/")}>
            Open AI Lab <ArrowRight />
          </a>
        </div>
      </section>
      <section className="wrap" id="explore">
        <small>02 / Explore</small>
        <h2>
          Behind the <em>work</em>
        </h2>
        <div className="tiles">
          {[
            [
              "My journey",
              "Experience, credentials and the story behind the design.",
              "/introduction/",
            ],
            [
              "Inside my AI brain",
              "Follow a decision from question to deployment.",
              "/studio/",
            ],
            [
              "Architecture playground",
              "Inspect the parts of six engineering systems.",
              "/studio/#architecture",
            ],
            [
              "AI Lab",
              "Run small experiments and inspect the calculations.",
              "/lab/",
            ],
            [
              "Engineering notebook",
              "Five notes on building and evaluating AI.",
              "/notebook/",
            ],
            [
              "Recruiter view",
              "Skills, résumé and proof of work at a glance.",
              "/recruiter/",
            ],
          ].map(([name, desc, url]) => (
            <a key={url} href={sitePath(url)}>
              <h3>{name} ↗</h3>
              <p>{desc}</p>
            </a>
          ))}
        </div>
        <h3>Proof of work</h3>
        <div className="actions proof">
          <a href={github + "?tab=repositories"}>Public repositories ↗</a>
          <a href={github}>GitHub contributions ↗</a>
          <a href="https://researchforge-santosh.streamlit.app/">
            ResearchForge demo ↗
          </a>
          <a href={sitePath("/research/")}>Published surveys ↗</a>
        </div>
      </section>
      <footer id="contact">
        <div className="wrap content">
          <div className="reach">
            <div>
              <div className="eyebrow">03 / Contact</div>
              <h2>
                Let’s <em>talk.</em>
              </h2>
              <p>
                Hiring for an AI role, exploring a research idea or curious
                about my work? I’d love to hear from you.
              </p>
              <div className="reachLinks">
                <a href={"mailto:" + email}>
                  <Mail size={19} />
                  {email}
                </a>
                <a href={linkedin}>
                  Connect on LinkedIn <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <Inquiry />
          </div>
          <Tools label="Built with" items={["nextjs", "react", "typescript"]} />
        </div>
      </footer>
    </main>
  );
}
