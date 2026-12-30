"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, Square } from "lucide-react";

const accents = {
  "en-IN": "India",
  "en-US": "US",
  "en-GB": "UK",
};
type Accent = keyof typeof accents;
const accentKey = "portfolio.englishAccent";
function accent(): Accent {
  const value = localStorage.getItem(accentKey);
  return value === "en-IN" || value === "en-GB" ? value : "en-US";
}
function voiceKey(lang: Accent) {
  return lang === "en-IN"
    ? "portfolio.indianEnglish"
    : "portfolio.voice." + lang;
}
function matches(list: SpeechSynthesisVoice[], lang: Accent) {
  return list.filter(
    (v) => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase(),
  );
}
function preferred(list: SpeechSynthesisVoice[], lang: Accent) {
  const name = localStorage.getItem(voiceKey(lang));
  return (
    list.find((v) => v.name === name) ||
    list.find((v) => v.localService && /\bRavi\b/i.test(v.name)) ||
    list.find((v) => v.localService) ||
    list[0]
  );
}

// Speech synthesis is shared across every button, including between sentences.
let stopActive: (() => void) | undefined;
export function SpeechSettings() {
  const [list, setList] = useState<SpeechSynthesisVoice[]>([]);
  const [lang, setLang] = useState<Accent>("en-US");
  const [selected, choose] = useState("");
  useEffect(() => {
    const refresh = () => {
      const available = window.speechSynthesis?.getVoices() || [];
      const region = accent();
      setLang(region);
      setList(available);
      choose(preferred(matches(available, region), region)?.name || "");
    };
    refresh();
    window.speechSynthesis?.addEventListener("voiceschanged", refresh);
    return () =>
      window.speechSynthesis?.removeEventListener("voiceschanged", refresh);
  }, []);
  const options = matches(list, lang);
  return (
    <>
      <small>English narration</small>
      <div className="chips" role="group" aria-label="English accent">
        {(Object.keys(accents) as Accent[]).map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={lang === code}
            onClick={() => {
              stopActive?.();
              localStorage.setItem(accentKey, code);
              setLang(code);
              choose(preferred(matches(list, code), code)?.name || "");
            }}
          >
            {accents[code]}
          </button>
        ))}
      </div>
      {options.length ? (
        <div
          className="chips"
          role="group"
          aria-label={accents[lang] + " English voices"}
        >
          {options.map((v) => (
            <button
              type="button"
              key={v.voiceURI}
              aria-pressed={selected === v.name}
              onClick={() => {
                stopActive?.();
                localStorage.setItem(voiceKey(lang), v.name);
                choose(v.name);
              }}
            >
              {v.name.split(" - ")[0]}
              {!v.localService && " (online)"}
            </button>
          ))}
        </div>
      ) : (
        <p role="status">
          No English ({accents[lang]}) voice listed. Your browser may use its
          default accent. Install a matching speech voice for this accent.
        </p>
      )}
    </>
  );
}

function spokenWords(sentence: string) {
  return sentence
    .replace(/\bResearchForge\b/g, "Research Forge")
    .replace(/\bCordonPlane\b/g, "Cordon Plane")
    .replace(/\bFastAPI\b/g, "Fast A P I")
    .replace(
      /\b(AI|SRD|ML|MCP|CNN|ELM|API|LLM|SVM|CT|MRI|RLS|AWS|SQL|LSTM)\b/g,
      (word) => word.split("").join(" "),
    )
    .replace(/\s[·→]\s/g, ", ")
    .replace(/\s\+\s/g, " plus ")
    .replace(/\s\/\s/g, ", ")
    .replace(/%/g, " percent");
}

export function Voice({ text }: { text: string }) {
  const [state, set] = useState("Listen");
  const cleanup = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => cleanup.current?.(), [text]);
  function play() {
    if (cleanup.current) {
      cleanup.current();
      return;
    }
    const synth = window.speechSynthesis;
    if (!synth) {
      set("Voice unavailable");
      return;
    }
    stopActive?.();
    const lines = text
      .trim()
      .split(/(?<=[.!?])\s+|\n+/)
      .filter(Boolean);
    let timer: number | undefined;
    let current: SpeechSynthesisUtterance | undefined;
    let active = true;
    let started = false;
    function finish(status = "Listen") {
      if (!active) return;
      active = false;
      window.clearTimeout(timer);
      synth.removeEventListener("voiceschanged", begin);
      if (current) {
        current.onend = null;
        current.onerror = null;
        synth.cancel();
      }
      cleanup.current = undefined;
      stopActive = undefined;
      set(status);
    }
    function begin() {
      if (started || !active) return;
      started = true;
      window.clearTimeout(timer);
      synth.removeEventListener("voiceschanged", begin);
      const lang = accent();
      const voice = preferred(matches(synth.getVoices(), lang), lang);
      function speak(index: number) {
        if (!active) return;
        const line = lines[index];
        if (!line) {
          finish();
          return;
        }
        const question = line.endsWith("?");
        const emphasis =
          /^(A model learns|An engineer learns|These days|Take a look)/.test(
            line,
          );
        const phrase = new SpeechSynthesisUtterance(spokenWords(line));
        current = phrase;
        phrase.lang = lang;
        if (voice) phrase.voice = voice;
        phrase.rate = emphasis
          ? 0.91
          : question
            ? 0.94
            : line.length > 70
              ? 0.98
              : 0.96;
        phrase.pitch = question ? 1.04 : line.endsWith("!") ? 1.05 : 1;
        phrase.onend = () => {
          if (!active || current !== phrase) return;
          current = undefined;
          if (index === lines.length - 1) {
            finish();
            return;
          }
          const pause = question
            ? 360
            : emphasis
              ? 310
              : line.endsWith("!")
                ? 200
                : 220;
          timer = window.setTimeout(() => speak(index + 1), pause);
        };
        phrase.onerror = (e) => {
          if (current === phrase)
            finish(
              ["interrupted", "canceled"].includes(e.error)
                ? "Listen"
                : "Retry voice",
            );
        };
        synth.speak(phrase);
      }
      speak(0);
    }
    set("Stop");
    cleanup.current = stopActive = () => finish();
    if (synth.getVoices().length) begin();
    else {
      synth.addEventListener("voiceschanged", begin);
      timer = window.setTimeout(begin, 550);
    }
  }
  return (
    <button
      type="button"
      className="voice"
      title="Choose an English accent in Explore and settings"
      onClick={play}
    >
      {state === "Stop" ? <Square size={16} /> : <Volume2 size={18} />}
      {state}
    </button>
  );
}
