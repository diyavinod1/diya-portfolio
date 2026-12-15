"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type JourneyItem = {
  id: string;
  year: string;
  heading: string;
  subheading?: string;
  content: string;
  order: number;
};

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  topItems?: JourneyItem[];
  bottomItems?: JourneyItem[];
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  duration?: number;
  scrollDuration?: number;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);
  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

const DEFAULT_TOP_ITEMS: JourneyItem[] = [
  {
    id: "2022-spark",
    year: "2022",
    heading: "THE FIRST SPARK",
    subheading: "My introduction to coding.",
    content:
      "This was where I first stepped into the world of programming. What started as an introduction to writing code slowly turned into an interest in understanding what technology could make possible.",
    order: 1,
  },
  {
    id: "2024-website",
    year: "2024",
    heading: "MY FIRST WEBSITE",
    subheading: "Taking my ideas beyond the terminal.",
    content:
      "I built and deployed my first website. For the first time, something I created was accessible beyond my own computer. It gave me a glimpse of what it meant to build and share something real.",
    order: 3,
  },
  {
    id: "2026-mindset",
    year: "2026",
    heading: "THE PROBLEM-SOLVING MINDSET",
    subheading: "Sharpening the fundamentals.",
    content:
      "I began focusing seriously on Data Structures and Algorithms, strengthening my problem-solving skills and learning to approach challenges with better logic, efficiency and precision.",
    order: 5,
  },
];

const DEFAULT_BOTTOM_ITEMS: JourneyItem[] = [
  {
    id: "2023-learning",
    year: "2023 – 2024",
    heading: "LEARNING BY BUILDING",
    subheading: "From writing code to creating things.",
    content:
      "I started experimenting with Python, building small games and working on beginner projects. It was my first experience turning ideas into something I could actually interact with.",
    order: 2,
  },
  {
    id: "2025-beyond",
    year: "2025",
    heading: "THINKING BEYOND CODE",
    subheading: "From building projects to solving problems.",
    content:
      "My perspective started changing. Instead of simply asking what I could build, I began looking at real-world problems and exploring how technology could help solve them.",
    order: 4,
  },
];

