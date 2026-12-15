"use client";

import * as React from "react";

const FRONT_URL = "/assets/2way/front.png?v=3";
const BACK_URL = "/assets/2way/back.png?v=3";

type Lobe = { a: number; dist: number; r: number };
type Stamp = { x: number; y: number; t: number; lobes: Lobe[] };

const SCOPED_CSS = `
.pr-wrap {
  --bg: #fdeef3;
  --bg-2: #fbe3eb;
  --ink: #141114;
  --muted: #7a6870;
  --ghost: #d6c3ca;
  --accent: #ff7fab;
  --accent-ink: #ffffff;
  --gutter: clamp(16px, 2.4vw, 32px);
  position: relative;
  width: 100%;
  font-family: "Inter Tight", system-ui, -apple-system, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  color: var(--ink);
  background: var(--bg);
}
.pr-nav {
  position: absolute;
  inset: 0 0 auto 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--gutter);
}
.pr-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ink);
  font-weight: 500;
  font-size: 15px;
  letter-spacing: -0.01em;
}
.pr-brand-mark {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: var(--accent);
  display: grid;
  place-items: center;
}
.pr-brand-mark svg {
  width: 18px;
  height: 18px;
}
.pr-links {
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 28px);
}
.pr-links a {
  color: var(--muted);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}
.pr-links a:hover {
  color: var(--ink);
}
.pr-links .pr-cta {
  background: var(--accent);
  color: var(--accent-ink);
  font-weight: 500;
  padding: 10px 18px;
  border-radius: 10px;
  display: inline-flex;
  gap: 6px;
  align-items: center;
  transition: transform 0.2s, background 0.2s;
}
.pr-links .pr-cta:hover {
  color: #fff;
  background: #ff6a9c;
  transform: translateY(-1px);
}
.pr-hero {
  position: relative;
  height: 100vh;
  height: 100svh;
  min-height: 560px;
  overflow: hidden;
  touch-action: pan-y;
  cursor: none;
  background:
    radial-gradient(60% 55% at 50% 45%, #fff6f9 0%, rgba(255, 246, 249, 0) 70%),
    linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%);
}
.pr-marquees {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  transform: translateY(-58%);
  z-index: 1;
  pointer-events: none;
  user-select: none;
  display: flex;
  flex-direction: column;
  gap: clamp(4px, 1.2vw, 18px);
}
.pr-row {
  display: flex;
  width: max-content;
  white-space: nowrap;
  will-change: transform;
}
.pr-row span {
  font-size: clamp(54px, 9.6vw, 168px);
  line-height: 1;
  letter-spacing: -0.035em;
  text-transform: uppercase;
  padding-right: 0.3em;
}
.pr-row.ghost span {
  color: var(--ghost);
  font-weight: 400;
}
.pr-row.solid span {
  color: var(--ink);
  font-weight: 500;
}
.pr-row.ghost {
  animation: prSlideL 38s linear infinite;
}
.pr-row.solid {
  animation: prSlideR 32s linear infinite;
}
@keyframes prSlideL {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes prSlideR {
  from { transform: translateX(-50%); }
  to { transform: translateX(0); }
}
.pr-figure {
  position: absolute;
  left: 50%;
  bottom: 0;
  z-index: 2;
  height: min(92svh, 95vw);
  aspect-ratio: 2117 / 2016;
  transform: translateX(-50%);
  pointer-events: none;
}
.pr-figure img,
.pr-figure canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  display: block;
}
.pr-figure img {
  opacity: 1;
  transition: opacity 0.4s ease;
}
.pr-figure:has(canvas.ready) img {
  opacity: 0;
}
.pr-figure canvas {
  opacity: 0;
  transition: opacity 0.8s ease;
}
.pr-figure canvas.ready {
  opacity: 1;
}
.pr-cursor {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 40;
  pointer-events: none;
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  transition: opacity 0.25s, width 0.2s, height 0.2s;
}
.pr-cursor.on {
  opacity: 1;
}
.pr-hint {
  position: absolute;
  left: var(--gutter);
  bottom: var(--gutter);
  z-index: 3;
  font-size: 13px;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 8px;
}
.pr-hint i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
}
.pr-tag {
  position: absolute;
  right: var(--gutter);
  bottom: var(--gutter);
  z-index: 3;
  font-size: 12px;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 8px 12px;
  border-radius: 999px;
}
.pr-side {
  position: absolute;
  bottom: clamp(64px, 12vh, 130px);
  z-index: 3;
  max-width: min(260px, 22vw);
  font-size: clamp(13px, 1.05vw, 15px);
  line-height: 1.55;
  color: var(--ink);
  pointer-events: none;
}
.pr-side-left {
  left: var(--gutter);
  text-align: left;
}
.pr-side-right {
  right: var(--gutter);
  text-align: right;
}
@media (max-width: 720px) {
  .pr-hero { cursor: auto; }
  .pr-marquees { transform: translateY(-62%); }
  .pr-figure { height: auto; width: min(96vw, 60svh); }
  .pr-side {
    max-width: 44vw;
    bottom: 64px;
    font-size: 12px;
    background: rgba(253, 238, 243, 0.72);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    padding: 8px 10px;
    border-radius: 12px;
  }
  .pr-hint {
    left: 50%;
    transform: translateX(-50%);
    bottom: 18px;
    background: rgba(255, 255, 255, 0.75);
    padding: 8px 12px;
    border-radius: 999px;
    color: var(--ink);
    white-space: nowrap;
  }
}
@media (hover: none) {
  .pr-cursor { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .pr-row { animation-duration: 120s; }
}
`;

