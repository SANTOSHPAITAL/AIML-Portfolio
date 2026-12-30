"use client";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useRef, useState, useEffect } from "react";
const names = ["Neural flux", "Attention", "Latent space"];
const { sin, cos, PI } = Math;
const tau = PI * 2;
export default function Field() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [index, select] = useState(0);
  const [paused, pause] = useState(false);
  const time = useRef(0);
  useEffect(() => {
    pause(
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
        location.search.includes("view=index"),
    );
  }, []);
  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let frame = 0,
      last = 0,
      x = 0,
      y = 0,
      dx = 0,
      dy = 0,
      seed = 42;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const dust = Array.from({ length: 2600 }, () => [
      random() * tau,
      random() ** 1.7 * 420 + 132,
      random(),
      random(),
    ]);
    function move(e: PointerEvent) {
      const r = canvas.getBoundingClientRect();
      dx = (e.clientX - r.left) / r.width - 0.5;
      dy = (e.clientY - r.top) / r.height - 0.5;
    }
    function resize() {
      canvas.width = canvas.height = Math.min(
        1600,
        canvas.clientWidth * devicePixelRatio,
      );
      c.setTransform(
        canvas.width / 900,
        0,
        0,
        canvas.height / 900,
        canvas.width / 2,
        canvas.height / 2,
      );
      render();
    }
    function render() {
      const t = time.current;
      x += (dx - x) * 0.06;
      y += (dy - y) * 0.06;
      c.clearRect(-450, -450, 900, 900);
      c.save();
      c.globalCompositeOperation = "lighter";
      c.translate(x * 40, y * 32);
      c.rotate(-0.41 + 0.12 * sin(t * 0.35) + x * 0.3);
      for (const [a, r, z, w] of dust) {
        const theta = a + t * (z - 0.45) * 0.09;
        c.fillStyle = z > 0.6 ? "#ffec94" : "#ffae63";
        c.globalAlpha =
          (0.12 + 0.6 * w) *
          Math.min(1, (560 - r) / 220) *
          (0.7 + 0.3 * sin(t + a * 7));
        const s = 0.5 + w * w * 2;
        c.fillRect(cos(theta) * r, sin(theta) * r * 0.92, s, s);
      }
      // Thin orbital paths and moving pulses
      for (let i = 0; i < 4; i++) {
        c.save();
        c.rotate(i * 0.87 + t * 0.032);
        c.globalAlpha = 0.27;
        c.strokeStyle = "#dd9d65";
        c.lineWidth = 0.75;
        c.beginPath();
        c.ellipse(0, 0, 382 - i * 9, 166 + i * 48, 0, 0, tau);
        c.stroke();
        const a = t * 0.23 + i * 2;
        c.translate(cos(a) * (382 - i * 9), sin(a) * (166 + i * 48));
        c.shadowColor = "#ff9340";
        c.shadowBlur = 15;
        c.globalAlpha = 1;
        c.fillStyle = "#fff8cc";
        c.beginPath();
        c.arc(0, 0, 3, 0, tau);
        c.fill();
        c.restore();
      }
      const grad = c.createLinearGradient(-175, -300, 165, 285);
      [
        "#dc3616",
        "#fc6816",
        "#ffba42",
        "#ea4b23",
        "#b22156",
        "#f79520",
      ].forEach((v, i) => grad.addColorStop(i / 5, v));
      c.strokeStyle = c.fillStyle = grad;
      const tilt = 0.46 + 0.25 * sin(t * 0.55) + y * 0.65;
      const ct = cos(tilt),
        st = sin(tilt);
      const n = canvas.clientWidth < 570 ? 96 : 158;
      const steps = 360;
      for (let j = 0; j < n; j++) {
        const v = (j / n) * tau + t * 0.16;
        const scatter = j % 7 === 0;
        c.beginPath();
        c.globalAlpha = scatter ? 0.48 : 0.27;
        for (let i = 0; i <= steps; i++) {
          const u = (i / steps) * tau;
          let b = v + 2 * u + 0.55 * sin(3 * u + t * 0.6);
          let R = 199 + 37 * sin(3 * u + t * 0.44) + 16 * cos(2 * u - t * 0.42);
          let tube = 86 + 30 * sin(2 * u + t * 0.54 + 1) + 11 * cos(5 * u + t);
          let h = 89 * cos(3 * u + t * 0.44);
          if (index === 1) {
            R = 174 + 78 * cos(2 * u);
            tube = 62;
            h = 144 * sin(2 * u);
            b = v + 3 * u;
          }
          if (index === 2) {
            R = 138;
            tube = 145 + 18 * cos(u * 5 + t);
            h = 16 * sin(6 * u + t);
            b = v + u;
          }
          if (scatter) tube += 32 * sin(j * 3 + u * 4 + t);
          const radius = R + tube * cos(b);
          const z = h + tube * sin(b);
          const p = radius * cos(u),
            q = radius * sin(u);
          const depth = q * st + z * ct;
          const scale = 990 / (1050 - depth);
          const X = p * scale,
            Y = (q * ct - z * st) * scale;
          if (i === 0) c.moveTo(X, Y);
          else c.lineTo(X, Y);
          if ((i + j) % 2 === 0) {
            const size =
              (scatter ? 2.4 : 1.45) *
              scale *
              (1 + 0.45 * sin(9 * u - 2 * t + j));
            c.fillRect(X, Y, size, size);
          }
        }
        c.globalAlpha = scatter ? 0.08 : 0.105 + 0.096 * cos(4 * v + t);
        c.lineWidth = j % 11 === 0 ? 1.45 : 0.68;
        c.stroke();
      }
      c.restore();
    }
    function tick(now: number) {
      if (now - last > 30 && canvas.getBoundingClientRect().bottom > 0) {
        time.current += Math.min(60, now - last) / 1000;
        last = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (!paused) frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [paused, index]);
  return (
    <>
      <div className="field" data-paused={paused}>
        <canvas
          key={index}
          ref={ref}
          aria-label={names[index] + " particle sculpture"}
        />
      </div>
      <div className="controls">
        <button
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        <span aria-live="polite">
          <b>0{index + 1}</b> {names[index]}
        </span>
        <button
          aria-label="Previous sculpture"
          onClick={() => select((index + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <button
          aria-label="Next sculpture"
          onClick={() => select((index + 1) % 3)}
        >
          <ChevronRight />
        </button>
      </div>
    </>
  );
}
