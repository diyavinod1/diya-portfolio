"use client";

import * as React from "react";
import { ChevronDown, Disc3, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";

export type MusicTrack = {
  title: string;
  src: string;
};

const DEFAULT_TRACKS: MusicTrack[] = [
  {
    title: "Midnight Lo-fi",
    src: "/assets/music.mp3",
  },
];

const STORAGE_PAUSED_KEY = "portfolio_music_user_paused";
const STORAGE_VOLUME_KEY = "portfolio_music_volume";

const GLASS_CSS = `
.lgm-shell {
  position: fixed;
  right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom));
  z-index: 60;
  font-family: "Space Grotesk", system-ui, -apple-system, sans-serif;
}

.lgm-glass {
  position: relative;
  overflow: hidden;
  color: #f8fafc;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.16) 0%,
    rgba(255, 255, 255, 0.05) 48%,
    rgba(255, 255, 255, 0.12) 100%
  );
  background-color: rgba(14, 16, 24, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow:
    0 12px 32px -8px rgba(0, 0, 0, 0.42),
    0 2px 10px -2px rgba(0, 0, 0, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    inset 0 -1px 0 rgba(255, 255, 255, 0.12),
    inset 1px 0 0 rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(22px) saturate(185%) brightness(1.05);
  -webkit-backdrop-filter: blur(22px) saturate(185%) brightness(1.05);
  transition:
    width 0.36s cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 0.36s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .lgm-glass {
    background-color: rgba(18, 21, 30, 0.86);
  }
}

.lgm-glass:hover {
  border-color: rgba(255, 255, 255, 0.42);
  box-shadow:
    0 16px 38px -8px rgba(0, 0, 0, 0.48),
    0 4px 14px -2px rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    inset 0 -1px 0 rgba(255, 255, 255, 0.16);
}

.lgm-idle-float {
  animation: lgm-float 5.5s ease-in-out infinite;
}

@keyframes lgm-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-2.5px); }
}

.lgm-sheen {
  position: absolute;
  inset: -40% -60%;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 38%,
    rgba(255, 255, 255, 0.18) 50%,
    transparent 62%
  );
  transform: translateX(-55%);
  animation: lgm-shimmer 9s ease-in-out infinite;
}

@keyframes lgm-shimmer {
  0%, 65% { transform: translateX(-60%); opacity: 0; }
  80% { opacity: 0.9; }
  100% { transform: translateX(60%); opacity: 0; }
}

.lgm-disc-spin {
  animation: lgm-spin 7s linear infinite;
}

@keyframes lgm-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.lgm-eq-bar {
  width: 2px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  transition: height 0.2s ease, opacity 0.2s ease;
}

.lgm-eq-playing .lgm-eq-bar:nth-child(1) {
  animation: lgm-eq 0.9s ease-in-out infinite;
}
.lgm-eq-playing .lgm-eq-bar:nth-child(2) {
  animation: lgm-eq 0.72s ease-in-out 0.18s infinite;
}
.lgm-eq-playing .lgm-eq-bar:nth-child(3) {
  animation: lgm-eq 0.84s ease-in-out 0.34s infinite;
}

@keyframes lgm-eq {
  0%, 100% { height: 4px; opacity: 0.65; }
  50% { height: 12px; opacity: 1; }
}

.lgm-range {
  -webkit-appearance: none;
  appearance: none;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.24);
  outline: none;
  cursor: pointer;
}

.lgm-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
}

.lgm-range::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border: 0;
  border-radius: 999px;
  background: #ffffff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
}

@media (prefers-reduced-motion: reduce) {
  .lgm-idle-float,
  .lgm-sheen,
  .lgm-disc-spin,
  .lgm-eq-playing .lgm-eq-bar {
    animation: none !important;
  }
  .lgm-glass {
    transition: none;
  }
}
`;

export interface LiquidGlassMusicPlayerProps {
  tracks?: MusicTrack[];
  className?: string;
}

export function LiquidGlassMusicPlayer({
  tracks = DEFAULT_TRACKS,
  className = "",
}: LiquidGlassMusicPlayerProps) {
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [expanded, setExpanded] = React.useState(false);
  const [trackIndex, setTrackIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [volume, setVolume] = React.useState<number>(() => {
    if (typeof window === "undefined") return 0.45;
    const saved = window.sessionStorage.getItem(STORAGE_VOLUME_KEY);
    const parsed = saved !== null ? parseFloat(saved) : NaN;
    return Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0.45;
  });
  const [muted, setMuted] = React.useState(false);
  const [hasError, setHasError] = React.useState(false);

  const userPausedRef = React.useRef<boolean>(
    typeof window !== "undefined" &&
      window.sessionStorage.getItem(STORAGE_PAUSED_KEY) === "true",
  );
  const startedOnceRef = React.useRef(false);

  const safeTracks = tracks.length > 0 ? tracks : DEFAULT_TRACKS;
  const activeTrack = safeTracks[trackIndex % safeTracks.length];

  // Create and maintain a single shared Audio instance across the entire app
  React.useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.loop = safeTracks.length === 1;
    audio.volume = volume;
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setProgress(Math.min(1, Math.max(0, audio.currentTime / audio.duration)));
      }
    };
    const onEnded = () => {
      if (safeTracks.length > 1) {
        setTrackIndex((i) => (i + 1) % safeTracks.length);
      }
    };
    const onError = () => {
      setHasError(true);
      setIsPlaying(false);
    };
    const onCanPlay = () => setHasError(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audio.addEventListener("canplay", onCanPlay);

    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("canplay", onCanPlay);
      audio.src = "";
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeTracks.length]);

  // Load current track src when trackIndex changes
  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !activeTrack?.src) return;
    const wasPlaying = !audio.paused;
    audio.src = activeTrack.src;
    setProgress(0);
    if (wasPlaying && !userPausedRef.current) {
      audio.play().catch(() => {});
    }
  }, [activeTrack?.src]);

  // Sync volume & mute
  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_VOLUME_KEY, String(volume));
    }
  }, [volume, muted]);

  // Start playback on the visitor's first intentional interaction unless they paused it
  React.useEffect(() => {
    const tryStartOnInteraction = () => {
      if (startedOnceRef.current || userPausedRef.current) {
        cleanup();
        return;
      }
      const audio = audioRef.current;
      if (!audio || !activeTrack?.src) return;
      startedOnceRef.current = true;
      audio
        .play()
        .then(() => {
          cleanup();
        })
        .catch(() => {
          // If the browser blocked or audio wasn't ready, allow a subsequent interaction
          startedOnceRef.current = false;
        });
    };

    const cleanup = () => {
      window.removeEventListener("pointerdown", tryStartOnInteraction, true);
      window.removeEventListener("keydown", tryStartOnInteraction, true);
    };

    if (!userPausedRef.current) {
      window.addEventListener("pointerdown", tryStartOnInteraction, { capture: true, passive: true });
      window.addEventListener("keydown", tryStartOnInteraction, { capture: true, passive: true });
    }

    return cleanup;
  }, [activeTrack?.src]);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    startedOnceRef.current = true;
    if (audio.paused) {
      userPausedRef.current = false;
      window.sessionStorage.setItem(STORAGE_PAUSED_KEY, "false");
      audio.play().catch(() => setHasError(true));
    } else {
      userPausedRef.current = true;
      window.sessionStorage.setItem(STORAGE_PAUSED_KEY, "true");
      audio.pause();
    }
  };

  const stepTrack = (dir: -1 | 1) => {
    if (safeTracks.length <= 1) return;
    setTrackIndex((i) => (i + dir + safeTracks.length) % safeTracks.length);
  };

  return (
    <div className={`lgm-shell ${className}`}>
      <style>{GLASS_CSS}</style>

      <div
        className={`lgm-glass ${!expanded ? "lgm-idle-float" : ""}`}
        style={{
          width: expanded ? 244 : 108,
          borderRadius: expanded ? 20 : 999,
          textShadow: "0 1px 4px rgba(0, 0, 0, 0.45)",
        }}
        role="region"
        aria-label="Ambient music player"
      >
        <div className="lgm-sheen" aria-hidden="true" />

        {!expanded ? (
          <div className="relative z-10 flex h-10 items-center justify-between px-2">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Expand music player"
              className="flex h-7 w-7 items-center justify-center rounded-full text-white/95 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
            >
              <Disc3 className={`h-4 w-4 ${isPlaying ? "lgm-disc-spin" : ""}`} />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause music" : "Play music"}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-label="Open player controls"
              className={`flex h-7 w-6 items-end justify-center gap-[2.5px] pb-[7px] ${isPlaying ? "lgm-eq-playing" : ""}`}
            >
              <span className="lgm-eq-bar" style={{ height: isPlaying ? 8 : 4, opacity: isPlaying ? 1 : 0.55 }} />
              <span className="lgm-eq-bar" style={{ height: isPlaying ? 11 : 6, opacity: isPlaying ? 1 : 0.55 }} />
              <span className="lgm-eq-bar" style={{ height: isPlaying ? 7 : 4, opacity: isPlaying ? 1 : 0.55 }} />
            </button>
          </div>
        ) : (
          <div className="relative z-10 flex flex-col gap-2.5 p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <Disc3 className={`h-4 w-4 shrink-0 text-white/90 ${isPlaying ? "lgm-disc-spin" : ""}`} />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold tracking-tight text-white">
                    {activeTrack.title}
                  </p>
                  <p className="text-[10px] text-white/70">
                    {hasError ? "Audio unavailable" : isPlaying ? "Playing" : "Paused"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse music player"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/85 transition hover:bg-white/20"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Subtle progress hairline */}
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white/90 transition-[width] duration-200"
                style={{ width: `${(progress * 100).toFixed(1)}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {safeTracks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => stepTrack(-1)}
                    aria-label="Previous track"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
                  >
                    <SkipBack className="h-3.5 w-3.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" />
                  )}
                </button>

                {safeTracks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => stepTrack(1)}
                    aria-label="Next track"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
                  >
                    <SkipForward className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute" : "Mute"}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  {muted || volume === 0 ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const next = parseFloat(e.target.value);
                    setMuted(false);
                    setVolume(next);
                  }}
                  aria-label="Volume"
                  className="lgm-range w-16"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LiquidGlassMusicPlayer;
