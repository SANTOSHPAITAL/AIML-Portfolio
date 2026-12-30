"use client";
import { sitePath } from "../lib/sitePath";
import { useEffect, useRef, useState, createContext, useContext } from "react";
import { Sparkles, X, Send, Compass, Sun, Moon, Music } from "lucide-react";
import { Voice, SpeechSettings } from "./Narration";
import { chat, meaning, defaults, type Reply } from "../lib/chat";
const Locale = createContext("en");
export function Local({
  children,
  hi,
  or,
}: {
  children: React.ReactNode;
  hi: string;
  or: string;
}) {
  const lang = useContext(Locale);
  return (
    <span lang={lang}>
      {lang === "hi" ? hi : lang === "or" ? or : children}
    </span>
  );
}
export { Voice };
const links = [
  ["Home", "/"],
  ["Introduction", "/introduction/"],
  ["Journey", "/introduction/#journey"],
  ["Certifications", "/introduction/#credentials"],
  ["Projects", "/#projects"],
  ["Research", "/research/"],
  ["AI Lab", "/lab/"],
  ["Architecture", "/studio/#architecture"],
  ["Inside my AI brain", "/studio/"],
  ["Notebook", "/notebook/"],
  ["Recruiter view", "/recruiter/"],
  ["Contact", "/#contact"],
];
type Turn = Reply & { question: string; id: number };
function Assistant() {
  const [query, update] = useState("");
  const [log, append] = useState<Turn[]>([]);
  const history = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const key = "srd:turns:v1";
  const last = log[log.length - 1];
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(key);
      if (saved) append(JSON.parse(saved));
    } catch {}
    input.current?.focus();
  }, []);
  useEffect(() => {
    const h = history.current;
    if (h) h.scrollTop = h.scrollHeight;
  }, [log]);
  function save(turns: Turn[]) {
    append(turns);
    try {
      if (turns.length) sessionStorage.setItem(key, JSON.stringify(turns));
      else sessionStorage.removeItem(key);
    } catch {}
    update("");
    input.current?.focus();
  }
  function ask(q: string) {
    const question = q.trim();
    if (!question) return;
    const current = location.pathname.match(/\/projects\/([^/]+)/)?.[1];
    const reply = chat(question, last?.topic || (!last ? current : undefined));
    save([...log.slice(-11), { question, id: Date.now(), ...reply }]);
  }
  return (
    <section className="chat">
      <div className="chatHeading">
        <img src={sitePath("/avatar.webp")} alt="" />
        <div>
          <h3>Ask Santosh AI</h3>
          <span>SRD · {meaning}</span>
        </div>
      </div>
      <div
        className="history"
        role="log"
        aria-label="Chat messages"
        ref={history}
        aria-live="polite"
      >
        <div className="hello">
          <small>SRD</small>
          <p>
            Namaskar! I can walk you through Santosh’s work. Ask about a
            project, then try “What tools did he use?”
          </p>
        </div>
        {log.map((a) => (
          <article key={a.id}>
            <div className="question">{a.question}</div>
            <div className="response">
              <small>SRD</small>
              <p>{a.text}</p>
              <div className="replyActions">
                {a.url && (
                  <a href={sitePath(a.url)} target="_blank" rel="noreferrer">
                    {a.label} ↗
                  </a>
                )}
                <Voice text={a.text} />
              </div>
              <aside className="explain">
                SRD uses project names, the current topic and a small local
                classifier to select a reply. Other questions use a ranked
                search of portfolio notes.
              </aside>
            </div>
          </article>
        ))}
      </div>
      <div className="chips prompts">
        {(last?.suggestions || defaults)
          .filter((q) => q !== last?.question)
          .map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        {last?.suggestions && !last.suggestions.includes("Certifications") && (
          <button onClick={() => ask("Certifications")}>Certifications</button>
        )}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(query);
        }}
      >
        <input
          ref={input}
          aria-label="Ask SRD"
          value={query}
          maxLength={300}
          onChange={(e) => update(e.target.value)}
          placeholder={
            last?.topic ? "Ask a follow-up…" : "Ask SRD about Santosh…"
          }
        />
        <button disabled={!query.trim()} aria-label="Send question">
          <Send size={18} />
        </button>
      </form>
      <div className="chatFoot">
        <span>Local answers · Last 12 turns in this tab</span>
        <button disabled={!log.length} onClick={() => save([])}>
          New chat
        </button>
      </div>
    </section>
  );
}
function ambience() {
  const context = new AudioContext();
  function phrase() {
    const now = context.currentTime;
    [293.66, 329.63, 392, 440, 392, 329.63, 293.66].forEach((hz, i) => {
      const osc = context.createOscillator(),
        gain = context.createGain(),
        start = now + i * 1.35;
      osc.frequency.setValueAtTime(hz * 0.98, start);
      osc.frequency.exponentialRampToValueAtTime(hz, start + 0.18);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.035, start + 0.24);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.9);
      osc.connect(gain).connect(context.destination);
      osc.start(start);
      osc.stop(start + 2);
    });
  }
  phrase();
  const t = setInterval(phrase, 13000);
  return () => {
    clearInterval(t);
    void context.close();
  };
}
export default function Experience({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mode, setMode] = useState(""),
    [lang, language] = useState("en"),
    [dark, theme] = useState(false),
    [filter, search] = useState(""),
    [music, sound] = useState(false),
    [insight, inspect] = useState(false);
  const box = useRef<HTMLDialogElement>(null),
    stop = useRef<null | (() => void)>(null);
  useEffect(() => {
    window.speechSynthesis?.getVoices();
  }, []);
  function open(m: string) {
    search("");
    setMode(m);
    box.current?.showModal();
  }
  useEffect(() => {
    language(localStorage.getItem("language") || "en");
    inspect(localStorage.getItem("insight") === "yes");
    theme(localStorage.getItem("theme") === "night");
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open("menu");
      }
    }
    function scroll() {
      document.documentElement.style.setProperty(
        "--turn",
        window.scrollY * 0.18 + "deg",
      );
    }
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
      stop.current?.();
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("night", dark);
  }, [dark]);
  useEffect(() => {
    document.documentElement.classList.toggle("insight", insight);
  }, [insight]);
  return (
    <Locale.Provider value={lang}>
      {children}
      <div className="dock">
        <button
          aria-label="Explore and settings"
          title="Explore · Ctrl K"
          onClick={() => open("menu")}
        >
          <Compass size={20} />
          <kbd>Ctrl K</kbd>
        </button>
        <button onClick={() => open("ai")} aria-label="Ask Santosh AI (SRD)">
          <Sparkles size={16} /> Ask SRD
        </button>
      </div>
      <dialog
        ref={box}
        className={mode === "ai" ? "chatDialog" : ""}
        aria-label={mode === "ai" ? "Ask Santosh AI" : "Portfolio tools"}
        onClose={() => setMode("")}
      >
        <button
          className="close"
          aria-label="Close"
          onClick={() => box.current?.close()}
        >
          <X />
        </button>
        {mode === "ai" ? (
          <Assistant />
        ) : mode === "menu" ? (
          <>
            <small>Explore / Ctrl K</small>
            <h3>Find your way</h3>
            <input
              autoFocus
              placeholder="Find a section"
              aria-label="Find a section"
              value={filter}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") box.current?.querySelector("a")?.click();
              }}
            />
            <div className="chips">
              {links
                .filter(([name]) =>
                  name.toLowerCase().includes(filter.toLowerCase()),
                )
                .map(([name, href]) => (
                  <a
                    href={sitePath(href)}
                    key={name}
                    onClick={() => box.current?.close()}
                  >
                    {name}
                  </a>
                ))}
            </div>
            <SpeechSettings />
            <small>Navigation, welcome &amp; profile language</small>
            <div className="chips">
              {["English", "हिन्दी", "ଓଡ଼ିଆ"].map((l, i) => {
                const code = ["en", "hi", "or"][i];
                return (
                  <button
                    key={l}
                    aria-pressed={lang === code}
                    onClick={() => {
                      language(code);
                      localStorage.setItem("language", code);
                    }}
                  >
                    {l}
                  </button>
                );
              })}
            </div>
            <div className="chips">
              <button
                onClick={() => {
                  theme(!dark);
                  localStorage.setItem("theme", dark ? "day" : "night");
                }}
              >
                {dark ? <Sun /> : <Moon />}
                {dark ? "Day" : "Night"}
              </button>
              <button
                aria-pressed={insight}
                onClick={() => {
                  inspect(!insight);
                  localStorage.setItem("insight", insight ? "no" : "yes");
                }}
              >
                AI transparency {insight ? "on" : "off"}
              </button>
              <button
                onClick={() => {
                  if (music) stop.current?.();
                  else stop.current = ambience();
                  sound(!music);
                }}
              >
                <Music />
                {music ? "Stop music" : "Play ambience"}
              </button>
            </div>
          </>
        ) : null}
      </dialog>
    </Locale.Provider>
  );
}
