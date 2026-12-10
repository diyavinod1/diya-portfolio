"use client";

/*
 * How it works, as a jet taxiing from request to runway, seen from directly
 * above.
 *
 * The section holds the screen while it scrolls. The apron moves under a
 * jet that stays in place: it follows the taxiway line past three numbered
 * marks painted on the ground, each lighting its step in the list, then
 * turns onto the runway, speeds up and lifts off, its shadow falling away
 * behind it. Navigation lights blink at the wing tips. On phones the line
 * runs down the middle; under reduced motion it is one still frame with
 * every step shown.
 */

import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

type Scene = {
  /** Read geometry. Called for every active scene before any write. */
  read?: () => void;
  /** Write styles. Return true to be called again next frame. */
  write: (now: number, dt: number) => boolean;
  /** Told when the scene comes near the viewport or leaves it. */
  onActive?: (active: boolean) => void;
};

type Entry = { scene: Scene; active: boolean };

const entries = new Set<Entry>();

let raf = 0;

let last = 0;

let listening = false;

function tick(now: number) {
  raf = 0;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
  last = now;
  let again = false;
  for (const e of entries) if (e.active) e.scene.read?.();
  for (const e of entries) if (e.active && e.scene.write(now, dt)) again = true;
  if (again) raf = requestAnimationFrame(tick);
  else last = 0;
}

