"use client";

import * as React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProductHighlightCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  categoryIcon: React.ReactNode;
  category: string;
  title: string;
  meta?: string;
  description: string;
  bullets?: string[];
  focusArea?: string;
  imageSrc: string;
  imageAlt: string;
  accentColor?: string;
  onViewCertificate?: () => void;
}

export const ProductHighlightCard = React.forwardRef<HTMLDivElement, ProductHighlightCardProps>(
  (
    {
      className,
      categoryIcon,
      category,
      title,
      meta,
      description,
      bullets,
      focusArea,
      imageSrc,
      imageAlt,
      accentColor = "#38bdf8",
      onViewCertificate,
      ...props
    },
    ref,
  ) => {
    const cardW = 460;
    const cardH = 440;

    const mouseX = useMotionValue(cardW / 2);
    const mouseY = useMotionValue(cardH / 2);
    const isHovered = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent<HTMLDivElement>) => {
      const { left, top, width, height } = currentTarget.getBoundingClientRect();
      mouseX.set(((clientX - left) / Math.max(1, width)) * cardW);
      mouseY.set(((clientY - top) / Math.max(1, height)) * cardH);
      isHovered.set(1);
    };

    const handleMouseLeave = () => {
      mouseX.set(cardW / 2);
      mouseY.set(cardH / 2);
      isHovered.set(0);
    };

    const rotateX = useTransform(mouseY, [0, cardH], [9, -9]);
    const rotateY = useTransform(mouseX, [0, cardW], [-9, 9]);

    const springConfig = { stiffness: 280, damping: 22 };
    const springRotateX = useSpring(rotateX, springConfig);
    const springRotateY = useSpring(rotateY, springConfig);

    const glowX = useTransform(mouseX, [0, cardW], [0, 100]);
    const glowY = useTransform(mouseY, [0, cardH], [0, 100]);
    const glowOpacity = useSpring(useTransform(isHovered, [0, 1], [0.18, 0.75]), springConfig);
    const glowBackground = useMotionTemplate`radial-gradient(240px circle at ${glowX}% ${glowY}%, ${accentColor}44, transparent 65%)`;

    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
          perspective: 1000,
        }}
        className={cn(
          "relative flex min-h-[320px] w-[330px] flex-col rounded-2xl border border-white/12 bg-[#0d0f14] shadow-2xl transition-shadow duration-300 sm:w-[440px] md:w-[460px]",
          className,
        )}
        {...props}
      >
        <div
          style={{
            transform: "translateZ(20px)",
            transformStyle: "preserve-3d",
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 50px -24px ${accentColor}38`,
          }}
          className="relative m-2.5 flex flex-1 flex-col rounded-xl border border-white/10 bg-[#12151d]/95"
        >
          {/* Diagonal / grid texture */}
          <div className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(to_right,#ffffff0b_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0b_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_65%,transparent_100%)]" />

          {/* Unique magnetic glow following pointer */}
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-xl"
            style={{
              opacity: glowOpacity,
              background: glowBackground,
            }}
          />

          <div className="relative z-10 flex flex-1 flex-col justify-between gap-2.5 p-3.5 sm:p-4">
            <div>
              {/* Category / Company */}
              <div className="flex items-center space-x-2" style={{ color: accentColor }}>
                {categoryIcon}
                <span
                  className="text-xs font-bold uppercase tracking-[0.14em]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {category}
                </span>
              </div>

              {/* Role Title */}
              <h3
                className="mt-1.5 text-lg font-extrabold uppercase tracking-tight text-white sm:text-xl"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {title}
              </h3>

              {meta && (
                <p
                  className="mt-0.5 text-[11px] text-[#9ca3af]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {meta}
                </p>
              )}

              <p
                className="mt-2 max-w-[88%] text-[11.5px] leading-snug text-[#d4d4d4]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {description}
              </p>

              {bullets && bullets.length > 0 && (
                <ul
                  className="mt-2 max-w-[74%] space-y-0.5 text-[11px] leading-snug text-[#cfcfcf]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {bullets.slice(0, 4).map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Bottom bar: Focus area + View Certificate button */}
            <div className="relative z-20 flex flex-col items-start gap-2 pr-28">
              {focusArea && (
                <p
                  className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#9ca3af]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span className="text-white">Focus:</span> {focusArea}
                </p>
              )}

              {onViewCertificate && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewCertificate();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0a0a0a] transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: accentColor,
                    fontFamily: "'Space Grotesk', sans-serif",
                    boxShadow: `0 8px 20px -6px ${accentColor}88`,
                  }}
                >
                  <span>View Certificate</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.3} />
                </button>
              )}
            </div>
          </div>

          {/* Floating 3D Company Logo */}
          <motion.div
            style={{ transform: "translateZ(50px)" }}
            whileHover={{ scale: 1.06, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="pointer-events-none absolute right-3 bottom-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/95 p-2 shadow-2xl sm:right-4 sm:bottom-4 sm:h-24 sm:w-24"
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-contain"
              draggable={false}
            />
          </motion.div>
        </div>
      </motion.div>
    );
  },
);

ProductHighlightCard.displayName = "ProductHighlightCard";

export default ProductHighlightCard;