export function PinkRiderSection() {
  const heroRef = React.useRef<HTMLElement | null>(null);
  const figureRef = React.useRef<HTMLDivElement | null>(null);
  const frontRef = React.useRef<HTMLImageElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const cursorRef = React.useRef<HTMLDivElement | null>(null);
  const [isCoarse, setIsCoarse] = React.useState(false);

  React.useEffect(() => {
    const hero = heroRef.current;
    const figure = figureRef.current;
    const front = frontRef.current;
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!hero || !figure || !front || !canvas || !cursor) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d");
    const buf = document.createElement("canvas");
    const bctx = buf.getContext("2d");
    if (!mctx || !bctx) return;

    const touchMQ = window.matchMedia("(hover: none), (pointer: coarse)");
    let coarse = touchMQ.matches;
    setIsCoarse(coarse);
    const syncTouch = () => {
      coarse = touchMQ.matches;
      setIsCoarse(coarse);
    };
    touchMQ.addEventListener("change", syncTouch);

    let frontReady = Boolean(front.complete && front.naturalWidth);
    let backReady = false;
    if (frontReady) canvas.classList.add("ready");
    const onFrontLoad = () => {
      frontReady = true;
      canvas.classList.add("ready");
    };
    if (!frontReady) front.addEventListener("load", onFrontLoad);

    const back = new Image();
    back.onload = () => {
      backReady = true;
    };
    back.src = BACK_URL;

    let W = 1;
    let H = 1;
    let dpr = 1;
    const resize = () => {
      const r = figure.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      const pw = Math.round(W * dpr);
      const ph = Math.round(H * dpr);
      canvas.width = mask.width = buf.width = pw;
      canvas.height = mask.height = buf.height = ph;
    };
    resize();
    window.addEventListener("resize", resize);

    const LIFE = 1100;
    let stamps: Stamp[] = [];
    let last: { x: number; y: number } | null = null;
    let lastMove = performance.now();
    let autoT = 0;
    let autoLast: { x: number; y: number } | null = null;

    const addStamp = (x: number, y: number, now: number) => {
      const base = Math.max(W, 260) * (coarse ? 0.15 : 0.12);
      const n = 3 + Math.floor(Math.random() * 3);
      const lobes: Lobe[] = [];
      for (let i = 0; i < n; i++) {
        lobes.push({
          a: Math.random() * Math.PI * 2,
          dist: Math.random() * base * 0.45,
          r: base * (0.45 + Math.random() * 0.55),
        });
      }
      stamps.push({ x, y, t: now, lobes });
    };

    const pointerTo = (clientX: number, clientY: number, now: number) => {
      const r = figure.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const dist = Math.hypot(dx, dy);
        const step = Math.max(W, 260) * 0.04;
        const count = Math.min(40, Math.floor(dist / step));
        for (let i = 1; i <= count; i++) {
          const t = i / (count + 1);
          addStamp(last.x + dx * t, last.y + dy * t, now);
        }
      }
      addStamp(x, y, now);
      last = { x, y };
      lastMove = now;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      pointerTo(e.clientX, e.clientY, now);
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      cursor.classList.add("on");
    };
    const onPointerLeave = () => {
      last = null;
      cursor.classList.remove("on");
    };
    const onPointerDown = (e: PointerEvent) => {
      pointerTo(e.clientX, e.clientY, performance.now());
    };

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);
    hero.addEventListener("pointerdown", onPointerDown);

    const drawCover = (c: CanvasRenderingContext2D, img: HTMLImageElement) => {
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;
      const cw = canvas.width;
      const ch = canvas.height;
      const s = Math.min(cw / iw, ch / ih);
      const dw = iw * s;
      const dh = ih * s;
      const dx = (cw - dw) / 2;
      const dy = ch - dh;
      c.drawImage(img, dx, dy, dw, dh);
    };

    let raf = 0;
    const render = (now: number) => {
      if (coarse && now - lastMove > 2500) {
        autoT += 0.016;
        const ax = W * (0.5 + Math.sin(autoT * 1.3) * 0.28);
        const ay = H * (0.32 + Math.sin(autoT * 0.9 + 1) * 0.22);
        if (!autoLast || Math.hypot(ax - autoLast.x, ay - autoLast.y) > W * 0.02) {
          addStamp(ax, ay, now);
          autoLast = { x: ax, y: ay };
        }
      }

      stamps = stamps.filter((s) => now - s.t < LIFE);

      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mctx.clearRect(0, 0, W, H);
      mctx.fillStyle = "#000";
      for (const s of stamps) {
        const k = 1 - (now - s.t) / LIFE;
        const scale = k < 0.75 ? k / 0.75 : 1;
        const rScale = Math.pow(Math.max(0, scale), 0.8);
        for (const l of s.lobes) {
          const lx = s.x + Math.cos(l.a) * l.dist * scale;
          const ly = s.y + Math.sin(l.a) * l.dist * scale;
          mctx.beginPath();
          mctx.arc(lx, ly, l.r * rScale, 0, Math.PI * 2);
          mctx.fill();
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (frontReady) drawCover(ctx, front);

      if (stamps.length > 0) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.drawImage(mask, 0, 0);
        ctx.globalCompositeOperation = "source-over";
        if (backReady) {
          bctx.setTransform(1, 0, 0, 1, 0, 0);
          bctx.globalCompositeOperation = "source-over";
          bctx.clearRect(0, 0, buf.width, buf.height);
          bctx.drawImage(mask, 0, 0);
          bctx.globalCompositeOperation = "source-in";
          drawCover(bctx, back);
          bctx.globalCompositeOperation = "source-over";
          ctx.drawImage(buf, 0, 0);
        }
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      touchMQ.removeEventListener("change", syncTouch);
      front.removeEventListener("load", onFrontLoad);
      window.removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      hero.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <div className="pr-wrap">
      <style>{SCOPED_CSS}</style>

      <section
        ref={heroRef}
        className="pr-hero"
        aria-label="Hover to reveal"
      >
        <div className="pr-marquees" aria-hidden="true">
          <div className="pr-row ghost">
            <span>A LITTLE CURIOSITY.</span>
            <span>A LITTLE CURIOSITY.</span>
            <span>A LITTLE CURIOSITY.</span>
            <span>A LITTLE CURIOSITY.</span>
          </div>
          <div className="pr-row solid">
            <span>A LOT OF IMAGINATION.</span>
            <span>A LOT OF IMAGINATION.</span>
            <span>A LOT OF IMAGINATION.</span>
            <span>A LOT OF IMAGINATION.</span>
          </div>
        </div>

        <p className="pr-side pr-side-left">
          I&apos;m someone who finds joy in exploring the little things, discovering new ideas, and
          seeing the world through a creative lens.
        </p>

        <p className="pr-side pr-side-right">
          There&apos;s always something new to wonder about, imagine, or create.
        </p>

        <div ref={figureRef} className="pr-figure">
          <img
            ref={frontRef}
            alt="Portrait foreground"
            src={FRONT_URL}
            loading="lazy"
            decoding="async"
          />
          <canvas ref={canvasRef} aria-hidden="true" />
        </div>

        <p className="pr-hint">
          <i />
          <span>{isCoarse ? "Drag to reveal" : "Move your cursor to reveal"}</span>
        </p>
      </section>
      <div ref={cursorRef} className="pr-cursor" />
    </div>
  );
}

export default PinkRiderSection;
