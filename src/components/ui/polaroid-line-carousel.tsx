"use client"

import * as React from "react"
import { Briefcase, X } from "lucide-react"
import { ProductHighlightCard } from "@/components/ui/product-card"
import type { InternshipItem } from "@/components/ui/internship-book"

export type LandPalette = "dawn" | "alpine" | "dusk" | "mist"

export type Slide = {
  image?: string
  title?: string
  caption?: string
  alt?: string
  palette?: LandPalette
  seed?: number
}

export type PolaroidLineCarouselProps = {
  slides?: Slide[]
  /** Optional internship cards to hang from the pegs instead of plain photos. */
  internshipItems?: InternshipItem[]
  /** Optional scroll container ref: drives the line smoothly via rAF without React re-renders. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>
  /** Any CSS length. Default 100%. */
  height?: number | string
  /** Width of a print/card in px (shrinks automatically on narrow screens). */
  cardWidth?: number
  /** How far the string sags in the middle, px. */
  sag?: number
  /** How much the prints swing; 0 holds them still. */
  swing?: number
  /** ms per print; 0 turns autoplay off. */
  autoplay?: number
  /** Colour of the string and pegs. */
  string?: string
  background?: string
  ink?: string
  onChange?: (index: number) => void
  className?: string
  style?: React.CSSProperties
  ariaLabel?: string
}

export function wrap(i: number, n: number): number {
  return n ? ((i % n) + n) % n : 0
}

export function clamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v))
}

export function stringY(x: number, w: number, y0: number, sag: number): number {
  const t = clamp(x / w, 0, 1)
  return y0 + 4 * sag * t * (1 - t)
}

export function springStep(x: number, v: number, target: number, dt: number, k = 70): [number, number] {
  const c = 2 * Math.sqrt(k)
  const nv = v + (k * (target - x) - c * v) * dt
  return [x + nv * dt, nv]
}

export function swingStep(a: number, w: number, lineVel: number, dt: number, gain: number): [number, number] {
  const nw = w + (-38 * a - 4.2 * w + lineVel * 0.0034 * gain) * dt
  return [clamp(a + nw * dt, -0.6, 0.6), nw]
}

export function nearestAt(off: number, spacing: number, n: number): number {
  return clamp(Math.round(off / spacing), 0, Math.max(0, n - 1))
}

export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n)
}

