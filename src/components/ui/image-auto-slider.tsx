"use client";

import * as React from "react";
import { X, Briefcase } from "lucide-react";
import { IconFolder, type FolderIcon } from "@/components/ui/icon-folder";
import { type InternshipItem } from "@/components/ui/internship-book";
import { ProductHighlightCard } from "@/components/ui/product-card";

export type FolderSliderItem = {
  title: string;
  tags: string[];
  icons: FolderIcon[];
};

export interface FolderAutoSliderProps {
  folders: FolderSliderItem[];
  /** Continuous scroll progress from 0 to folders.length - 1 */
  progress: number;
}

export function FolderAutoSlider({ folders, progress }: FolderAutoSliderProps) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const [viewportW, setViewportW] = React.useState(1120);

  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => setViewportW(el.clientWidth || window.innerWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardW = Math.min(340, Math.max(250, viewportW * (viewportW < 640 ? 0.72 : 0.3)));
  const gap = viewportW < 640 ? 20 : 36;
  const step = cardW + gap;
  const clamped = Math.max(0, Math.min(folders.length - 1, progress));
  const translateX = viewportW / 2 - cardW / 2 - clamped * step;

  return (
    <div className="relative w-full">
      <div
        ref={viewportRef}
        className="relative w-full overflow-x-hidden py-6"
        style={{
          mask: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
          WebkitMask: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        <div
          className="flex items-center will-change-transform"
          style={{
            gap: `${gap}px`,
            transform: `translate3d(${translateX.toFixed(2)}px, 0, 0)`,
            transition: "transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {folders.map((folder, idx) => {
            const dist = Math.abs(idx - clamped);
            const focus = Math.max(0, 1 - dist);
            const scale = 0.88 + 0.14 * focus;
            const opacity = 0.38 + 0.62 * focus;

            return (
              <div
                key={folder.title}
                className="flex shrink-0 flex-col items-center justify-center transition-all duration-300 hover:brightness-110"
                style={{
                  width: `${cardW}px`,
                  transform: `scale(${scale.toFixed(4)})`,
                  opacity,
                }}
              >
                <IconFolder
                  title={folder.title}
                  tags={folder.tags}
                  icons={folder.icons}
                  theme="dark"
                  defaultOpen={focus > 0.65}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export interface InternshipAutoSliderProps {
  items: InternshipItem[];
  /** Continuous scroll progress from 0 to items.length - 1 */
  progress: number;
}

export function InternshipAutoSlider({ items, progress }: InternshipAutoSliderProps) {
  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const [viewportW, setViewportW] = React.useState(1120);
  const [certModal, setCertModal] = React.useState<InternshipItem | null>(null);

  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => setViewportW(el.clientWidth || window.innerWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardW = viewportW < 640 ? 330 : viewportW < 768 ? 440 : 460;
  const gap = viewportW < 640 ? 22 : 36;
  const step = cardW + gap;
  const clamped = Math.max(0, Math.min(items.length - 1, progress));
  const translateX = viewportW / 2 - cardW / 2 - clamped * step;

  return (
    <div className="relative w-full">
      <div
        ref={viewportRef}
        className="relative w-full overflow-x-hidden py-6"
        style={{
          mask: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
          WebkitMask: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        <div
          className="flex items-center will-change-transform"
          style={{
            gap: `${gap}px`,
            transform: `translate3d(${translateX.toFixed(2)}px, 0, 0)`,
            transition: "transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {items.map((item, idx) => {
            const dist = Math.abs(idx - clamped);
            const focus = Math.max(0, 1 - dist);
            const scale = 0.92 + 0.08 * focus;
            const opacity = 0.45 + 0.55 * focus;

            return (
              <div
                key={item.company}
                className="shrink-0 transition-opacity duration-300"
                style={{
                  transform: `scale(${scale.toFixed(4)})`,
                  opacity,
                }}
              >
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
                  onViewCertificate={() => setCertModal(item)}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Modal */}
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
  );
}

export const Component = InternshipAutoSlider;
export default InternshipAutoSlider;
