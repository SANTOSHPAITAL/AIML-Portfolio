"use client";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Local } from "./Experience";
const labels = [
  ["होम", "ମୂଳପୃଷ୍ଠା"],
  ["परिचय", "ପରିଚୟ"],
  ["परियोजनाएँ", "ପ୍ରକଳ୍ପ"],
  ["शोध", "ଗବେଷଣା"],
  ["एआई लैब", "ଏଆଇ ଲ୍ୟାବ୍"],
  ["खोजें", "ଅନ୍ୱେଷଣ"],
  ["भर्ती", "ନିଯୁକ୍ତି"],
];
import { useState } from "react";
import { usePathname } from "next/navigation";
const routes = [
  ["Home", "/"],
  ["Introduction", "/introduction/"],
  ["Projects", "/#projects"],
  ["Research", "/research/"],
  ["AI Lab", "/lab/"],
  ["Explore", "/#explore"],
  ["Recruiters", "/recruiter/"],
];
export default function Header() {
  const [open, toggle] = useState(false);
  const path = usePathname();
  return (
    <header>
      <div className="wrap bar">
        <a href="/" aria-label="Santosh Kumar Paital home">
          <img src="/mark.svg" width="60" height="40" alt="" />
        </a>
        <nav className={open ? "show" : ""}>
          {routes.map(([title, url], i) => (
            <a
              key={title}
              href={url}
              onClick={() => toggle(false)}
              aria-current={
                path.replace(/\/$/, "") === url.replace(/\/$/, "")
                  ? "page"
                  : undefined
              }
            >
              <Local hi={labels[i][0]} or={labels[i][1]}>
                {title}
              </Local>
            </a>
          ))}
        </nav>
        <a className="contact" href="/#contact" onClick={() => toggle(false)}>
          <Local hi="संपर्क" or="ଯୋଗାଯୋଗ">
            Let's talk
          </Local>{" "}
          <ArrowUpRight size={17} />
        </a>
        <button
          className="menu"
          onClick={() => toggle(!open)}
          aria-label="Navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
