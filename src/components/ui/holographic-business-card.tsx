"use client";

import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, BookOpen, FlaskConical, RotateCw, Waves } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";

export type CardEffect =
  | "rainbow"
  | "stars"
  | "shards"
  | "cosmos"
  | "hearts"
  | "shapes"
  | "gold"
  | "silver"
  | "aurora";

export const CARD_EFFECTS: { id: CardEffect; label: string }[] = [
  { id: "aurora", label: "Aurora" },
  { id: "shards", label: "Shards" },
  { id: "rainbow", label: "Rainbow" },
  { id: "stars", label: "Stars" },
  { id: "cosmos", label: "Cosmos" },
  { id: "hearts", label: "Hearts" },
  { id: "shapes", label: "Shapes" },
  { id: "gold", label: "Gold" },
  { id: "silver", label: "Silver" },
];

const RAINBOW =
  "repeating-linear-gradient(110deg, hsl(0 100% 72%) 0%, hsl(45 100% 68%) 6%, hsl(110 90% 70%) 12%, hsl(185 100% 70%) 18%, hsl(250 100% 76%) 24%, hsl(310 100% 74%) 30%, hsl(360 100% 72%) 36%)";

const svg = (body: string, box = "0 0 100 100") =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}'>${body}</svg>`)}")`;

const SHAPES = svg(
  "<path d='M8 2Q9 7 14 8Q9 9 8 14Q7 9 2 8Q7 7 8 2Z'/><path d='M24 19L29 24L24 29L19 24Z'/><circle cx='24' cy='8' r='1.6'/><circle cx='8' cy='24' r='1.6'/>",
  "0 0 32 32",
);

const HEART =
  "M12 21s-7.5-4.6-10-9.3C.3 8.4 2.2 4.5 6 4.5c2.1 0 3.5 1.1 6 3.4 2.5-2.3 3.9-3.4 6-3.4 3.8 0 5.7 3.9 4 7.2C19.5 16.4 12 21 12 21z";
const HEARTS = svg(
  `<path transform='translate(6 6) rotate(-14 20 20) scale(1.7)' d='${HEART}'/><path transform='translate(58 56) rotate(12 18 18) scale(1.5)' d='${HEART}'/>`,
);

const STAR = "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z";
const STARS = svg(
  [
    [4, 6, 1.3, -8],
    [56, 40, 0.9, 14],
    [26, 66, 0.65, 4],
    [80, 8, 0.55, -18],
  ]
    .map(([x, y, k, r]) => `<path transform='translate(${x} ${y}) rotate(${r} 12 12) scale(${k})' d='${STAR}'/>`)
    .join(""),
);

const mask = (image: string, size?: string, position?: string): CSSProperties => ({
  WebkitMaskImage: image,
  maskImage: image,
  WebkitMaskSize: size,
  maskSize: size,
  WebkitMaskPosition: position,
  maskPosition: position,
});

export const spot = mask(
  "radial-gradient(farthest-corner circle at var(--mx) var(--my), #000 0%, rgba(0,0,0,.45) 55%, transparent 100%)",
);

