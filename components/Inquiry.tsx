"use client";

import { useState, type FormEvent } from "react";
import { Send, Copy } from "lucide-react";
import { email } from "../lib/projects";

// Mirror a fan of curved synapses around the message icon.
const branches = [
  "M26 15 C92 15 83 62 153 62",
  "M8 53 C79 53 103 20 153 62",
  "M39 88 C85 88 108 62 153 62",
  "M68 113 C103 113 99 62 153 62",
  "M95 12 C123 12 122 62 153 62",
];
function Signal({ sent }: { sent: boolean }) {
  return (
    <svg className="signal" viewBox="0 0 360 124" aria-hidden="true">
      {[false, true].map((mirror) => (
        <g
          key={String(mirror)}
          transform={mirror ? "translate(360 0) scale(-1 1)" : undefined}
        >
          {branches.map((d, i) => (
            <g key={d}>
              <path d={d} className="strand" />
              <path
                d={d}
                pathLength="1"
                className="spark"
                style={{ animationDelay: (i % 3) * 0.15 + "s" }}
              />
            </g>
          ))}
          {[
            [26, 15],
            [8, 53],
            [39, 88],
            [68, 113],
            [95, 12],
            [86, 38],
            [107, 72],
          ].map(([cx, cy], i) => (
            <circle
              key={cx}
              cx={cx}
              cy={cy}
              r={i % 2 ? 3 : 4.5}
              className="synapse"
            />
          ))}
        </g>
      ))}
      <circle className="echo" cx="180" cy="62" r="38" />
      <circle className="orbit" cx="180" cy="62" r="48" />
      <circle className="core" cx="180" cy="62" r="28" />
      {sent ? (
        <path className="tick" pathLength="1" d="M167 62 l9 9 17 -19" />
      ) : (
        <path
          className="envelope"
          d="M166 52 h28 v20 h-28 Z M166 53 l14 11 14 -11"
        />
      )}
    </svg>
  );
}

const direct = process.env.NEXT_PUBLIC_CONTACT_DELIVERY === "formsubmit";
const topics = [
  "General question",
  "Job opportunity",
  "Project collaboration",
  "Research inquiry",
  "Portfolio feedback",
];

function fields(form: HTMLFormElement) {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) || "").trim();
  const name = get("name"),
    reply = get("email"),
    topic = get("topic"),
    message = get("message");
  return {
    name,
    email: reply,
    topic,
    message,
    subject: topic + " from " + name,
    body: message + "\r\n\r\n" + name + "\r\n" + reply,
  };
}

export default function Inquiry() {
  const [state, setState] = useState<
    "idle" | "sending" | "error" | "sent" | "compose"
  >("idle");
  const [notice, setNotice] = useState("");
  const [firstName, setFirstName] = useState("");
  const busy = state === "sending";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = fields(form);
    if (!data.name || !data.message) {
      setNotice("Enter your name and a message.");
      return;
    }
    setNotice("");
    if (!direct) {
      openGmail(form);
      return;
    }
    setState("sending");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + email, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          topic: data.topic,
          message: data.message,
          _subject: "Portfolio inquiry · " + data.topic,
          _honey: new FormData(form).get("_honey"),
        }),
      });
      const result = await response.json();
      if (
        !response.ok ||
        String(result.success) !== "true" ||
        /activat|confirm your email/i.test(result.message || "")
      )
        throw Error();
      setFirstName(data.name.split(/\s+/)[0]);
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    } finally {
      clearTimeout(timer);
    }
  }
  function openGmail(form: HTMLFormElement) {
    const data = fields(form);
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: email,
      su: data.subject,
      body: data.body,
    });
    window.open(
      "https://mail.google.com/mail/?" + params,
      "_blank",
      "noopener,noreferrer",
    );
    setState("compose");
  }
  return (
    <form
      className="inquiry"
      aria-label="Contact Santosh"
      method="post"
      onSubmit={submit}
      onChange={() => {
        if (!busy) setState("idle");
        setNotice("");
      }}
    >
      <div className="inquiryHead" data-phase={state}>
        {state !== "sent" && <h3>Your message</h3>}
        <div key={state} className="network">
          <Signal sent={state === "sent"} />
        </div>
      </div>
      {state === "sent" ? (
        <div className="receipt" role="status">
          <h3>
            Thank you, <em>{firstName}!</em>
          </h3>
          <p>
            Your message was accepted for delivery. I appreciate you taking the
            time to write to me.
          </p>
          <blockquote>
            “A good model starts with a question. A great one starts with
            listening.”
          </blockquote>
          <span className="signoff">— Santosh</span>
          <button
            type="button"
            className="secondary"
            onClick={() => setState("idle")}
          >
            Write another message
          </button>
        </div>
      ) : (
        <>
          <fieldset disabled={busy}>
            <input
              name="_honey"
              type="text"
              hidden
              tabIndex={-1}
              autoComplete="off"
            />
            <div className="who">
              <label>
                Name
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  maxLength={70}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  maxLength={150}
                />
              </label>
            </div>
            <label>
              Topic
              <select name="topic">
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                maxLength={1600}
                required
                placeholder="Tell me a little about your idea or question…"
              />
            </label>
          </fieldset>
          <div>
            <p>
              {direct
                ? "FormSubmit forwards your details to Santosh’s inbox."
                : "Review and send in Gmail, or copy your message into another email service."}
            </p>
            <div className="draftActions">
              <button type="submit" className="primary" disabled={busy}>
                {busy
                  ? "Sending…"
                  : direct
                    ? "Send message"
                    : "Continue to Gmail"}
                <Send size={17} />
              </button>
              {!busy && (
                <button
                  type="button"
                  onClick={async (e) => {
                    const data = fields(e.currentTarget.form!);
                    if (!data.message) {
                      setNotice("Enter a message to copy.");
                      return;
                    }
                    try {
                      await navigator.clipboard.writeText(
                        data.subject + "\n\n" + data.body,
                      );
                      setNotice(
                        "Copied. Paste into an email to " + email + ".",
                      );
                    } catch {
                      setNotice("Select the text above to copy manually.");
                    }
                  }}
                >
                  <Copy size={16} />
                  Copy message
                </button>
              )}
            </div>
            <div role="status">
              {state === "error" && (
                <p>
                  We couldn’t confirm delivery. Your message is still here. Try
                  again or{" "}
                  <button
                    type="button"
                    onClick={(e) => openGmail(e.currentTarget.form!)}
                  >
                    open it in Gmail
                  </button>
                  .
                </p>
              )}
              {state === "compose" && (
                <p>
                  Finish sending in Gmail. If it didn’t open, copy your message
                  and email {email}.
                </p>
              )}
              {notice && <p>{notice}</p>}
            </div>
          </div>
        </>
      )}
    </form>
  );
}
