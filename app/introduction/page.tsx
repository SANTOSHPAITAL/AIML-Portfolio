import { sitePath } from "../../lib/sitePath";
import Portrait from "../../components/Portrait";
import Tools, { toolkit } from "../../components/Tools";
import { Voice, Local } from "../../components/Experience";
import Social from "../../components/Social";
import {
  roles,
  certs,
  profile,
  skills,
  spokenProfile,
} from "../../lib/projects";
import { Award } from "lucide-react";
export default function Introduction() {
  return (
    <main className="wrap content">
      <Portrait />
      <small>Introduction / Profile</small>
      <h2>
        <Local hi="नमस्ते, मैं संतोष कुमार पैताल हूँ।" or="ନମସ୍କାର, ମୁଁ ସନ୍ତୋଷ କୁମାର ପାଇଟାଲ।">
          Hi, I’m <em>Santosh Kumar Paital.</em>
        </Local>
      </h2>
      <p>
        <Local
          hi="मैं बेंगलुरु में एआई और मशीन लर्निंग इंजीनियर हूँ। मैंने इन्फोसिस में एक साल मशीन लर्निंग सिस्टम बनाने और जाँचने का काम किया। अब मैं ऐसे एआई एजेंट बनाता हूँ जो स्रोत खोजते हैं और काम करने से पहले अनुमति जाँचते हैं।"
          or="ମୁଁ ବେଙ୍ଗାଲୁରୁରେ ଜଣେ ଏଆଇ ଓ ମେସିନ୍ ଲର୍ଣ୍ଣିଂ ଇଞ୍ଜିନିୟର। ଇନଫୋସିସରେ ଏକ ବର୍ଷ ଧରି ମୁଁ ମେସିନ୍ ଲର୍ଣ୍ଣିଂ ବ୍ୟବସ୍ଥା ତିଆରି ଓ ପରୀକ୍ଷା କରିଛି। ଏବେ ମୁଁ ଏଆଇ ଏଜେଣ୍ଟଙ୍କ କାମ ଓ ସୁରକ୍ଷା ଉପରେ ଧ୍ୟାନ ଦେଉଛି।"
        >
          {profile}
        </Local>
      </p>
      <div className="actions">
        <Voice text={spokenProfile} />
        <Social />
        <a href={sitePath("/resume.pdf")} download>
          Résumé ↓
        </a>
        <a href={sitePath("/recruiter/")}>Recruiter view →</a>
      </div>
      <Tools label="My toolkit" items={toolkit} />
      <section id="journey">
        <small>Odisha → Bengaluru</small>
        <h2>
          My <em>journey</em>
        </h2>
        <div className="timeline">
          <div className="traveler" aria-hidden="true">
            <img src={sitePath("/avatar.webp")} alt="" />
          </div>
          {roles.map(([date, title, description]) => (
            <article key={date}>
              <small>{date}</small>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="credentials">
        <small>Experience / Selected credentials</small>
        <h2>Certifications</h2>
        <p>
          Highlights from <a href={sitePath("/resume.pdf")}>my résumé ↗</a> covering data
          infrastructure, analytics and agent development.
        </p>
        <div className="tiles">
          {certs.map(([issuer, name, area]) => (
            <article key={issuer}>
              <Award />
              <small>{issuer}</small>
              <h3>{name}</h3>
              <p>{area}</p>
            </article>
          ))}
        </div>
      </section>
      <small>Technical universe</small>
      <h3>From data to deployment</h3>
      <p>{skills}</p>
      <Tools
        items={[
          "scikitlearn",
          "pandas",
          "numpy",
          "streamlit",
          "fastapi",
          "pytest",
        ]}
        label="Data and APIs"
      />
      <section className="panel heritage">
        <small>Beyond the code</small>
        <h3>Odisha in the details</h3>
        <p>
          The wheel behind my welcome is a nod to Konark. The patterns on the
          kurta and the borders between sections echo Odisha’s woven textiles. I
          wanted my first greeting here to be the one you’d hear at home.
        </p>
        <p lang="or">ନମସ୍କାର</p>
        <h3>Before machine learning</h3>
        <p>
          Two of my early projects were a{" "}
          <a href="https://github.com/SANTOSHPAITAL/3D_Viewing_BasketBall_Court_CG_Project">
            3D basketball court
          </a>{" "}
          and an{" "}
          <a href="https://github.com/SANTOSHPAITAL/Media_Player_Application_Android_Project">
            Android media player
          </a>
          . They’re a glimpse of my experiments with graphics and sound.
        </p>
        <a href={sitePath("/notebook/")}>Read my engineering notes →</a>
      </section>
    </main>
  );
}
