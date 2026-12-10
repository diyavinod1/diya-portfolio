"use client";

import * as React from "react";

export interface FerrofluidBackgroundProps {
  /** Lightweight mode for gallery / card iframes (also auto-detected via `?card`). */
  card?: boolean;
  /** Render restrained editorial corner metadata. Defaults to false for clean backgrounds. */
  showChrome?: boolean;
  /** Magnetic attraction toward pointer. Defaults to true. */
  interactive?: boolean;
  className?: string;
}

const VERT = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uPtrActive;
uniform float uQuality; // 1.0 full, 0.5 card

in vec2 vUv;
out vec4 fragColor;

// Smooth polynomial min for organic liquid-metal blending
float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// 2D hash & value noise for subtle surface micro-ripples
float hash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Ferrofluid heightfield: orbiting magnetic lobes + radial spike ridges + pointer pull
float field(vec2 p, float t, vec2 ptr, float ptrOn, float qual) {
  // Primary central magnetic pool
  float d = length(p) - 0.34;

  // Orbiting ferro-lobes
  vec2 c1 = vec2(cos(t * 0.43), sin(t * 0.37)) * 0.36;
  vec2 c2 = vec2(cos(-t * 0.31 + 2.1), sin(t * 0.51 + 1.1)) * 0.44;
  vec2 c3 = vec2(sin(t * 0.27 + 4.0), cos(-t * 0.39 + 0.7)) * 0.38;
  d = smin(d, length(p - c1) - 0.19, 0.28);
  d = smin(d, length(p - c2) - 0.16, 0.26);
  d = smin(d, length(p - c3) - 0.15, 0.25);

  if (qual > 0.7) {
    vec2 c4 = vec2(cos(t * 0.61 + 3.4), sin(-t * 0.44 + 2.5)) * 0.52;
    d = smin(d, length(p - c4) - 0.11, 0.22);
  }

  // Pointer magnetic attractor
  if (ptrOn > 0.01) {
    float pd = length(p - ptr) - (0.14 + 0.04 * ptrOn);
    d = smin(d, pd, 0.34);
  }

  // Rosensweig-style magnetic spike harmonics along the perimeter
  float ang = atan(p.y, p.x);
  float r = length(p);
  float spikes = sin(ang * 9.0 + t * 1.1) * 0.032
               + sin(ang * 15.0 - t * 1.6 + r * 6.0) * 0.018;
  if (qual > 0.7) {
    spikes += noise(p * 4.5 + vec2(t * 0.35, -t * 0.28)) * 0.035;
  }

  float h = smoothstep(0.32, -0.34, d + spikes);
  return h;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0) * 1.65;
  vec2 ptr = (uPtr - 0.5) * vec2(aspect, 1.0) * 1.65;

  float t = uTime * 0.85;
  float eps = mix(0.014, 0.008, uQuality);

  float h  = field(p, t, ptr, uPtrActive, uQuality);
  float hx = field(p + vec2(eps, 0.0), t, ptr, uPtrActive, uQuality);
  float hy = field(p + vec2(0.0, eps), t, ptr, uPtrActive, uQuality);

  // Surface normal from heightfield gradient
  vec3 N = normalize(vec3((h - hx) / eps * 0.34, (h - hy) / eps * 0.34, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);

  // Two restrained editorial key/rim lights
  vec3 L1 = normalize(vec3(-0.55, 0.65, 0.78));
  vec3 L2 = normalize(vec3(0.72, -0.42, 0.55));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float spec1 = pow(max(dot(N, H1), 0.0), 64.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 36.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);

  // Liquid-metal base: deep obsidian core with chrome & warm-platinum highlights
  vec3 stage = vec3(0.024, 0.026, 0.033);
  vec3 ferroBase = vec3(0.045, 0.048, 0.058);
  vec3 chromeKey = vec3(0.86, 0.89, 0.94);
  vec3 warmRim = vec3(0.95, 0.84, 0.72);
  vec3 coolRim = vec3(0.42, 0.54, 0.68);

  float mask = smoothstep(0.06, 0.24, h);
  vec3 ferro = ferroBase
    + chromeKey * spec1 * 0.95
    + warmRim * spec2 * 0.38
    + mix(coolRim, chromeKey, 0.45) * fresnel * 0.55;

  // Subtle contour ridges inside the fluid pool
  float contour = smoothstep(0.92, 1.0, abs(sin(h * 18.0)));
  ferro += chromeKey * contour * 0.05 * mask;

  vec3 col = mix(stage, ferro, mask);

  // Soft radial vignette to anchor the editorial stage
  float vig = 1.0 - smoothstep(0.35, 1.25, length((uv - 0.5) * vec2(aspect * 0.75, 1.0)));
  col *= mix(0.68, 1.0, vig);

  // Subtle film grain
  float grain = (hash(uv * uRes + fract(uTime * 13.7)) - 0.5) * 0.016;
  col = max(col + grain, 0.0);

  fragColor = vec4(col, 1.0);
}`;

export default function FerrofluidBackground({
  card,
  showChrome = false,
  interactive = true,
  className = "",
}: FerrofluidBackgroundProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [isCardMode, setIsCardMode] = React.useState(Boolean(card));
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (card !== undefined) {
      setIsCardMode(card);
    } else {
      const params = new URLSearchParams(window.location.search);
      setIsCardMode(params.has("card"));
    }

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [card]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      antialias: false,
      alpha: false,
      depth: false,
      powerPreference: isCardMode ? "low-power" : "high-performance",
    });

    // Lightweight Canvas 2D fallback if WebGL2 is unavailable
    if (!gl) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      let raf2d = 0;
      let t = 0;
      const draw2d = () => {
        const w = (canvas.width = canvas.clientWidth || 1);
        const h = (canvas.height = canvas.clientHeight || 1);
        ctx.fillStyle = "#06070a";
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5 + Math.cos(t * 0.4) * w * 0.08;
        const cy = h * 0.5 + Math.sin(t * 0.35) * h * 0.08;
        const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.min(w, h) * 0.45);
        g.addColorStop(0, "rgba(210, 220, 235, 0.18)");
        g.addColorStop(0.45, "rgba(38, 42, 52, 0.45)");
        g.addColorStop(1, "rgba(6, 7, 10, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        if (!reducedMotion && !isCardMode) {
          t += 0.016;
          raf2d = requestAnimationFrame(draw2d);
        }
      };
      draw2d();
      return () => cancelAnimationFrame(raf2d);
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = vs && fs ? gl.createProgram() : null;
    if (!program || !vs || !fs) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uPtr = gl.getUniformLocation(program, "uPtr");
    const uPtrActive = gl.getUniformLocation(program, "uPtrActive");
    const uQuality = gl.getUniformLocation(program, "uQuality");
    const vao = gl.createVertexArray();

    let ptrTargetX = 0.5;
    let ptrTargetY = 0.5;
    let ptrX = 0.5;
    let ptrY = 0.5;
    let ptrActiveTarget = 0;
    let ptrActive = 0;

    const resize = () => {
      const dpr = isCardMode ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const cssW = Math.max(canvas.clientWidth, 1);
      const cssH = Math.max(canvas.clientHeight, 1);
      const w = Math.floor(cssW * dpr);
      const h = Math.floor(cssH * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || isCardMode) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        ptrTargetX = (e.clientX - rect.left) / Math.max(rect.width, 1);
        ptrTargetY = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
        ptrActiveTarget = 1;
      } else {
        ptrActiveTarget = 0;
      }
    };

    const onPointerLeave = () => {
      ptrActiveTarget = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let onScreen = true;
    let disposed = false;
    let raf = 0;
    let simTime = 2.4;
    let lastNow = performance.now();
    let lastDraw = 0;
    const minFrameMs = isCardMode ? 1000 / 30 : 0;

    const renderFrame = (now: number) => {
      raf = 0;
      if (disposed) return;

      if (minFrameMs > 0 && now - lastDraw < minFrameMs) {
        raf = requestAnimationFrame(renderFrame);
        return;
      }
      lastDraw = now;

      const dt = Math.min((now - lastNow) / 1000, 0.1);
      lastNow = now;
      if (!reducedMotion) {
        simTime += dt;
      }

      const ease = 1 - Math.exp(-dt * 6);
      ptrX += (ptrTargetX - ptrX) * ease;
      ptrY += (ptrTargetY - ptrY) * ease;
      ptrActive += (ptrActiveTarget - ptrActive) * ease;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, simTime);
      gl.uniform2f(uPtr, ptrX, ptrY);
      gl.uniform1f(uPtrActive, ptrActive);
      gl.uniform1f(uQuality, isCardMode ? 0.5 : 1.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!reducedMotion && onScreen && !document.hidden) {
        raf = requestAnimationFrame(renderFrame);
      }
    };

    const syncRun = () => {
      const want = !reducedMotion && onScreen && !document.hidden && !disposed;
      if (want && !raf) {
        lastNow = performance.now();
        raf = requestAnimationFrame(renderFrame);
      } else if (!want && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1]?.isIntersecting ?? true;
      syncRun();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", syncRun);

    // Paint initial frame immediately
    renderFrame(performance.now());
    syncRun();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", syncRun);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [isCardMode, interactive, reducedMotion]);

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#06070a] ${className}`}
      aria-hidden={!showChrome}
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full"
        style={{ width: "100%", height: "100%" }}
      />
      {showChrome && !isCardMode && (
        <div className="pointer-events-none absolute inset-x-0 bottom-5 flex items-center justify-between px-6 text-[10px] uppercase tracking-[0.24em] text-white/40">
          <span>Kexsio · Ferrofluid</span>
          <span>Magnetic Field</span>
        </div>
      )}
    </div>
  );
}