export const FOIL: Record<CardEffect, { k: number; spot: boolean; layer: CSSProperties }> = {
  rainbow: {
    k: 0.42,
    spot: true,
    layer: {
      backgroundImage: `${RAINBOW}, repeating-linear-gradient(-45deg, rgba(255,255,255,.07) 0 1px, transparent 1px 4px)`,
      backgroundSize: "300% 300%, auto",
      backgroundPosition: "var(--mx) var(--my), 0 0",
    },
  },
  stars: {
    k: 0.8,
    spot: true,
    layer: {
      backgroundImage: RAINBOW,
      backgroundSize: "220% 220%",
      backgroundPosition: "var(--mx) var(--my)",
      ...mask(
        STARS,
        "calc(26 * var(--mm)) calc(26 * var(--mm))",
        "calc(var(--px) * -4 * var(--mm)) calc(var(--py) * -4 * var(--mm))",
      ),
    },
  },
  shards: {
    k: 0.55,
    spot: true,
    layer: {
      backgroundImage:
        "repeating-linear-gradient(125deg, hsl(185 100% 72%) 0%, hsl(160 90% 65%) 6%, hsl(210 100% 75%) 12%, hsl(270 95% 78%) 18%, hsl(185 100% 72%) 24%)",
      backgroundSize: "300% 300%",
      backgroundPosition: "var(--mx) var(--my)",
    },
  },
  cosmos: {
    k: 0.85,
    spot: false,
    layer: {
      backgroundImage:
        "radial-gradient(circle, #fff 0 .7px, transparent 1.2px), radial-gradient(circle, #fff 0 .5px, transparent 1px), radial-gradient(circle, #fff 0 1px, transparent 1.6px)," +
        "radial-gradient(ellipse 45% 55% at calc(20% + var(--px) * 25%) calc(30% + var(--py) * 20%), hsl(195 90% 55% / .65), transparent 70%)," +
        "radial-gradient(ellipse 40% 50% at calc(80% - var(--px) * 30%) calc(70% - var(--py) * 25%), hsl(165 95% 55% / .55), transparent 70%)",
      backgroundSize: "13px 17px, 7px 11px, 29px 23px, auto, auto",
      backgroundPosition: "0 0, 3px 5px, 9px 4px, 0 0, 0 0",
    },
  },
  hearts: {
    k: 0.75,
    spot: true,
    layer: {
      backgroundImage:
        "linear-gradient(120deg, hsl(335 100% 74%), hsl(290 100% 78%), hsl(200 100% 76%), hsl(350 100% 74%), hsl(45 100% 74%))",
      backgroundSize: "250% 250%",
      backgroundPosition: "var(--mx) var(--my)",
      ...mask(
        HEARTS,
        "calc(22 * var(--mm)) calc(22 * var(--mm))",
        "calc(var(--px) * -4 * var(--mm)) calc(var(--py) * -4 * var(--mm))",
      ),
    },
  },
  shapes: {
    k: 0.8,
    spot: true,
    layer: {
      backgroundImage: RAINBOW,
      backgroundSize: "200% 200%",
      backgroundPosition: "calc(var(--px) * 300%) var(--my)",
      ...mask(SHAPES, "32px 32px", "calc(var(--px) * -16px) calc(var(--py) * -16px)"),
    },
  },
  gold: {
    k: 0.6,
    spot: false,
    layer: {
      backgroundImage:
        "linear-gradient(115deg, transparent 30%, rgba(255,214,120,.45) 41%, rgba(255,248,225,.95) 48%, rgba(255,232,160,.85) 51%, rgba(196,140,40,.5) 58%, transparent 70%), linear-gradient(rgba(214,168,72,.14), rgba(214,168,72,.14))",
      backgroundSize: "250% 250%, auto",
      backgroundPosition: "var(--mx) var(--my), 0 0",
    },
  },
  silver: {
    k: 0.65,
    spot: false,
    layer: {
      backgroundImage:
        "linear-gradient(115deg, transparent 30%, rgba(214,222,236,.5) 41%, rgba(255,255,255,.98) 48%, rgba(236,242,250,.9) 51%, rgba(140,152,170,.45) 58%, transparent 70%)," +
        "repeating-linear-gradient(0deg, rgba(255,255,255,.18) 0 1px, rgba(120,130,150,.08) 1px 2px, transparent 2px 3px)",
      backgroundSize: "250% 250%, auto",
      backgroundPosition: "var(--mx) var(--my), 0 0",
    },
  },
  aurora: {
    k: 0.55,
    spot: false,
    layer: {
      backgroundImage:
        "linear-gradient(165deg, transparent 18%, rgba(56,189,248,.6) 32%, transparent 44%, rgba(45,212,191,.55) 56%, transparent 68%, rgba(125,211,252,.6) 80%, transparent 92%)," +
        "linear-gradient(195deg, transparent 25%, rgba(34,211,238,.4) 40%, transparent 52%, rgba(20,184,166,.45) 66%, transparent 80%)",
      backgroundSize: "100% 260%, 100% 220%",
      backgroundPosition: "0 calc(var(--py) * 100%), 0 calc(100% - var(--px) * 100%)",
    },
  },
};

