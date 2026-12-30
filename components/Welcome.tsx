"use client";
import { sitePath } from "../lib/sitePath";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
const greetings = [
  ["or", "ନମସ୍କାର", "Odia"],
  ["en", "Hello", "English"],
  ["hi", "नमस्ते", "Hindi"],
  ["es", "¡Hola!", "Spanish"],
  ["fr", "Bonjour", "French"],
  ["it", "Ciao", "Italian"],
  ["de", "Hallo", "German"],
  ["pt", "Olá", "Portuguese"],
];
export default function Welcome() {
  const [index, show] = useState(0);
  const [playing, set] = useState(false);
  useEffect(
    () => set(!matchMedia("(prefers-reduced-motion: reduce)").matches),
    [],
  );
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => show((i) => (i + 1) % greetings.length),
      3500,
    );
    return () => clearInterval(timer);
  }, [playing]);
  const [lang, text, label] = greetings[index];
  return (
    <div
      className="welcome"
      data-playing={playing}
      onPointerMove={(e) => {
        if (!playing || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--lean",
          ((e.clientX - r.left) / r.width - 0.5) * 7 + "deg",
        );
      }}
      onPointerLeave={(e) =>
        e.currentTarget.style.setProperty("--lean", "0deg")
      }
    >
      <div className="wheel" />
      <img
        src={sitePath("/avatar.webp")}
        fetchPriority="high"
        alt="Illustrated engineer waving in a terracotta kurta with a laptop"
      />
      <div className="speech">
        <button
          aria-label={"Next greeting, currently " + label}
          onClick={() => {
            set(false);
            show((index + 1) % greetings.length);
          }}
        >
          <strong lang={lang} key={lang}>
            {text}
          </strong>
          <span>{label}</span>
        </button>
        <button
          aria-label={playing ? "Pause greetings" : "Play greetings"}
          onClick={() => set(!playing)}
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
        </button>
      </div>
      <svg
        className="rays"
        viewBox="0 0 70 70"
        fill="none"
        stroke="#bd4a21"
        strokeWidth="4"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M9 26L22 5M23 38L53 23M29 54L49 56" />
      </svg>
    </div>
  );
}