function wake() {
  if (raf) return;
  for (const e of entries) {
    if (e.active) {
      raf = requestAnimationFrame(tick);
      return;
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", wake, { passive: true, capture: true });
  window.addEventListener("resize", wake);
}

/** Registers a scene, active while `el` is within `margin` of the viewport. */
function addScene(el: Element, scene: Scene, margin = "50% 0px"): () => void {
  listen();
  const entry: Entry = { scene, active: false };
  entries.add(entry);
  const io = new IntersectionObserver(
    ([e]) => {
      entry.active = !!e?.isIntersecting;
      scene.onActive?.(entry.active);
      if (entry.active) wake();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    entries.delete(entry);
  };
}

/* Style writes only when the value changes. */
const cache = new WeakMap<HTMLElement | SVGElement, Record<string, string>>();

function put(el: HTMLElement | SVGElement, prop: string, value: string) {
  let c = cache.get(el);
  if (!c) cache.set(el, (c = {}));
  if (c[prop] === value) return;
  c[prop] = value;
  el.style.setProperty(prop, value);
}

/* Time-based smoothing: the same feel at 60 Hz and 120 Hz. */
function follow(current: number, target: number, dt: number, tau: number) {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 2e-5 ? target : next;
}

const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);

const smooth = (u: number) => u * u * (3 - 2 * u);

type Track = { enter: number; pin: number; all: number; w: number; h: number };

const STEPS: [string, string][] = [
  ["Request", "Send the route."],
  ["Choose", "Choose your aircraft."],
  ["Fly", "Arrive 15 minutes before departure."],
];

const TAXI = {
  ground: 620,
  jetY: 40,
  stations: [118, 214, 310],
  runway: 372,
  lift: [452, 520] as const,
};

function taxiX(y: number, narrow: boolean) {
  const sm = (a: number, b: number) => smooth(clamp((y - a) / (b - a)));
  const base = narrow ? 50 : 63;
  const bend = narrow ? 9 : 8;
  return base - bend * sm(140, 190) + bend * 1.25 * sm(236, 290);
}

/* Where the jet is on the ground for a scroll progress: steady, then
   faster and faster down the runway. */
function taxiY(p: number) {
  return 28 + 500 * (0.76 * p + 0.24 * p * p * p * p);
}

export type TaxiingJetStepsProps = {
  /** Render only the taxiing jet & apron stage without any overlay text. */
  backgroundOnly?: boolean;
  /** External scroll container to drive the taxi progress when used as a background. */
  trackRef?: RefObject<HTMLElement | null>;
};

function Steps({
  still,
  backgroundOnly = false,
  trackRef,
}: {
  still: boolean;
  backgroundOnly?: boolean;
  trackRef?: RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLElement>(null);
  const ground = useRef<HTMLDivElement>(null);
  const jet = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const masks = useAll(ref, "[data-m]");
  const fades = useAll(ref, "[data-f]");
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px), (max-aspect-ratio: 4/5)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const draw = (p: number, w: number, h: number) => {
    if (!ground.current || !jet.current || !shadow.current) return;
    const y = taxiY(p);
    const x = taxiX(y, narrow);
    const dx = ((taxiX(y + 2, narrow) - taxiX(y - 2, narrow)) / 100) * w;
    const dy = (4 / 100) * h;
    const angle = 180 - (Math.atan2(dx, dy) * 180) / Math.PI;
    const up = smooth(clamp((y - TAXI.lift[0]) / (TAXI.lift[1] - TAXI.lift[0])));
    put(
      ground.current,
      "transform",
      `translate3d(0, ${((-(y - TAXI.jetY) / TAXI.ground) * 100).toFixed(3)}%, 0)`,
    );
    const place = `translate3d(${x.toFixed(3)}vw, 0, 0)`;
    put(
      jet.current,
      "transform",
      `${place} translate(-50%, -50%) rotate(${angle.toFixed(2)}deg) scale(${(1 + up * 0.32).toFixed(4)})`,
    );
    const off = h * (0.05 + up * 0.16);
    put(
      shadow.current,
      "transform",
      `${place} translate(-50%, -50%) translate(${(-off * 0.9).toFixed(1)}px, ${(off * 0.8).toFixed(1)}px) rotate(${angle.toFixed(2)}deg) scale(${(1 - up * 0.08).toFixed(4)})`,
    );
    put(shadow.current, "opacity", (0.62 * (1 - up * 0.85)).toFixed(3));
    put(shadow.current, "filter", `blur(${(2 + up * 12).toFixed(1)}px)`);
    if (!backgroundOnly) {
      const active = Math.max(0, TAXI.stations.reduce((n, s) => (y >= s - 6 ? n + 1 : n), 0) - 1);
      items.current.forEach(
        (li, i) => li && li.classList.toggle("is-on", i === active || (narrow ? false : i < active)),
      );
      items.current.forEach((li, i) => li && li.classList.toggle("is-now", i === active));
    }
  };

  useTrack(trackRef ?? ref, still, (t) => {
    if (!backgroundOnly) {
      maskIn(masks(), t.enter, 0.3, 0.62, 0.05);
      fadeIn(fades(), t.enter, 0.45, 0.8, 0.05);
    }
    draw(t.pin, t.w, t.h);
  });

  useEffect(() => {
    const targetEl = trackRef?.current ?? ref.current;
    if (!still || !targetEl) return;
    draw(0.42, targetEl.clientWidth, window.innerHeight);
    if (!backgroundOnly) {
      items.current.forEach((li) => li?.classList.add("is-on"));
    }
  }, [still, narrow, backgroundOnly, trackRef]);

  const at = (y: number) => `${((y / TAXI.ground) * 100).toFixed(4)}%`;
  const line: string[] = [];
  for (let y = 0; y <= TAXI.runway + 4; y += 2) line.push(`${taxiX(y, narrow).toFixed(3)},${y}`);
  const lights: [number, number][] = [];
  for (let y = 8; y < TAXI.runway - 6; y += 22) lights.push([y, taxiX(y, narrow)]);
  const rx = taxiX(TAXI.runway, narrow);

  const stage = (
    <div className="v-stage s-taxi-stage">
      <div className="s-taxi-ground" ref={ground} aria-hidden="true">
        <div
          className="s-taxi-runway"
          style={{
            top: at(TAXI.runway),
            left: `${rx - (narrow ? 34 : 17)}%`,
            right: `${100 - rx - (narrow ? 34 : 17)}%`,
          }}
        >
          <div className="s-taxi-threshold">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} />
            ))}
          </div>
          <span className="s-taxi-designator">27</span>
          <span className="s-taxi-centre" />
        </div>
        <svg
          className="s-taxi-paint"
          viewBox={`0 0 100 ${TAXI.ground}`}
          preserveAspectRatio="none"
        >
          <polyline className="s-taxi-tyres" points={line.join(" ")} />
          <polyline className="s-taxi-line" points={line.join(" ")} />
        </svg>
        {lights.map(([y, x], i) => (
          <Fragment key={i}>
            <span
              className="s-taxi-light"
              style={{ top: at(y), left: `calc(${x}% - ${narrow ? 30 : 13}vmin)` }}
            />
            <span
              className="s-taxi-light"
              style={{ top: at(y), left: `calc(${x}% + ${narrow ? 30 : 13}vmin)` }}
            />
          </Fragment>
        ))}
        {TAXI.stations.map((y, i) => (
          <span
            key={y}
            className="s-taxi-mark"
            style={{ top: at(y), left: `calc(${taxiX(y, narrow)}% + ${narrow ? 6 : 4}vmin)` }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
        ))}
      </div>
      <div className="s-taxi-shade" aria-hidden="true" />
      <div className="s-taxi-jet s-taxi-jet--shadow" ref={shadow} aria-hidden="true">
        <JetTop shadow />
      </div>
      <div className="s-taxi-jet" ref={jet} aria-hidden="true">
        <JetTop />
      </div>
      {!backgroundOnly && (
        <div className="s-taxi-copy">
          <p className="s-label" data-f>
            How it works
          </p>
          <h2 className="s-h3" id="how-title">
            <Mask>From request</Mask>
            <Mask>
              to <em className="accent">runway.</em>
            </Mask>
          </h2>
          <ol className="s-taxi-steps">
            {STEPS.map(([title, text], i) => (
              <li
                key={title}
                ref={(el) => {
                  items.current[i] = el;
                }}
              >
                <h3>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {title}
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );

  if (backgroundOnly) {
    return (
      <section className="v s-taxi s-taxi--bg" ref={ref} aria-hidden="true">
        {stage}
      </section>
    );
  }

  return (
    <section className="v s-taxi" ref={ref} aria-labelledby="how-title">
      {stage}
    </section>
  );
}

/* The jet from directly above (nose up), with its navigation lights:
   red on the left wing tip, green on the right, a red beacon on top
   and white strobes. The shadow is the same silhouette, black. */
function JetTop({ shadow = false }: { shadow?: boolean }) {
  const fillBody = shadow ? "#000000" : "url(#jet-fuselage)";
  const fillWing = shadow ? "#000000" : "url(#jet-wing)";
  const fillEngine = shadow ? "#000000" : "url(#jet-engine)";
  const fillTail = shadow ? "#000000" : "url(#jet-tail)";

  return (
    <>
      <svg
        className="s-jet"
        viewBox="0 0 820 915"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {!shadow && (
          <defs>
            <linearGradient id="jet-fuselage" x1="360" y1="30" x2="460" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#cfd6dd" />
              <stop offset="32%" stopColor="#f8fafc" />
              <stop offset="55%" stopColor="#ffffff" />
              <stop offset="82%" stopColor="#dde3ea" />
              <stop offset="100%" stopColor="#aeb7c2" />
            </linearGradient>
            <linearGradient id="jet-wing" x1="410" y1="310" x2="410" y2="625" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f4f6f8" />
              <stop offset="65%" stopColor="#d9dfe6" />
              <stop offset="100%" stopColor="#b9c2cc" />
            </linearGradient>
            <linearGradient id="jet-engine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9aa4b0" />
              <stop offset="45%" stopColor="#eef2f6" />
              <stop offset="100%" stopColor="#8d97a4" />
            </linearGradient>
            <linearGradient id="jet-tail" x1="410" y1="735" x2="410" y2="890" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#eef2f6" />
              <stop offset="100%" stopColor="#b8c1cc" />
            </linearGradient>
          </defs>
        )}

        {/* Swept main wings (wingtips align with 3.6% / 96.3% X and ~63% Y) */}
        <path
          d="M366 340 L30 572 L29 590 L52 595 L370 502 Z"
          fill={fillWing}
        />
        <path
          d="M454 340 L790 572 L791 590 L768 595 L450 502 Z"
          fill={fillWing}
        />

        {/* Wingtip winglets */}
        <path d="M30 572 L24 592 L36 594 L40 576 Z" fill={shadow ? "#000000" : "#9aa4b0"} />
        <path d="M790 572 L796 592 L784 594 L780 576 Z" fill={shadow ? "#000000" : "#9aa4b0"} />

        {/* Flap / aileron panel lines */}
        {!shadow && (
          <g stroke="#9aa4b0" strokeOpacity="0.45" strokeWidth="1.5">
            <line x1="358" y1="472" x2="88" y2="570" />
            <line x1="462" y1="472" x2="732" y2="570" />
            <line x1="364" y1="395" x2="170" y2="515" />
            <line x1="456" y1="395" x2="650" y2="515" />
          </g>
        )}

        {/* Rear twin engine nacelles */}
        <rect x="334" y="612" width="38" height="118" rx="18" fill={fillEngine} />
        <rect x="448" y="612" width="38" height="118" rx="18" fill={fillEngine} />
        {!shadow && (
          <>
            <path d="M370 645 L390 648 L390 678 L370 676 Z" fill="#b4bec9" />
            <path d="M450 645 L430 648 L430 678 L450 676 Z" fill="#b4bec9" />
            <ellipse cx="353" cy="618" rx="13" ry="6" fill="#1e242b" />
            <ellipse cx="467" cy="618" rx="13" ry="6" fill="#1e242b" />
            <ellipse cx="353" cy="726" rx="11" ry="4" fill="#2a313a" />
            <ellipse cx="467" cy="726" rx="11" ry="4" fill="#2a313a" />
          </>
        )}

        {/* Horizontal T-tail stabilizer */}
        <path
          d="M396 752 L248 854 L250 872 L398 836 L422 836 L570 872 L572 854 L424 752 Z"
          fill={fillTail}
        />

        {/* Fuselage */}
        <path
          d="M410 34 C432 34 452 104 455 182 L456 598 C455 690 436 785 416 864 L410 882 L404 864 C384 785 365 690 364 598 L365 182 C368 104 388 34 410 34 Z"
          fill={fillBody}
        />

        {/* Vertical tail fin ridge */}
        <path
          d="M410 715 L418 758 L415 884 L410 894 L405 884 L402 758 Z"
          fill={shadow ? "#000000" : "#cbd3dc"}
        />

        {/* Cockpit windshield & cabin details */}
        {!shadow && (
          <>
            <path
              d="M410 92 C426 92 438 112 440 132 L426 140 C420 130 415 126 410 126 C405 126 400 130 394 140 L380 132 C382 112 394 92 410 92 Z"
              fill="#19212a"
            />
            <line x1="410" y1="92" x2="410" y2="127" stroke="#64748b" strokeWidth="2" />
            {/* Subtle fuselage spine highlight */}
            <line x1="410" y1="145" x2="410" y2="705" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="3" />
          </>
        )}
      </svg>
      {shadow ? null : (
        <>
          <span className="s-jet-light s-jet-light--port" />
          <span className="s-jet-light s-jet-light--star" />
          <span className="s-jet-light s-jet-strobe s-jet-strobe--port" />
          <span className="s-jet-light s-jet-strobe s-jet-strobe--star" />
          <span className="s-jet-light s-jet-beacon" />
        </>
      )}
    </>
  );
}

/* A line that rises out of its own mask. */
function Mask({ children }: { children: ReactNode }) {
  return (
    <span className="m-line">
      <span className="m-in" data-m>
        {children}
      </span>
    </span>
  );
}

/* Registers a section with the page's animation loop and hands `draw` the
   smoothed scroll positions. Does nothing under reduced motion. */
function useTrack(
  ref: RefObject<HTMLElement | null>,
  still: boolean,
  draw: (t: Track) => void,
  layer?: RefObject<HTMLElement | null>,
) {
  const drawRef = useRef(draw);
  drawRef.current = draw;
  useEffect(() => {
    if (still) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const stage = el.querySelector<HTMLElement>(":scope > .v-stage");
    let rect = el.getBoundingClientRect();
    let vh = window.innerHeight;
    let sh = 0;
    let w = 0;
    const cur = { enter: -1, pin: -1, all: -1 };
    return addScene(el, {
      read() {
        rect = el.getBoundingClientRect();
        vh = window.innerHeight;
        sh = stage ? stage.offsetHeight : vh;
        w = el.clientWidth;
      },
      write(_now, dt) {
        const target = {
          enter: clamp((vh - rect.top) / vh),
          pin: clamp(-rect.top / Math.max(1, rect.height - sh)),
          all: clamp((vh - rect.top) / Math.max(1, vh + rect.height - sh)),
        };
        let moving = false;
        for (const k of ["enter", "pin", "all"] as const) {
          cur[k] = cur[k] < 0 ? target[k] : follow(cur[k], target[k], dt, 0.09);
          if (cur[k] !== target[k]) moving = true;
        }
        drawRef.current({ ...cur, w, h: sh || vh });
        return moving;
      },
      onActive: (on) => {
        if (layer?.current) put(layer.current, "will-change", on ? "transform" : "auto");
      },
    });
  }, [ref, still, layer]);
}

/* Elements matching `selector` inside the section, collected once. */
function useAll(ref: RefObject<HTMLElement | null>, selector: string) {
  const cache = useRef<HTMLElement[] | null>(null);
  return () =>
    (cache.current ??= [...(ref.current?.querySelectorAll<HTMLElement>(selector) ?? [])]);
}

/* Out of a line mask and into focus: up from below the line, soft to sharp. */
function maskIn(els: HTMLElement[], p: number, a: number, b: number, stagger: number) {
  els.forEach((el, i) => {
    const e = easeOutQuart(clamp((p - a - i * stagger) / (b - a)));
    put(el, "transform", e > 0.999 ? "none" : `translate3d(0, ${((1 - e) * 112).toFixed(2)}%, 0)`);
    put(el, "opacity", Math.pow(e, 0.6).toFixed(3));
    const blur = (1 - e) * 6;
    put(el, "filter", blur < 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`);
  });
}

/* Smaller text: fades up <= 18 px and comes into focus. */
function fadeIn(els: HTMLElement[], p: number, a: number, b: number, stagger: number) {
  els.forEach((el, i) => {
    const e = easeOutQuart(clamp((p - a - i * stagger) / (b - a)));
    put(el, "opacity", e.toFixed(3));
    put(el, "transform", e > 0.999 ? "none" : `translate3d(0, ${((1 - e) * 18).toFixed(2)}px, 0)`);
    const blur = (1 - e) * 4;
    put(el, "filter", blur < 0.05 ? "none" : `blur(${blur.toFixed(2)}px)`);
  });
}

const easeOutQuart = (u: number) => 1 - Math.pow(1 - u, 4);

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return still;
}

export function TaxiingJetSteps({ backgroundOnly = false, trackRef }: TaxiingJetStepsProps) {
  const still = useStill();
  return (
    <div className={`tjs${still ? " tjs--still" : ""}${backgroundOnly ? " tjs--bg" : ""}`}>
      <style>{CSS}</style>
      <Steps still={still} backgroundOnly={backgroundOnly} trackRef={trackRef} />
    </div>
  );
}

const ASPHALT = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22320%22%20height%3D%22320%22%3E%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.75%22%20numOctaves%3D%223%22%20stitchTiles%3D%22stitch%22/%3E%3CfeColorMatrix%20type%3D%22matrix%22%20values%3D%220%200%200%200%200.14%20%200%200%200%200%200.16%20%200%200%200%200%200.18%20%200%200%200%200.35%200%22/%3E%3C/filter%3E%3Crect%20width%3D%22320%22%20height%3D%22320%22%20fill%3D%22%2324282a%22/%3E%3Crect%20width%3D%22320%22%20height%3D%22320%22%20filter%3D%22url%28%23n%29%22/%3E%3C/svg%3E";
const CSS = `
.tjs {
  width: 100%; min-width: 0;
  --air-paper: #eef0f2;
  --air-pearl: #f5f6f5;
  --air-cloud: #dde1e4;
  --air-silver: #a8afb5;
  --air-sky: #c9d6e1;
  --air-ink: #1c2228;
  --air-ink-soft: rgb(28 34 40 / 0.7);
  --air-type: #ffffff;
  --air-type-soft: rgb(255 255 255 / 0.84);
  --air-lift: 0 0 1px rgb(16 24 34 / 0.12), 0 1px 3px rgb(16 24 34 / 0.1),
    0 6px 34px rgb(16 24 34 / 0.2);

  --g: clamp(24px, 3.3vw, 56px);
  --top: clamp(20px, 3.2svh, 34px);
  --toolbar: calc(100lvh - 100svh);

  font-family: "Space Grotesk", system-ui, sans-serif;
  line-height: normal;
  color: var(--air-ink);
  background: var(--air-paper);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

.tjs.tjs--bg {
  height: 100%;
  background: #24282a;
}

.tjs :where(img, video, svg) {
  display: inline;
  max-width: none;
  vertical-align: baseline;
}

.tjs {
  --col-gap: clamp(16px, 2vw, 32px);
  --ink-body: #3b434a;
  --rule: rgb(28 34 40 / 0.13);
  --accent-ink: #4c6a74;
}

.tjs .accent {
  font-family: "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: 1.1em;
  line-height: 0.9;
  letter-spacing: -0.01em;
  color: var(--accent-ink);
}

.tjs .s-label {
  margin: 0 0 clamp(16px, 2.2svh, 26px);
  font-size: 11px;
  font-weight: 560;
  line-height: 1.2;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  color: var(--air-ink-soft);
}

.tjs .s-h3 {
  margin: 0;
  font-size: clamp(32px, 3.4vw, 62px);
  font-weight: 450;
  line-height: 1.02;
  letter-spacing: -0.045em;
}

.tjs .m-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.16em;
  margin-bottom: -0.16em;
}

.tjs .m-in {
  display: block;
}

.tjs:not(.tjs--still) [data-m] {
  transform: translate3d(0, 112%, 0);
  opacity: 0;
}

.tjs:not(.tjs--still) [data-f] {
  opacity: 0;
}

.tjs .s-taxi {
  height: 420svh;
}

.tjs .s-taxi.s-taxi--bg {
  height: 100%;
}

.tjs .s-taxi-stage {
  background: #24282a url("${ASPHALT}") repeat;
  background-size: 640px 320px;
  color: #fff;
}

.tjs .s-taxi--bg .s-taxi-stage {
  position: relative;
  height: 100%;
}

.tjs .s-taxi-ground {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 620%;
  background: url("${ASPHALT}") repeat;
  background-size: 640px 320px;
  will-change: transform;
}

.tjs .s-taxi-paint {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.tjs .s-taxi-paint polyline {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.tjs .s-taxi-tyres {
  stroke: rgb(8 9 11 / 0.32);
  stroke-width: 46px;
}

.tjs .s-taxi-line {
  stroke: #f2f3f4;
  stroke-width: 4px;
  opacity: 0.8;
}

.tjs .s-taxi-light {
  position: absolute;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: #8fb4ff;
  box-shadow:
    0 0 6px 2px rgb(70 130 255 / 0.75),
    0 0 22px 6px rgb(60 110 255 / 0.25);
}

.tjs .s-taxi-mark {
  position: absolute;
  font-size: clamp(64px, 11vmin, 140px);
  font-weight: 650;
  line-height: 1;
  letter-spacing: -0.04em;
  color: #f2f3f4;
  opacity: 0.7;
  transform: translateY(-50%);
}

.tjs .s-taxi-runway {
  position: absolute;
  bottom: 0;
  background: rgb(0 0 0 / 0.16);
  box-shadow:
    inset 4px 0 0 rgb(236 238 240 / 0.8),
    inset -4px 0 0 rgb(236 238 240 / 0.8);
}

.tjs .s-taxi-threshold {
  display: flex;
  justify-content: center;
  gap: 2.2%;
  height: 2.6%;
  margin-top: 1.4%;
  padding: 0 6%;
}

.tjs .s-taxi-threshold span {
  flex: 1;
  background: rgb(236 238 240 / 0.86);
}

.tjs .s-taxi-designator {
  display: block;
  margin-top: 1.6%;
  font-size: clamp(90px, 16vmin, 200px);
  font-weight: 600;
  line-height: 1;
  text-align: center;
  color: rgb(236 238 240 / 0.86);
  transform: rotate(180deg);
}

.tjs .s-taxi-centre {
  position: absolute;
  top: 14%;
  bottom: 0;
  left: 50%;
  width: 6px;
  margin-left: -3px;
  background: repeating-linear-gradient(180deg, rgb(236 238 240 / 0.86) 0 60px, transparent 60px 110px);
}

.tjs .s-taxi-shade {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(90deg, rgb(16 18 21 / 0.72) 0%, rgb(16 18 21 / 0.25) 38%, rgb(16 18 21 / 0) 55%),
    radial-gradient(120% 90% at 62% 40%, rgb(0 0 0 / 0) 50%, rgb(0 0 0 / 0.35) 100%);
}

.tjs .s-taxi-jet {
  position: absolute;
  top: 40%;
  left: 0;
  height: min(36vmin, 400px);
  aspect-ratio: 820 / 915;
  will-change: transform;
}

.tjs .s-taxi-jet picture,
.tjs .s-jet {
  display: block;
  width: 100%;
  height: 100%;
}

.tjs .s-taxi-jet--shadow .s-jet {
  filter: brightness(0);
}

.tjs .s-jet-light {
  position: absolute;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 50%;
}

.tjs .s-jet-light--port {
  top: 63.5%;
  left: 3.6%;
  background: #ff5a4a;
  box-shadow: 0 0 6px 2px rgb(255 70 50 / 0.7);
}

.tjs .s-jet-light--star {
  top: 62.5%;
  left: 96.3%;
  background: #4ee08a;
  box-shadow: 0 0 6px 2px rgb(60 220 120 / 0.7);
}

.tjs .s-jet-strobe {
  background: #fff;
  box-shadow: 0 0 8px 3px rgb(255 255 255 / 0.85);
  opacity: 0;
  animation: s-strobe 1.6s infinite;
}

.tjs .s-jet-strobe--port {
  top: 65.5%;
  left: 3.6%;
}

.tjs .s-jet-strobe--star {
  top: 64.5%;
  left: 96.3%;
}

.tjs .s-jet-beacon {
  top: 50%;
  left: 50%;
  background: #ff3b30;
  box-shadow: 0 0 8px 3px rgb(255 59 48 / 0.7);
  animation: s-beacon 1.2s infinite;
}

@keyframes s-strobe {
  0%,
  6%,
  12%,
  100% {
    opacity: 0;
  }
  3%,
  9% {
    opacity: 1;
  }
}

@keyframes s-beacon {
  0%,
  100% {
    opacity: 0.15;
  }
  10%,
  30% {
    opacity: 1;
  }
}

.tjs .s-taxi-copy {
  position: absolute;
  top: 50%;
  left: var(--g);
  width: min(30vw, 420px);
  transform: translateY(-50%);
}

.tjs .s-taxi-copy .s-label {
  color: rgb(255 255 255 / 0.7);
}

.tjs .s-taxi-copy .s-h3 {
  color: #fff;
}

.tjs .s-taxi-copy .accent {
  color: #d9e2e6;
}

.tjs .s-taxi-steps {
  display: grid;
  gap: clamp(16px, 2.6svh, 26px);
  margin: clamp(28px, 5svh, 52px) 0 0;
  padding: 0;
  list-style: none;
}

.tjs .s-taxi-steps li {
  opacity: 0.3;
  transition: opacity 500ms;
}

.tjs .s-taxi-steps li.is-on {
  opacity: 0.55;
}

.tjs .s-taxi-steps li.is-now {
  opacity: 1;
}

.tjs .s-taxi-steps h3 {
  display: flex;
  gap: 14px;
  margin: 0;
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.tjs .s-taxi-steps h3 span {
  color: rgb(255 255 255 / 0.5);
}

.tjs .s-taxi-steps p {
  margin: 6px 0 0;
  font-size: clamp(17px, 1.3vw, 21px);
  font-weight: 400;
  letter-spacing: -0.015em;
  color: rgb(255 255 255 / 0.86);
}

.tjs .v {
  position: relative;
}

.tjs .v-stage {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100lvh;
  overflow: hidden;
  contain: layout paint;
}

@media (max-width: 640px), (max-aspect-ratio: 4/5) {
  .tjs .s-taxi {
    height: 380svh;
  }

  .tjs .s-taxi.s-taxi--bg {
    height: 100%;
  }

  .tjs .s-taxi-shade {
    background:
      linear-gradient(180deg, rgb(16 18 21 / 0.75) 0%, rgb(16 18 21 / 0) 30%, rgb(16 18 21 / 0) 62%, rgb(16 18 21 / 0.8) 100%);
  }

  .tjs .s-taxi-jet {
    top: 46%;
    height: min(52vw, 34svh);
  }

  .tjs .s-taxi-copy {
    inset: calc(56px + 4svh) var(--g) 5svh;
    width: auto;
    display: flex;
    flex-direction: column;
    transform: none;
  }

  .tjs .s-taxi-steps {
    display: grid;
    margin-top: auto;
  }

  .tjs .s-taxi-steps li {
    grid-area: 1 / 1;
    opacity: 0;
  }

  .tjs .s-taxi-steps li.is-now {
    opacity: 1;
  }
}

.tjs--still .v {
  height: auto;
}

.tjs--still .v-stage {
  position: relative;
  height: 100svh;
  min-height: 540px;
}

.tjs--still.tjs--bg .v,
.tjs--still.tjs--bg .v-stage {
  height: 100%;
  min-height: 0;
}
`;

export default TaxiingJetSteps;
