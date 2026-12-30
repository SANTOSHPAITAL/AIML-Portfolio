"use client";
import { sitePath } from "../lib/sitePath";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projects } from "../lib/projects";
import Tools from "./Tools";
import ProjectArt from "./ProjectArt";

const categories = ["All", "Software", "Publications", "Applied ML"];
const order = [
  "cordonplane",
  "researchforge",
  "campus-surveillance",
  "pediatric-stroke",
  "smart-expense-tracker",
  "disease-prediction",
];
const ordered = [...projects].sort(
  (a, b) => order.indexOf(a.slug) - order.indexOf(b.slug),
);
const number = (i: number) => String(i + 1).padStart(2, "0");

export default function Gallery() {
  const [category, select] = useState("All");
  const [index, show] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const shown = ordered.filter(
    (p) => category === "All" || p.group === category,
  );
  const current = shown[index];
  const path = "/projects/" + current.slug + "/";
  const step = (by: number) =>
    show((i) => (i + by + shown.length) % shown.length);
  return (
    <>
      <div className="eyebrow">01 / Engineering &amp; research</div>
      <div className="galleryHead">
        <h2>
          Selected <em>projects</em>
        </h2>
        <div role="group" aria-label="Filter projects" className="filters">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => {
                select(c);
                show(0);
              }}
              aria-pressed={c === category}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery">
        <div
          className="projectIndex"
          aria-label="Project previews"
          role="group"
        >
          {shown.map((p, i) => (
            <button
              type="button"
              className="work"
              key={p.slug}
              aria-pressed={index === i}
              aria-controls="projectPreview"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") show(i);
              }}
              onFocus={() => show(i)}
              onClick={() => show(i)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                e.preventDefault();
                const next =
                  (i + (e.key === "ArrowDown" ? 1 : -1) + shown.length) %
                  shown.length;
                e.currentTarget.parentElement
                  ?.querySelectorAll("button")
                  [next]?.focus();
              }}
            >
              <span className="projectNo">{number(i)}</span>
              <span className="workName">
                {p.title}
                <span>{p.tag}</span>
              </span>
              <ArrowRight size={19} aria-hidden="true" />
            </button>
          ))}
          {shown.length < 4 && (
            <p className="indexHint">
              {shown.length} {shown.length === 1 ? "project" : "projects"} in{" "}
              {category}{" "}
              <button
                onClick={() => {
                  select("All");
                  show(0);
                }}
              >
                Show all →
              </button>
            </p>
          )}
        </div>
        <div className="mobilePager">
          <button
            disabled={shown.length < 2}
            aria-label="Previous project"
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </button>
          <span>
            {number(index)} / {number(shown.length - 1)}
          </span>
          <div>
            {shown.map((p, i) => (
              <button
                key={p.slug}
                aria-label={"Preview " + p.title}
                aria-pressed={index === i}
                onClick={() => show(i)}
              />
            ))}
          </div>
          <button
            disabled={shown.length < 2}
            aria-label="Next project"
            onClick={() => step(1)}
          >
            <ChevronRight />
          </button>
        </div>
        <article
          id="projectPreview"
          aria-live="polite"
          aria-atomic="true"
          onTouchStart={(e) => {
            const point = e.touches[0];
            touch.current =
              e.touches.length === 1
                ? { x: point.clientX, y: point.clientY }
                : null;
          }}
          onTouchEnd={(e) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = e.changedTouches[0].clientX - start.x,
              dy = e.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy))
              step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="previewBody" key={current.slug}>
            <a
              href={sitePath(path)}
              className="artLink"
              aria-label={"Explore " + current.title}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--shiftX",
                  ((e.clientX - r.left) / r.width - 0.5) * 18 + "px",
                );
                e.currentTarget.style.setProperty(
                  "--shiftY",
                  ((e.clientY - r.top) / r.height - 0.5) * 12 + "px",
                );
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.removeProperty("--shiftX");
                e.currentTarget.style.removeProperty("--shiftY");
              }}
            >
              <ProjectArt slug={current.slug} />
            </a>
            <div className="workBody">
              <small>{current.highlight}</small>
              <h3>
                <a href={sitePath(path)}>{current.title}</a>
              </h3>
              <p>{current.summary}</p>
              {current.tools.length ? (
                <Tools label="" items={current.tools} />
              ) : (
                <div className="methodNames">
                  {current.steps.map((s) => (
                    <span key={s}>{s.split(" · ")[0]}</span>
                  ))}
                </div>
              )}
              <div className="workLinks">
                <a href={sitePath(path)}>
                  View project <ArrowRight size={17} />
                </a>
                <a href={current.demo || current.source}>
                  {current.demo
                    ? "Live demo"
                    : current.comparison
                      ? "IEEE record"
                      : current.group === "Publications"
                        ? "Read paper"
                        : "View code"}{" "}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
      <noscript>
        {projects.map((p) => (
          <p key={p.slug}>
            <a href={sitePath("/projects/" + p.slug + "/")}>{p.title} →</a>
          </p>
        ))}
      </noscript>
    </>
  );
}
