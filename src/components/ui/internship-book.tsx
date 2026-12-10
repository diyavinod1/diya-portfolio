"use client";

import { useState } from "react";
import { Award, X } from "lucide-react";

export interface InternshipItem {
  index: string;
  company: string;
  role: string;
  meta: string;
  description: string;
  listTitle: string;
  bullets: string[];
  focusArea: string;
  logo: string;
  certificate: string;
  accent: string;
}

export interface InternshipBookProps {
  items: InternshipItem[];
  /** Continuous scroll progress 0 .. (items.length - 1). */
  progress: number;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function InternshipBook({ items, progress }: InternshipBookProps) {
  const [zoomedCert, setZoomedCert] = useState<{ src: string; title: string } | null>(null);

  return (
    <>
      <div
        className="relative flex w-full items-center justify-center px-4 sm:px-8"
        style={{ perspective: "2200px" }}
      >
        <div className="relative h-[min(70vh,580px)] w-full max-w-[1120px] [transform-style:preserve-3d] max-md:h-auto max-md:min-h-[560px]">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            const turn = isLast ? 0 : clamp01(progress - i);
            const eased = turn * turn * (3 - 2 * turn);
            const rotY = -eased * 165;
            const pageOpacity = turn > 0.72 ? Math.max(0, 1 - (turn - 0.72) / 0.26) : 1;
            const curlShadow = Math.sin(eased * Math.PI) * 0.45;
            const prevTurn = i > 0 ? clamp01(progress - (i - 1)) : 1;
            const underShadow = i > 0 ? (1 - prevTurn) * 0.45 : 0;

            return (
              <article
                key={item.index + item.company}
                aria-label={`${item.index} ${item.company} — ${item.role}`}
                className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/12 bg-[#121310] p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] sm:p-8 lg:p-10"
                style={{
                  zIndex: items.length - i,
                  transformOrigin: "left center",
                  transform: `rotateY(${rotY.toFixed(2)}deg)`,
                  opacity: pageOpacity,
                  pointerEvents: turn < 0.3 && prevTurn > 0.7 ? "auto" : "none",
                  backfaceVisibility: "hidden",
                }}
              >
                {/* Book spine subtle highlight along left edge */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-6"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.22) 45%, transparent 100%)",
                  }}
                />

                {/* Accent glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
                  style={{ background: item.accent }}
                />

                <div className="relative z-10 grid h-full grid-cols-1 gap-6 md:grid-cols-[1.25fr_0.9fr] md:items-center lg:gap-10">
                  {/* Left: Role & details */}
                  <div className="flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-1">
                          <img
                            src={item.logo}
                            alt={`${item.company} logo`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className="text-xs font-bold tracking-[0.16em]"
                              style={{ color: item.accent, fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {item.index}
                            </span>
                            <span className="text-xs text-white/40">—</span>
                            <span
                              className="text-sm font-semibold text-[#f0e5c8]"
                              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                            >
                              {item.company}
                            </span>
                          </div>
                          <h3
                            className="mt-0.5 text-[clamp(1.25rem,2.2vw,1.9rem)] font-extrabold uppercase tracking-[-0.015em] text-white"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                          >
                            {item.role}
                          </h3>
                        </div>
                      </div>

                      <p
                        className="mt-2 text-xs font-medium tracking-wide text-[#9ca3af] sm:text-sm"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.meta}
                      </p>

                      <p
                        className="mt-3 text-[13px] leading-relaxed text-[#d4d4d4] sm:text-[15px]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div>
                      <p
                        className="text-[11px] font-bold uppercase tracking-[0.16em]"
                        style={{ color: item.accent, fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.listTitle}
                      </p>
                      <ul
                        className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 text-xs text-[#e5e5e5] sm:grid-cols-2 sm:text-[13px]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ background: item.accent }}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                      <span
                        className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#888]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        FOCUS AREA:
                      </span>
                      <span
                        className="text-xs font-semibold text-[#f0e5c8] sm:text-sm"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.focusArea}
                      </span>
                    </div>
                  </div>

                  {/* Right: Certificate preview */}
                  <div className="flex flex-col items-center justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setZoomedCert({
                          src: item.certificate,
                          title: `${item.company} — ${item.role}`,
                        })
                      }
                      className="group relative w-full overflow-hidden rounded-2xl border border-white/15 bg-black/50 p-2 transition-transform duration-300 hover:-translate-y-1 hover:border-white/30"
                    >
                      <img
                        src={item.certificate}
                        alt={`${item.company} certificate`}
                        className="aspect-[4/3] w-full rounded-xl object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="mt-2 flex items-center justify-between px-2 pb-1 text-xs text-[#a1a1aa]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#f0e5c8]">
                          <Award className="h-3.5 w-3.5" style={{ color: item.accent }} />
                          Certificate
                        </span>
                        <span className="text-[11px] uppercase tracking-wider text-white/60 group-hover:text-white">
                          Click to view
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Page curl / under-page shadow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-black"
                  style={{ opacity: Math.min(0.65, curlShadow + underShadow) }}
                />
              </article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox */}
      {zoomedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedCert.title}
          onClick={() => setZoomedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-[960px] overflow-hidden rounded-2xl border border-white/15 bg-[#111] p-3"
          >
            <button
              type="button"
              onClick={() => setZoomedCert(null)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomedCert.src}
              alt={zoomedCert.title}
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default InternshipBook;
