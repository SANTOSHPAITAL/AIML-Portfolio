"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Copy, Mail } from "lucide-react";
import { email } from "../lib/projects";

const layers = [[24, 54], [10, 39, 68], [16, 62], [39]];
function Signal() {
  return (
    <svg className="signal" viewBox="0 0 232 78" aria-hidden="true">
      {layers.map((ys, i) =>
        ys.map((y) => (
          <g key={i + "-" + y}>
            {layers[i + 1]?.map((next) => (
              <path
                key={next}
                d={`M` + (11 + i * 70) + " " + y + " l70 " + (next - y)}
                pathLength="1"
                style={{ animationDelay: i * 240 + "ms" }}
              />
            ))}
            <circle
              cx={11 + i * 70}
              cy={y}
              r={i === 3 ? 8 : 4}
              style={{ animationDelay: i * 240 + "ms" }}
            />
          </g>
        )),
      )}
    </svg>
  );
}

export default function Inquiry() {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(
    null,
  );
  const [notice, setNotice] = useState("");
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) || "").trim();
    if (!field("name") || !field("message")) {
      setNotice("Please include your name and a message.");
      return;
    }
    setNotice("");
    setDraft({
      subject: field("topic") + " from " + field("name"),
      body:
        field("message") + "\r\n\r\n" + field("name") + "\r\n" + field("email"),
    });
  }
  return (
    <form
      className="inquiry"
      onSubmit={prepare}
      onChange={() => {
        setDraft(null);
        setNotice("");
      }}
      aria-label="Contact Santosh"
    >
      <div className="inquiryHead">
        <h3>Get in touch</h3>
        <div key={draft ? "ready" : "editing"} className={draft ? "pulse" : ""}>
          <Signal />
        </div>
      </div>
      <div className="who">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={70} />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={150}
          />
        </label>
      </div>
      <label>
        What’s this about?
        <select name="topic">
          {[
            "Job opportunity",
            "Project collaboration",
            "Research inquiry",
            "Portfolio feedback",
            "General question",
          ].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          required
          maxLength={800}
          placeholder="What would you like to discuss?"
        />
      </label>
      <div aria-live="polite">
        {draft ? (
          <>
            <p>
              Draft ready. Open your email app to review and send it to Santosh.
            </p>
            <div className="draftActions">
              <a
                className="primary"
                href={
                  "mailto:" +
                  email +
                  "?subject=" +
                  encodeURIComponent(draft.subject) +
                  "&body=" +
                  encodeURIComponent(draft.body)
                }
              >
                <Mail size={17} />
                Open email app
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      draft.subject + "\n\n" + draft.body,
                    );
                    setNotice("Copied. Paste into an email to " + email + ".");
                  } catch {
                    setNotice("Select the message above and copy it manually.");
                  }
                }}
              >
                <Copy size={16} />
                Copy draft
              </button>
            </div>
          </>
        ) : (
          <>
            <p>
              Your details stay on this page until you open or copy your draft.
              Send it from your email app.
            </p>
            <button type="submit" className="primary">
              Prepare email <ArrowRight size={18} />
            </button>
          </>
        )}
        {notice && <p>{notice}</p>}
      </div>
    </form>
  );
}
