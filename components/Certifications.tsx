import { ArrowUpRight } from "lucide-react";
import { certs } from "../lib/projects";
import { sitePath } from "../lib/sitePath";

const issuers = ["Microsoft", "Infosys", "Oracle", "IBM"];
const credentials = certs.map(([label, title, focus]) => {
  const [issuer, detail] = label.split(" · ");
  return {
    issuer,
    detail,
    title,
    focus,
    id:
      "credential-" +
      (detail?.startsWith("DP-") ? detail : issuer).toLowerCase(),
  };
});

function Logo({ issuer }: { issuer: string }) {
  if (!issuers.includes(issuer)) return <strong>{issuer}</strong>;
  return (
    <img
      className="issuerLogo"
      data-issuer={issuer}
      alt={issuer}
      src={sitePath("/issuers/" + issuer.toLowerCase() + ".svg")}
    />
  );
}

export function CertificationStrip() {
  const brands = [...new Set(credentials.map((c) => c.issuer))];
  return (
    <section className="wrap certStrip" aria-label="Certifications">
      <a className="certHeading" href={sitePath("/introduction/#credentials")}>
        <strong>Certifications</strong>
        <span>
          View all {credentials.length} <ArrowUpRight size={16} />
        </span>
      </a>
      <div className="issuerRow">
        {brands.map((issuer) => {
          const first = credentials.find((c) => c.issuer === issuer)!;
          return (
            <a
              key={issuer}
              href={sitePath("/introduction/#" + first.id)}
              aria-label={"View " + issuer + " credentials"}
            >
              <Logo issuer={issuer} />
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function CertificationCards() {
  return (
    <div className="tiles credentialTiles">
      {credentials.map(({ issuer, detail, title, focus, id }) => (
        <article id={id} key={id}>
          <div className="issuerHead">
            <Logo issuer={issuer} />
            {detail && <small>{detail}</small>}
          </div>
          <h3>{title}</h3>
          <p>{focus}</p>
        </article>
      ))}
    </div>
  );
}
