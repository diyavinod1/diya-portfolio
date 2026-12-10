"use client";

import React, { useEffect, useRef, useState } from "react";
import { IconFolder, type FolderIcon } from "@/components/ui/icon-folder";

export interface FolderCarouselItem {
  title: string;
  tags: string[];
  icons: FolderIcon[];
}

export interface Folder3DCarouselProps {
  folders: FolderCarouselItem[];
  /** Scroll-driven target index (0 .. folders.length - 1). */
  activeProgress: number;
  className?: string;
}

export function Folder3DCarousel({
  folders,
  activeProgress,
  className = "",
}: Folder3DCarouselProps) {
  const cardCount = folders.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);

  const progress = useRef<number>(activeProgress);
  const targetProgress = useRef<number>(activeProgress);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const [metrics, setMetrics] = useState({
    cardW: 400,
    cardH: 300,
  });

  useEffect(() => {
    targetProgress.current = activeProgress;
  }, [activeProgress]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const ry = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const w = containerRef.current?.clientWidth || window.innerWidth;
      const cardW = Math.min(420, Math.max(300, Math.round(w * 0.36)));
      const cardH = 300;
      setMetrics({ cardW, cardH });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const renderLoop = () => {
      progress.current += (targetProgress.current - progress.current) * 0.1;
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

      const cardEls = cardsRefs.current;
      const h = containerRef.current?.clientHeight || window.innerHeight;
      const { cardH } = metrics;
      const virtualActiveIndex = progress.current;

      for (let i = 0; i < cardCount; i++) {
        const card = cardEls[i];
        if (!card) continue;

        let offset = i - virtualActiveIndex;
        const halfCount = cardCount / 2;
        while (offset > halfCount) offset -= cardCount;
        while (offset < -halfCount) offset += cardCount;

        const absOffset = Math.abs(offset);
        const sign = Math.sign(offset);

        if (absOffset > 2.6) {
          card.style.visibility = "hidden";
          continue;
        } else {
          card.style.visibility = "visible";
        }

        const gap = 44;
        const peekAmount = -55;
        const D = 1350;

        let y = 0;
        let z = 0;
        let rot = 0;

        if (absOffset <= 1) {
          const t = absOffset;
          const easedT = t * t * (3 - 2 * t);
          const targetY = cardH + gap;
          y = -sign * (easedT * targetY);
          z = 260 + easedT * (100 - 260);
          rot = easedT * 118;
        } else if (absOffset <= 2) {
          const t = absOffset - 1;
          const easedT = t * t * (3 - 2 * t);
          const yStart = cardH + gap;
          const zStart = 100;
          const rotStart = 118;
          const zEnd = -120;
          const rotEnd = 165;
          const sEnd = D / (D - zEnd);
          const yEnd = (h / 2 - peekAmount) / sEnd - cardH / 2;
          const currentY = yStart + easedT * (yEnd - yStart);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd - zStart);
          rot = rotStart + easedT * (rotEnd - rotStart);
        } else {
          const t = Math.min(absOffset - 2, 1);
          const easedT = t * t * (3 - 2 * t);
          const zStart = -120;
          const rotStart = 165;
          const zEnd3 = -280;
          const rotEnd3 = 188;
          const sEnd2 = D / (D - zStart);
          const yEnd2 = (h / 2 - peekAmount) / sEnd2 - cardH / 2;
          const sEnd3 = D / (D - zEnd3);
          const yEnd3 = (h / 2 + 120) / sEnd3 + cardH / 2;
          const currentY = yEnd2 + easedT * (yEnd3 - yEnd2);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd3 - zStart);
          rot = rotStart + easedT * (rotEnd3 - rotStart);
        }

        const localCardRotation = -sign * rot;
        const centerFactor = Math.max(0, 1 - absOffset);
        const maxTiltY = 12;
        const maxTiltX = 10;

        const activeTiltX = -mouse.current.y * maxTiltX * centerFactor;
        const activeTiltY = mouse.current.x * maxTiltY * centerFactor;

        const totalRotX = localCardRotation + activeTiltX;
        const totalRotY = activeTiltY;

        card.style.zIndex = Math.round(z + 500).toString();
        card.style.opacity = String(Math.max(0, 1 - Math.max(0, absOffset - 1.5) * 0.85));
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-2deg)`;
      }
    };

    const tick = () => {
      renderLoop();
      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId.current);
  }, [metrics, cardCount]);

  return (
    <div
      ref={containerRef}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden select-none ${className}`}
    >
      <div
        className="relative flex h-full w-full items-center justify-center"
        style={{ perspective: "1350px" }}
      >
        <div
          className="relative"
          style={{
            width: `${metrics.cardW}px`,
            height: `${metrics.cardH}px`,
            transformStyle: "preserve-3d",
          }}
        >
          {folders.map((folder, i) => (
            <div
              key={folder.title}
              ref={(el) => {
                cardsRefs.current[i] = el;
              }}
              className="absolute inset-0 flex items-center justify-center"
              style={{
                width: `${metrics.cardW}px`,
                height: `${metrics.cardH}px`,
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            >
              <IconFolder
                theme="dark"
                title={folder.title}
                tags={folder.tags}
                icons={folder.icons}
                spread={62}
                defaultOpen
                showPill
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Folder3DCarousel;