export default function Timeline({
  title = "The Journey",
  periodLabel = "2022 — 2026",
  topItems = DEFAULT_TOP_ITEMS,
  bottomItems = DEFAULT_BOTTOM_ITEMS,
  textColor = "#ffffff",
  mutedTextColor = "#a1a1aa",
  activeColor = "#ff5f00",
  backgroundColor = "#0a0a0a",
  imageUrl = "/assets/diya_word.jpeg",
  imageAlt = "Diya Vinod",
  duration,
  scrollDuration = 1.2,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);
  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  const allItems = [...topItems, ...bottomItems].sort((a, b) => a.order - b.order);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const isMobile = window.innerWidth < 600;
      const lineWidth = isMobile ? "88%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = "bottom bottom";
      const lineEnd = "90% bottom";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: slideEnd,
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });

      tl.fromTo(
        wholeSliderRef.current,
        { x: 0 },
        {
          x: () => {
            const el = wholeSliderRef.current;
            if (!el) return 0;
            return -(el.scrollWidth - window.innerWidth + window.innerWidth * 0.04);
          },
        },
      );

      if (reducedMotion) {
        gsap.set(".journey-line", { width: lineWidth });
        return;
      }

      gsap.to(".journey-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: lineStart,
          end: lineEnd,
          scrub: true,
        },
      });
    },
    { dependencies: [reducedMotion], scope: sectionRef },
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (reducedMotion) {
        allItems.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
          gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: "transform" });
          gsap.set(`.description-${item.id}`, {
            opacity: 1,
            clearProps: "transform",
          });
        });
        return;
      }

      allItems.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: "bottom bottom",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.title-${item.id}`, { opacity: 1 });
        gsap.set(`.description-${item.id}`, { opacity: 1 });
      });

      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      allItems.forEach((item) => {
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
          type: "words, lines",
          mask: "lines",
        });

        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: "words, lines",
          mask: "lines",
        });
      });

      const createItemTimeline = (
        item: JourneyItem,
        startPos: number,
        endPos: number,
      ) => {
        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const titleLines = titleSplits[item.id]?.lines || [];
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const isTop = topItems.some((topItem) => topItem.id === item.id);
        if (!isTop) {
          gsap.set(lineSelector, { transformOrigin: "top top" });
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${startPos}% 30%`,
            end: `${endPos}% 50%`,
            scrub: true,
          },
        });

        timeline
          .to(lineSelector, {
            scaleY: 1,
            duration: normalizedDuration * 0.4,
          })
          .to(
            dotSelector,
            {
              scale: 1,
              duration: normalizedDuration * 0.4,
            },
            "<",
          )
          .fromTo(
            titleLines,
            { y: 100 },
            {
              y: 0,
              delay: -0.8 * normalizedDuration,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
          )
          .fromTo(
            descriptionLines,
            { y: 100 },
            {
              y: 0,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: "power2.out",
            },
            "<",
          );

        return timeline;
      };

      const total = allItems.length;
      allItems.forEach((item, index) => {
        const span = window.innerWidth < 600 ? 48 : 54;
        const startPos = Math.round(4 + (index / Math.max(1, total - 1)) * span);
        const endPos = Math.min(78, startPos + 16);
        createItemTimeline(item, startPos, endPos);
      });

      let lastWidth = window.innerWidth;
      const handleResize = () => {
        if (window.innerWidth !== lastWidth) {
          lastWidth = window.innerWidth;
          ScrollTrigger.refresh();
        }
      };
      window.addEventListener("resize", handleResize);

      return () => {
        Object.values(titleSplits).forEach((split) => split?.revert?.());
        Object.values(descriptionSplits).forEach((split) => split?.revert?.());
        window.removeEventListener("resize", handleResize);
      };
    },
    { dependencies: [normalizedDuration, reducedMotion, allItems.length], scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative h-[280vw] w-full max-[600px]:h-[480vh]"
      style={sectionStyle}
    >
      <div className="sticky top-[0%] h-screen w-screen overflow-hidden pt-[6%] max-[600px]:top-[5%]">
        <div
          ref={wholeSliderRef}
          className="flex h-[40vw] w-max items-center gap-[5vw] px-[5vw] max-[600px]:h-[82vh] max-[600px]:px-[7vw]"
        >
          <div className="h-full w-[26vw] shrink-0 overflow-hidden rounded-[1vw] max-[600px]:h-[65vw] max-[600px]:w-[80vw] max-[600px]:rounded-[5vw]">
            <img
              src={imageUrl}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative h-full w-full">
            <div className="absolute left-0 top-[49%] flex h-fit w-full -translate-y-1/2 items-center">
              <div
                className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:h-[2vw] max-[600px]:w-[2vw]"
                style={activeStyle}
              />
              <div
                className="journey-line h-px w-[0%] rounded-full"
                style={activeStyle}
              />
              <div
                className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:h-[2vw] max-[600px]:w-[2vw]"
                style={activeStyle}
              />
            </div>

            {/* Top row */}
            <div className="flex h-1/2 w-full items-center justify-start gap-[2vw]">
              <div className="h-full w-[22vw] shrink-0 pt-[2vw] max-[600px]:h-fit max-[600px]:w-[48vw] max-[600px]:pt-[5vw]">
                <h2
                  className="w-[85%] text-[2.8vw] font-bold leading-[0.98] max-[600px]:text-[8vw]"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {title}
                </h2>
              </div>

              <div className="flex h-full gap-x-[18vw] max-[600px]:gap-x-[44vw]">
                {topItems.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[38vw] shrink-0 px-[2.5vw] max-[600px]:flex max-[600px]:w-[82vw] max-[600px]:flex-col max-[600px]:px-[6vw]"
                  >
                    <div className="pointer-events-none absolute bottom-0 left-0 top-0 h-full w-full">
                      <div
                        className={`relative aspect-square size-[1vw] -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw] jd-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`h-[94%] w-px origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="mt-[-1vw] space-y-[0.75vw] max-[600px]:mt-[-2vw] max-[600px]:space-y-[2vw]">
                      <div className={`title-${item.id}`}>
                        <span
                          className="block text-[1.1vw] font-semibold tracking-[0.12em] uppercase max-[600px]:text-[3.8vw]"
                          style={{ color: activeColor, fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {item.year}
                        </span>
                        <h4
                          className="mt-[0.2vw] text-[1.85vw] font-bold leading-[1.08] max-[600px]:text-[5.8vw]"
                          style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                          {item.heading}
                        </h4>
                      </div>
                      <div
                        className={`description-${item.id} w-[95%] space-y-[0.4vw] max-[600px]:w-[92%]`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.subheading && (
                          <p className="text-[1.25vw] font-semibold text-white/90 max-[600px]:text-[4.2vw]">
                            {item.subheading}
                          </p>
                        )}
                        <p
                          className="text-[1.12vw] leading-[1.4] max-[600px]:text-[4vw]"
                          style={mutedTextStyle}
                        >
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom row */}
            <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[22vw] shrink-0 pt-[2vw] max-[600px]:w-[48vw] max-[600px]:pt-[5vw]">
                <p
                  className="text-[1.4vw] leading-none max-[600px]:text-[4vw]"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="ml-[28vw] flex h-full gap-x-[18vw] pr-[6vw] max-[600px]:ml-[24vw] max-[600px]:gap-x-[44vw]">
                {bottomItems.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[38vw] shrink-0 px-[2.5vw] max-[600px]:w-[82vw] max-[600px]:px-[6vw]"
                  >
                    <div className="pointer-events-none absolute bottom-[-1%] left-0 h-full w-full">
                      <div
                        className={`h-[94%] w-px origin-top rounded-full max-[600px]:h-full jl-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`relative aspect-square size-[1vw] w-auto -translate-x-1/2 rounded-full max-[600px]:size-[2.5vw] jd-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="flex h-full w-full flex-col justify-end space-y-[0.75vw] max-[600px]:space-y-[2vw]">
                      <div className={`title-${item.id}`}>
                        <span
                          className="block text-[1.1vw] font-semibold tracking-[0.12em] uppercase max-[600px]:text-[3.8vw]"
                          style={{ color: activeColor, fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {item.year}
                        </span>
                        <h4
                          className="mt-[0.2vw] text-[1.85vw] font-bold leading-[1.08] max-[600px]:text-[5.8vw]"
                          style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                          {item.heading}
                        </h4>
                      </div>
                      <div
                        className={`description-${item.id} w-[95%] space-y-[0.4vw] max-[600px]:w-[92%]`}
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {item.subheading && (
                          <p className="text-[1.25vw] font-semibold text-white/90 max-[600px]:text-[4.2vw]">
                            {item.subheading}
                          </p>
                        )}
                        <p
                          className="text-[1.12vw] leading-[1.4] max-[600px]:text-[4vw]"
                          style={mutedTextStyle}
                        >
                          {item.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