const MAX_TILT = 12;
const HOVER_SCALE = 1.02;
const HOLO_REST = 0.16;

const glare: CSSProperties = {
  backgroundImage:
    "radial-gradient(farthest-corner circle at var(--mx) var(--my), rgba(186,230,253,.24) 0%, rgba(56,189,248,.06) 32%, transparent 62%)",
  opacity: "calc(var(--holo) * var(--fx))",
};

function Face({
  back,
  effect,
  opacity,
  className,
  children,
}: {
  back?: boolean;
  effect: CardEffect;
  opacity: MotionValue<number>;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      className={cn(
        back ? "absolute inset-0" : "relative w-full",
        "overflow-hidden rounded-[24px] border border-cyan-300/20 text-left [backface-visibility:hidden] [-webkit-backface-visibility:hidden]",
        "shadow-[0_35px_80px_-20px_rgba(2,132,199,0.45),0_8px_24px_rgba(0,0,0,0.65)]",
        className,
      )}
      style={
        {
          background:
            "linear-gradient(145deg, #071e30 0%, #0a2940 50%, #051624 100%)",
          transform: back ? "rotateY(180deg)" : "translateZ(0)",
          opacity,
        } as never
      }
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: `calc(var(--holo) * var(--fx) * ${FOIL[effect].k})`,
          ...(FOIL[effect].spot && spot),
        }}
      >
        <span className="absolute inset-0" style={FOIL[effect].layer} />
      </span>
      <span aria-hidden className="pointer-events-none absolute inset-0" style={glare} />
    </motion.div>
  );
}

export interface ResearchCardProps {
  badge?: string;
  indexLabel?: string;
  title?: string;
  venue?: string;
  researchFocus?: string;
  workedOn?: string[];
  keyFinding?: string;
  authors?: string;
  paperUrl?: string;
  effect?: CardEffect;
  intensity?: number;
  idleGlow?: number;
  defaultFlipped?: boolean;
  className?: string;
}

