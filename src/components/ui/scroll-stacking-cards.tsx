"use client";

import { useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  number?: string;
  name: string;
  tagline?: string;
  summary: string;
  tech?: string[];
  links?: ProjectLink[];
  url?: string;
  display?: string;
  image?: string;
  accent: string;
};

export const DEFAULT_PROJECTS: Project[] = [];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export type ProjectDeckProps = {
  projects?: Project[];
  ground?: string;
  className?: string;
  children?: ReactNode;
};

export function ProjectDeck({
  projects = DEFAULT_PROJECTS,
  ground = "#0a0a0a",
  className,
  children,
}: ProjectDeckProps) {
  const deck = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion() ?? false;
  const count = projects.length;
  const { scrollYProgress } = useScroll({
    target: deck,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 48,
    mass: 0.35,
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn("relative w-full", className)}
        style={{ height: `${Math.max(1, count) * 100}svh` }}
        aria-label="Projects"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-5 [perspective:1800px] sm:px-10 lg:px-14">
          {projects.map((p, i) => (
            <Card
              key={p.name + i}
              p={p}
              i={i}
              count={count}
              progress={progress}
              still={reduce}
              ground={ground}
            />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  );
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const ENTER = 0.72;

function arrived(j: number, v: number, count: number) {
  if (j <= 0) return 1;
  const span = Math.max(1, count - 1);
  return easeOut(clamp01((v * span - (j - 1)) / ENTER));
}

function Card({
  p,
  i,
  count,
  progress,
  still,
  ground,
}: {
  p: Project;
  i: number;
  count: number;
  progress: MotionValue<number>;
  still: boolean;
  ground: string;
}) {
  const above = (v: number) => {
    let n = 0;
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count);
    return Math.min(3, n);
  };
  const y = useTransform(
    progress,
    (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`,
  );
  const rotateX = useTransform(
    progress,
    (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5,
  );
  const scale = useTransform(
    progress,
    (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05,
  );
  const filter = useTransform(
    progress,
    (v) =>
      `blur(${((1 - arrived(i, v, count)) ** 2 * 12 + above(v) * 1.1).toFixed(2)}px)`,
  );
  const dim = useTransform(progress, (v) => above(v) * 0.18);
  const stillY = useTransform(progress, (v) =>
    arrived(i, v, count) >= 0.5 ? "0svh" : "110svh",
  );

  const links = p.links ?? (p.url ? [{ label: p.display ?? "Visit", href: p.url }] : []);

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      className="col-start-1 row-start-1 mt-[2svh] w-[min(100%,calc(82svh*16/9),1320px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{
        zIndex: i + 1,
        ...(still ? { y: stillY } : { y, rotateX, scale, filter }),
      }}
    >
      <div
        className="relative flex aspect-[16/9] w-full items-stretch overflow-hidden rounded-[26px] border border-white/20 p-4 shadow-[0_50px_90px_-35px_rgba(0,0,0,0.85)] sm:p-7 lg:p-9 max-sm:aspect-auto max-sm:min-h-[470px]"
        style={{ background: "#0b0d12" }}
      >
        {/* Softly blurred background screenshot so the project visual clearly shines through */}
        {p.image ? (
          <img
            src={p.image}
            alt={`${p.name} background`}
            loading={i < 2 ? "eager" : "lazy"}
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center opacity-85 blur-[3px] transition-all duration-500"
          />
        ) : (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background: `radial-gradient(circle at 78% 24%, ${p.accent}66 0%, transparent 52%), radial-gradient(circle at 22% 82%, ${p.accent}35 0%, transparent 50%)`,
            }}
          />
        )}

        {/* Light atmospheric vignette + subtle accent tint (keeps image visible) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `linear-gradient(120deg, rgba(8,10,14,0.48) 0%, rgba(8,10,14,0.18) 58%, rgba(8,10,14,0.34) 100%), radial-gradient(circle at 85% 20%, ${p.accent}22 0%, transparent 55%)`,
          }}
        />

        {/* Liquid Glass content panel */}
        <div
          className="relative z-10 flex w-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/25 p-5 sm:max-w-[66%] sm:p-7 lg:max-w-[62%] lg:p-8"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 45%, rgba(10,12,18,0.52) 100%)",
            backdropFilter: "blur(24px) saturate(165%)",
            WebkitBackdropFilter: "blur(24px) saturate(165%)",
            boxShadow:
              "inset 0 1.5px 1px rgba(255,255,255,0.38), inset 0 -1px 1px rgba(255,255,255,0.08), 0 24px 48px -12px rgba(0,0,0,0.55)",
          }}
        >
          {/* Subtle liquid specular sheen inside the glass */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full opacity-35 blur-2xl"
            style={{
              background: `radial-gradient(circle, rgba(255,255,255,0.45) 0%, ${p.accent}33 45%, transparent 72%)`,
            }}
          />

          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {p.number && (
                <span
                  className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-xs font-bold tracking-[0.16em] uppercase backdrop-blur-md sm:text-xs"
                  style={{ color: p.accent, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {p.number}
                </span>
              )}
              <h4
                className="text-[clamp(1.45rem,2.75vw,2.5rem)] font-extrabold tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {p.name}
              </h4>
            </div>

            {p.tagline && (
              <p
                className="text-[clamp(0.95rem,1.3vw,1.2rem)] font-semibold text-[#f7ecd0]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {p.tagline}
              </p>
            )}

            <p
              className="max-w-[620px] text-[clamp(0.86rem,1vw,1rem)] leading-relaxed text-white/90"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {p.summary}
            </p>

            {p.tech && p.tech.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md sm:text-xs"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Bottom action buttons */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
            {links.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
                style={
                  idx === 0
                    ? {
                        background: p.accent,
                        color: "#0a0a0a",
                        boxShadow: `0 8px 24px -6px ${p.accent}88`,
                      }
                    : {
                        background: "rgba(255,255,255,0.12)",
                        color: "#ffffff",
                        border: "1px solid rgba(255,255,255,0.28)",
                        backdropFilter: "blur(12px)",
                      }
                }
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.2}
                />
              </a>
            ))}
          </div>
        </div>

        {/* Subtle corner accent matching ground */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 opacity-0"
          style={{ background: ground }}
        />

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#0A0C14]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  );
}