const PL_CSS = [
  ".pl-root{position:relative;width:100%;overflow-x:clip;overflow-y:visible;background:var(--pl-bg);color:var(--pl-ink);user-select:none;-webkit-user-select:none;touch-action:pan-y;outline:none;cursor:grab}",
  ".pl-root[data-drag='1']{cursor:grabbing}",
  ".pl-root:focus-visible{box-shadow:inset 0 0 0 2px var(--pl-ink)}",
  ".pl-string{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible}",
  ".pl-card{position:absolute;left:0;top:0;width:var(--pl-cw);transform-origin:50% 0;will-change:transform;cursor:inherit}",
  ".pl-print{margin-top:12px;transition:transform .5s cubic-bezier(.2,.7,.2,1),filter .5s ease}",
  ".pl-card[data-on='0'] .pl-print{transform:scale(.9);filter:saturate(.75) brightness(.85)}",
  ".pl-peg{position:absolute;left:50%;top:0;width:12px;height:28px;margin-left:-6px;border-radius:3px;background:linear-gradient(90deg,#c9a67a,#e3c9a1 45%,#b8915f);box-shadow:0 3px 6px rgba(0,0,0,.45);z-index:30}",
  ".pl-peg::after{content:'';position:absolute;left:5px;top:9px;width:2px;height:8px;background:rgba(80,60,30,.45);border-radius:1px}",
  ".pl-bar{position:absolute;right:clamp(16px,4vw,56px);bottom:clamp(8px,1.5vh,18px);display:flex;align-items:center;gap:10px;cursor:default;z-index:40}",
  ".pl-cap{flex:1;min-width:0;overflow:hidden;padding-bottom:.15em}",
  ".pl-cap>*{display:block;animation:pl-in .55s cubic-bezier(.2,.8,.2,1) both}",
  ".pl-title{font:600 clamp(15px,1.6vw,20px)/1.15 'Syne',ui-sans-serif,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".pl-sub{margin-top:3px;font:400 12px/1.35 'Space Grotesk',ui-sans-serif,sans-serif;color:var(--pl-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".pl-count{font:500 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;color:var(--pl-muted)}",
  ".pl-count b{color:var(--pl-ink);font-weight:600}",
  ".pl-btn{appearance:none;width:36px;height:36px;border-radius:50%;border:1px solid var(--pl-line);background:rgba(10,12,18,0.45);backdrop-filter:blur(8px);color:inherit;display:grid;place-items:center;cursor:pointer;transition:background .2s ease,color .2s ease}",
  ".pl-btn:hover{background:var(--pl-ink);color:#0a0a0a}",
  ".pl-btn:focus-visible{outline:2px solid var(--pl-ink);outline-offset:2px}",
  ".pl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  "@keyframes pl-in{from{transform:translateY(100%);opacity:0}to{transform:none;opacity:1}}",
  "@media (prefers-reduced-motion:reduce){.pl-cap>*{animation:none}.pl-print{transition:none}}",
].join("\n")

export default function PolaroidLineCarousel({
  slides = [],
  internshipItems,
  scrollContainerRef,
  height = "100%",
  cardWidth = 450,
  sag = 32,
  swing = 1,
  autoplay = 0,
  string = "rgba(255,255,255,0.34)",
  background = "transparent",
  ink = "#f7f3ee",
  onChange,
  className,
  style,
  ariaLabel = "Experience and internships carousel",
}: PolaroidLineCarouselProps) {
  const items = internshipItems ?? []
  const n = items.length > 0 ? items.length : slides.length
  const [active, setActive] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const [certModal, setCertModal] = React.useState<InternshipItem | null>(null)
  const [size, setSize] = React.useState({ w: 1200, h: 620, cw: cardWidth })

  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const pathRef = React.useRef<SVGPathElement | null>(null)
  const cards = React.useRef<(HTMLDivElement | null)[]>([])
  const sim = React.useRef({ off: 0, vel: 0, target: 0, a: [] as number[], w: [] as number[] })
  const drag = React.useRef<null | { x: number; off: number; lx: number; lt: number; v: number; moved: boolean }>(null)
  const lastTouch = React.useRef(0)
  const activeRef = React.useRef(0)
  const opts = React.useRef({ sag, swing })
  opts.current = { sag, swing }

  const spacing = size.cw * 1.12

  const goTo = React.useCallback(
    (i: number) => {
      sim.current.target = clamp(i, 0, Math.max(0, n - 1)) * spacing
    },
    [n, spacing],
  )

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const r = root.getBoundingClientRect()
      const maxMobile = r.width < 640 ? r.width - 36 : r.width * 0.46
      const cw = Math.round(clamp(Math.min(cardWidth, maxMobile), 290, 460))
      setSize({ w: r.width, h: r.height, cw })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [cardWidth])

  // Keep target aligned on active print when spacing changes
  React.useEffect(() => {
    sim.current.target = activeRef.current * spacing
    sim.current.off = activeRef.current * spacing
  }, [spacing])

  React.useEffect(() => {
    onChange?.(active)
  }, [active, onChange])

  // 60/120fps spring + pendulum swing + direct scroll-container tracking
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let visible = true
    let raf = 0
    let prev = performance.now()
    const S = sim.current

    const frame = (now: number) => {
      raf = 0
      if (!visible) return
      const dt = Math.min(0.033, (now - prev) / 1000)
      prev = now
      const { w, h, cw } = size
      const y0 = Math.max(8, Math.min(18, h * 0.025))

      // When scrollContainerRef is provided and user isn't dragging/recently clicked,
      // drive target directly from scroll progress without triggering React re-renders.
      const scrollEl = scrollContainerRef?.current
      if (scrollEl && !drag.current && now - lastTouch.current > 1200) {
        const rect = scrollEl.getBoundingClientRect()
        const scrollable = scrollEl.offsetHeight - window.innerHeight
        if (scrollable > 0 && n > 1) {
          const raw = clamp(-rect.top / scrollable, 0, 1)
          // Hold at the final card for the last 18% of sticky scroll so it stays centered & clear
          const ip = clamp(raw / 0.82, 0, 1)
          S.target = ip * (n - 1) * spacing
        }
      }

      const d = drag.current
      let lineVel: number
      if (d && d.moved) {
        lineVel = d.v * 1000
      } else {
        const before = S.off
        ;[S.off, S.vel] = springStep(S.off, S.vel, S.target, dt)
        lineVel = -(S.off - before) / Math.max(dt, 1e-3)
      }

      const o = opts.current
      const g = reduce ? 0 : o.swing
      const near = nearestAt(S.off, spacing, n)

      for (let i = 0; i < n; i++) {
        const el = cards.current[i]
        if (!el) continue
        const x = w / 2 + i * spacing - S.off
        if (x < -cw * 1.5 || x > w + cw * 1.5) {
          el.style.visibility = "hidden"
          continue
        }
        el.style.visibility = "visible"
        let a = S.a[i] || 0
        let av = S.w[i] || 0
        ;[a, av] = swingStep(a, av, lineVel, dt, g)
        if (g) a += Math.sin(now / 1300 + i * 1.7) * 0.0009 * g
        S.a[i] = a
        S.w[i] = av
        const y = stringY(x, w, y0, o.sag) - 6
        el.style.transform =
          "translate3d(" +
          (x - cw / 2).toFixed(1) +
          "px," +
          y.toFixed(1) +
          "px,0) rotate(" +
          a.toFixed(4) +
          "rad)"
        el.style.zIndex = String(i === near ? n + 1 : n - Math.abs(i - near))
      }

      pathRef.current?.setAttribute(
        "d",
        "M0 " + y0 + " Q" + w / 2 + " " + (y0 + 2 * o.sag) + " " + w + " " + y0,
      )

      if (near !== activeRef.current) {
        activeRef.current = near
        setActive(near)
      }
      raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) {
        prev = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(root)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [size, spacing, n, scrollContainerRef])

  React.useEffect(() => {
    if (!autoplay || n < 2) return
    const t = window.setInterval(() => {
      if (document.hidden || drag.current || performance.now() - lastTouch.current < autoplay) return
      goTo(activeRef.current >= n - 1 ? 0 : activeRef.current + 1)
    }, autoplay)
    return () => window.clearInterval(t)
  }, [autoplay, n, goTo])

  const onDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".pl-bar, button, a")) return
    lastTouch.current = performance.now()
    drag.current = { x: e.clientX, off: sim.current.off, lx: e.clientX, lt: e.timeStamp, v: 0, moved: false }
  }

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      setDragging(true)
      rootRef.current?.setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const dt = Math.max(1, e.timeStamp - d.lt)
    d.v = 0.7 * ((e.clientX - d.lx) / dt) + 0.3 * d.v
    d.lx = e.clientX
    d.lt = e.timeStamp
    const max = (n - 1) * spacing
    let off = d.off - dx
    if (off < 0) off *= 0.35
    if (off > max) off = max + (off - max) * 0.35
    sim.current.off = off
  }

  const onUp = (e: React.PointerEvent) => {
    const d = drag.current
    drag.current = null
    lastTouch.current = performance.now()
    if (!d) return
    if (d.moved) {
      setDragging(false)
      sim.current.vel = -d.v * 1000
      goTo(nearestAt(sim.current.off - d.v * 180, spacing, n))
      return
    }
    const card = (e.target as HTMLElement).closest("[data-i]")
    if (card) goTo(Number(card.getAttribute("data-i")))
  }

  const step = (dir: number) => {
    lastTouch.current = performance.now()
    goTo(clamp(activeRef.current + dir, 0, n - 1))
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1)
    else if (e.key === "ArrowLeft") step(-1)
    else return
    e.preventDefault()
  }

  const activeItem = items[active]
  const activeSlide = slides[active]
  const captionTitle = activeItem ? `${activeItem.index} — ${activeItem.company}` : activeSlide?.title
  const captionSub = activeItem ? `${activeItem.role} · ${activeItem.meta}` : activeSlide?.caption

  return (
    <div
      ref={rootRef}
      className={["pl-root", className].filter(Boolean).join(" ")}
      style={{
        height,
        ["--pl-bg" as string]: background,
        ["--pl-ink" as string]: ink,
        ["--pl-muted" as string]: "color-mix(in srgb, var(--pl-ink) 60%, transparent)",
        ["--pl-line" as string]: "color-mix(in srgb, var(--pl-ink) 22%, transparent)",
        ["--pl-cw" as string]: size.cw + "px",
        ...style,
      }}
      data-drag={dragging ? "1" : "0"}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKey}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <style>{PL_CSS}</style>
      <svg className="pl-string" aria-hidden="true">
        <path ref={pathRef} fill="none" stroke={string} strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      {items.length > 0
        ? items.map((item, i) => (
            <div
              key={item.company}
              className="pl-card"
              data-i={i}
              data-on={i === active ? "1" : "0"}
              ref={(el) => void (cards.current[i] = el)}
              aria-hidden={i === active ? undefined : true}
            >
              <div className="pl-print">
                <ProductHighlightCard
                  category={`${item.index} — ${item.company}`}
                  categoryIcon={<Briefcase className="h-4 w-4" />}
                  title={item.role}
                  meta={item.meta}
                  description={item.description}
                  bullets={item.bullets}
                  focusArea={item.focusArea}
                  imageSrc={item.logo}
                  imageAlt={`${item.company} logo`}
                  accentColor={item.accent}
                  className="!w-full"
                  onViewCertificate={() => setCertModal(item)}
                />
              </div>
              <div className="pl-peg" />
            </div>
          ))
        : slides.map((sl, i) => (
            <div
              key={i}
              className="pl-card"
              data-i={i}
              data-on={i === active ? "1" : "0"}
              ref={(el) => void (cards.current[i] = el)}
              aria-hidden={i === active ? undefined : true}
            >
              <div className="pl-print" style={{ background: "#fbfaf7", padding: "10px 10px 0" }}>
                <div className="relative aspect-square overflow-hidden bg-[#d9d5cc]">
                  {sl.image ? (
                    <img
                      src={sl.image}
                      alt={sl.alt || sl.title || ""}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                      draggable={false}
                    />
                  ) : null}
                </div>
                <div className="flex h-[46px] items-center justify-center px-1.5 font-serif text-[15px] italic text-[#3b3833]">
                  {sl.title || ""}
                </div>
              </div>
              <div className="pl-peg" />
            </div>
          ))}

      <div className="pl-bar">
        <span className="pl-count" aria-hidden="true">
          <b>{pad2(active + 1)}</b> / {pad2(n)}
        </span>
        <button type="button" className="pl-btn" aria-label="Previous" onClick={() => step(-1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
        <button type="button" className="pl-btn" aria-label="Next" onClick={() => step(1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <div className="pl-sr" aria-live="polite">
        {"Item " + (active + 1) + " of " + n + (captionTitle ? ": " + captionTitle : "")}
      </div>

      {certModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${certModal.company} certificate`}
          onClick={() => setCertModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#101218] p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.12em]"
                  style={{ color: certModal.accent, fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {certModal.company}
                </p>
                <h4
                  className="text-sm font-bold text-white sm:text-base"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {certModal.role} — Certificate
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setCertModal(null)}
                aria-label="Close certificate"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={certModal.certificate}
              alt={`${certModal.company} certificate`}
              className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}