export function BusinessCard({
  badge = "IEEE Conference Publication",
  indexLabel = "01 — Marine Plastic Waste Detection",
  title = "MULTI-TASK DEEP LEARNING FOR MARINE PLASTIC WASTE DETECTION AND POLLUTION SEVERITY ASSESSMENT USING SATELLITE IMAGERY",
  venue = "ICOSICS 2026 · IEEE Conference Proceedings",
  researchFocus = "Can satellite imagery and deep learning help identify marine plastic pollution and assess its severity?",
  workedOn = [
    "Deep learning for marine debris segmentation.",
    "Pollution severity classification using satellite imagery.",
    "A multi-task CNN architecture built with PyTorch.",
  ],
  keyFinding = "Our multi-task approach achieved a mean IoU of 0.0960, compared to 0.0093 with the single-task baseline across three evaluation runs.",
  authors = "Diya Vinod · Anu Priya A · Sarulatha S · Subin Raj P",
  paperUrl = "https://ieeexplore.ieee.org/document/11746582",
  effect = "aurora",
  intensity = 0.45,
  idleGlow = HOLO_REST,
  defaultFlipped = false,
  className,
}: ResearchCardProps) {
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(defaultFlipped);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  const holo = useSpring(idleGlow, { stiffness: 120, damping: 20 });
  const scale = useSpring(1, spring);

  const rotateY = useTransform(sx, [0, 1], [-MAX_TILT, MAX_TILT]);
  const rotateX = useTransform(sy, [0, 1], [MAX_TILT, -MAX_TILT]);
  const mx = useTransform(sx, (v) => `${v * 100}%`);
  const my = useTransform(sy, (v) => `${v * 100}%`);

  const flip = useSpring(defaultFlipped ? 180 : 0, { stiffness: 140, damping: 18 });
  const frontOpacity = useTransform(flip, (a): number => (a < 90 ? 1 : 0));
  const backOpacity = useTransform(flip, (a): number => (a < 90 ? 0 : 1));
  const toggle = () => {
    const next = flip.get() < 90 ? 180 : 0;
    if (reduceMotion) flip.jump(next);
    else flip.set(next);
    setFlipped(next === 180);
  };

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
    holo.set(1);
    scale.set(HOVER_SCALE);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    holo.set(idleGlow);
    scale.set(1);
  };

  return (
    <div
      className={cn("w-full max-w-[780px]", className)}
      style={{ "--mm": "6px", perspective: 1400 } as CSSProperties}
      onPointerDown={track}
      onPointerMove={track}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={
          flipped
            ? "Research card back: Methodology and key finding. Click to flip to front."
            : "Research card front: Marine Plastic Waste Detection IEEE paper. Click to flip for methodology and key finding."
        }
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="relative block min-h-[480px] w-full cursor-pointer touch-none select-none rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#041421] sm:min-h-[490px]"
        style={
          {
            rotateX: reduceMotion ? 0 : rotateX,
            rotateY: reduceMotion ? 0 : rotateY,
            scale: reduceMotion ? 1 : scale,
            transformStyle: "preserve-3d",
            "--px": sx,
            "--py": sy,
            "--mx": mx,
            "--my": my,
            "--holo": holo,
            "--fx": Math.sqrt(Math.min(1, Math.max(0, intensity))),
          } as never
        }
      >
        <motion.div
          className="relative h-full min-h-[480px] w-full [transform-style:preserve-3d] sm:min-h-[490px]"
          style={{ rotateY: flip }}
        >
          {/* FRONT FACE */}
          <Face effect={effect} opacity={frontOpacity}>
            <div className="relative z-10 flex h-full min-h-[480px] flex-col justify-between p-6 sm:min-h-[490px] sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-cyan-200">
                    <Waves className="h-3.5 w-3.5 text-cyan-300" />
                    {badge}
                  </span>
                  <span className="text-xs font-medium tracking-wide text-cyan-300/80">
                    {indexLabel}
                  </span>
                </div>

                <h3
                  className="mt-4 text-[clamp(1.05rem,1.9vw,1.45rem)] font-extrabold leading-[1.22] tracking-[-0.01em] text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {title}
                </h3>

                <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-teal-300 sm:text-sm">
                  {venue}
                </p>

                <div className="mt-4 rounded-xl border border-cyan-300/15 bg-black/25 p-4 backdrop-blur-sm">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
                    Research Focus
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                    {researchFocus}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-cyan-300/15 pt-4">
                <div>
                  <p className="text-xs text-slate-300">
                    <span className="font-semibold text-white">Authors:</span> {authors}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-cyan-300/80">
                    <RotateCw className="h-3 w-3" />
                    Click card to flip for findings
                  </p>
                </div>

                <a
                  href={paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold tracking-wide text-slate-950 transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                >
                  <span>Read Research Paper</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
                </a>
              </div>
            </div>
          </Face>

          {/* BACK FACE */}
          <Face back effect={effect} opacity={backOpacity}>
            <div className="relative z-10 flex h-full min-h-[480px] flex-col justify-between p-6 sm:min-h-[490px] sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-cyan-300/15 pb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
                    <FlaskConical className="h-4 w-4" />
                    Methodology &amp; Results
                  </span>
                  <span className="text-xs font-medium text-teal-300">{venue}</span>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyan-300">
                    What I Worked On
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-200 sm:text-[15px]">
                    {workedOn.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-teal-300/20 bg-teal-950/40 p-4 backdrop-blur-sm">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-300">
                    <BookOpen className="h-3.5 w-3.5" />
                    Key Finding
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white sm:text-[15px]">
                    {keyFinding}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-cyan-300/15 pt-4">
                <div>
                  <p className="text-xs text-slate-300">
                    <span className="font-semibold text-white">Authors:</span> {authors}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-cyan-300/80">
                    <RotateCw className="h-3 w-3" />
                    Click card to flip back
                  </p>
                </div>

                <a
                  href={paperUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold tracking-wide text-slate-950 transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                >
                  <span>Read Research Paper</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.3} />
                </a>
              </div>
            </div>
          </Face>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default BusinessCard;
