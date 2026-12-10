"use client";

import { useEffect, useRef } from "react";

/*
 * The sticker sheet: 22 flat cartoon stickers, each in a 100 × 100 box with a black outline. `sticker()` cuts
 * one out: a white border round its outline and a soft shadow under it, as an SVG data URL, so the browser
 * draws it once and only moves it after that.
 */

const O = `stroke="#121212" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`;

const face = (cx: number, cy: number, s = 1) =>
  `<ellipse cx="${cx - 9 * s}" cy="${cy - 4 * s}" rx="${3.2 * s}" ry="${4.6 * s}" fill="#121212"/><ellipse cx="${cx + 9 * s}" cy="${cy - 4 * s}" rx="${3.2 * s}" ry="${4.6 * s}" fill="#121212"/><path d="M${cx - 12 * s} ${cy + 6 * s} Q${cx} ${cy + 17 * s} ${cx + 12 * s} ${cy + 6 * s}" fill="none" ${O}/>`;

export const art: Record<string, string> = {
  lollipop: `<rect x="46.5" y="52" width="7" height="40" rx="3.5" fill="#fff" ${O}/><circle cx="50" cy="36" r="27" fill="#ff4fa3" ${O}/><path d="M50 36c0-3 4-4 6-2 3 3 1 9-4 10-7 1-12-5-10-12 2-8 12-11 19-6 8 6 8 18 0 24-9 6-23 3-26-8" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,
  banana: `<path d="M26 22C14 56 38 84 80 78c6-1 6-8 0-9-28 1-44-19-42-45z" fill="#ffd84a" ${O}/><path d="M28 36c0 18 12 32 34 37" fill="none" stroke="#e8a92a" stroke-width="3" stroke-linecap="round"/><path d="M27 23l-3-10 11-1 3 11z" fill="#7a5222" ${O}/><path d="M78 70l6 2" ${O}/>`,
  mushroom: `<path d="M38 56l-3 26c0 7 30 7 30 0l-3-26z" fill="#fff3dc" ${O}/><path d="M12 54c0-34 76-34 76 0 0 5-76 5-76 0z" fill="#ff2d3d" ${O}/><circle cx="32" cy="38" r="6" fill="#fff"/><circle cx="54" cy="30" r="5" fill="#fff"/><circle cx="70" cy="44" r="5.5" fill="#fff"/><circle cx="45" cy="47" r="3.5" fill="#fff"/><ellipse cx="45" cy="68" rx="2" ry="3" fill="#121212"/><ellipse cx="55" cy="68" rx="2" ry="3" fill="#121212"/>`,
  smiley: `<circle cx="50" cy="50" r="38" fill="#ffd400" ${O}/>${face(50, 50, 1.25)}`,
  wink: `<circle cx="50" cy="50" r="38" fill="#3c6bff" ${O}/><path d="M32 44q6-6 12 0" fill="none" ${O}/><ellipse cx="62" cy="44" rx="4" ry="5.6" fill="#121212"/><path d="M34 60q16 16 32 0" fill="#fff" ${O}/>`,
  heart: `<path d="M50 86C20 66 9 47 17 30c8-15 26-14 33 1 7-15 25-16 33-1 8 17-3 36-33 56z" fill="#ff2d55" ${O}/><path d="M28 32c4-5 10-5 13 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  bolt: `<path d="M59 8L23 56h22l-8 36 40-52H55l10-32z" fill="#ffe14d" ${O}/>`,
  glasses: `<path d="M6 40h88v18c0 8-4 11-11 11H63c-5 0-7-4-9-8l-4-7-4 7c-2 4-4 8-9 8H17c-7 0-11-3-11-11z" fill="#fff" ${O}/><rect x="13" y="45" width="30" height="17" rx="4" fill="#ff2d3d"/><rect x="57" y="45" width="30" height="17" rx="4" fill="#2f6bff"/>`,
  pill: `<g transform="rotate(-38 50 50)"><path d="M50 35H33a15 15 0 0 0 0 30h17z" fill="#3c6bff"/><path d="M50 35h17a15 15 0 0 1 0 30H50z" fill="#ff2d3d"/><rect x="18" y="35" width="64" height="30" rx="15" fill="none" ${O}/><path d="M50 35v30" ${O}/><path d="M28 43h12" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,
  eightball: `<circle cx="50" cy="50" r="38" fill="#161616" ${O}/><circle cx="57" cy="41" r="15" fill="#fff"/><circle cx="57" cy="36" r="4" fill="none" stroke="#161616" stroke-width="2.8"/><circle cx="57" cy="45" r="5" fill="none" stroke="#161616" stroke-width="2.8"/><path d="M26 34c3-6 8-10 14-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>`,
  daisy: `${[0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<ellipse cx="50" cy="24" rx="11" ry="18" transform="rotate(${r} 50 50)" fill="#fff" ${O}/>`).join("")}<circle cx="50" cy="50" r="17" fill="#ffd400" ${O}/>${face(50, 50, 0.62)}`,
  star: `<path d="M50 8l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z" fill="#ff7ad9" ${O}/>${face(50, 50, 0.7)}`,
  icepop: `<rect x="44" y="62" width="12" height="30" rx="5" fill="#f2c27b" ${O}/><path d="M28 24a14 14 0 0 1 14-14h16a14 14 0 0 1 14 14v42H28z" fill="#ff3b5c" ${O}/><path d="M37 24v32M50 20v34" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,
  cherry: `<path d="M50 14c-8 18-20 30-26 48M50 14c4 20 12 34 24 46" fill="none" stroke="#2c8a3a" stroke-width="3.5" stroke-linecap="round"/><path d="M50 14c10-6 22-4 28 4-10 6-20 4-28-4z" fill="#3fd06a" ${O}/><circle cx="26" cy="68" r="17" fill="#e8132f" ${O}/><circle cx="72" cy="66" r="17" fill="#e8132f" ${O}/><circle cx="20" cy="62" r="4" fill="#fff" opacity=".8"/><circle cx="66" cy="60" r="4" fill="#fff" opacity=".8"/>`,
  eyes: `<ellipse cx="32" cy="50" rx="19" ry="25" fill="#fff" ${O}/><ellipse cx="68" cy="50" rx="19" ry="25" fill="#fff" ${O}/><circle cx="39" cy="55" r="9" fill="#121212"/><circle cx="75" cy="55" r="9" fill="#121212"/><circle cx="42" cy="52" r="2.6" fill="#fff"/><circle cx="78" cy="52" r="2.6" fill="#fff"/>`,
  bomb: `<path d="M62 28c6-12 16-14 22-8" fill="none" stroke="#8a6a3a" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="58" r="30" fill="#232323" ${O}/><rect x="52" y="24" width="16" height="12" rx="3" transform="rotate(35 60 30)" fill="#5a5a5a" ${O}/><path d="M86 8l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffd400" ${O}/><path d="M30 46c3-6 8-9 13-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/>`,
  planet: `<circle cx="50" cy="50" r="26" fill="#a35bff" ${O}/><path d="M12 62c-6-8 18-22 40-28s46-6 48 4c1 6-9 13-24 19" fill="none" stroke="#121212" stroke-width="10" stroke-linecap="round"/><path d="M12 62c-6-8 18-22 40-28s46-6 48 4c1 6-9 13-24 19" fill="none" stroke="#ff9d2e" stroke-width="5" stroke-linecap="round"/><path d="M76 57c-14 6-40 12-56 9" fill="none" stroke="#121212" stroke-width="10" stroke-linecap="round"/><path d="M76 57c-14 6-40 12-56 9" fill="none" stroke="#ff9d2e" stroke-width="5" stroke-linecap="round"/><circle cx="40" cy="40" r="4" fill="#fff" opacity=".7"/>`,
  donut: `<circle cx="50" cy="50" r="38" fill="#d99a5b" ${O}/><path d="M16 46c4-20 20-30 34-30 20 0 34 14 34 32-4 6-8 2-12 6s-8 8-14 4-10-2-14 0-10 4-14 0-8-6-14-12z" fill="#ff6fb5" ${O}/><circle cx="50" cy="50" r="11" fill="#d99a5b" ${O}/><path d="M30 30l5 3M64 26l-2 6M72 44l6-2M38 62l-5 3M26 46l6-1M56 66l2 6" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M44 24l4 2M76 56l-4 3" stroke="#3fd0ff" stroke-width="3.5" stroke-linecap="round"/>`,
  rainbow: `<path d="M11.5 74a38.5 38.5 0 0 1 77 0" fill="none" stroke="#ff2d3d" stroke-width="7"/><path d="M18.5 74a31.5 31.5 0 0 1 63 0" fill="none" stroke="#ff9d2e" stroke-width="7"/><path d="M25.5 74a24.5 24.5 0 0 1 49 0" fill="none" stroke="#ffd400" stroke-width="7"/><path d="M32.5 74a17.5 17.5 0 0 1 35 0" fill="none" stroke="#2fd27a" stroke-width="7"/><path d="M8 74A42 42 0 0 1 92 74H64A14 14 0 0 0 36 74Z" fill="none" ${O}/><path d="M4 78c0-8 8-12 14-8 2-6 12-6 14 2 6 0 8 8 2 10H8c-3 0-4-2-4-4zM62 78c0-8 8-12 14-8 2-6 12-6 14 2 6 0 8 8 2 10H66c-3 0-4-2-4-4z" fill="#fff" ${O}/>`,
  sparkle: `<path d="M50 6c4 26 18 40 44 44-26 4-40 18-44 44-4-26-18-40-44-44 26-4 40-18 44-44z" fill="#3fd0ff" ${O}/><path d="M50 30c2 10 8 16 18 18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
  ghost: `<path d="M22 86V44c0-18 12-30 28-30s28 12 28 30v42l-9-7-9 7-10-7-10 7-9-7z" fill="#e9e2ff" ${O}/><ellipse cx="40" cy="46" rx="5" ry="7" fill="#121212"/><ellipse cx="60" cy="46" rx="5" ry="7" fill="#121212"/><ellipse cx="50" cy="62" rx="5" ry="6" fill="#121212"/>`,
  butterfly: `<path d="M46 46C34 22 10 18 10 38c0 12 14 16 24 14-12 6-18 18-8 28 10 8 20-4 22-22z" fill="#ff7ad9" ${O}/><path d="M54 46c12-24 36-28 36-8 0 12-14 16-24 14 12 6 18 18 8 28-10 8-20-4-22-22z" fill="#a35bff" ${O}/><circle cx="24" cy="36" r="5" fill="#ffd400"/><circle cx="76" cy="36" r="5" fill="#ffd400"/><rect x="46" y="30" width="8" height="44" rx="4" fill="#121212"/><path d="M48 30c-4-10-10-12-14-10M52 30c4-10 10-12 14-10" fill="none" ${O}/>`,
  teddy: `<circle cx="25" cy="28" r="14" fill="#c98549" ${O}/><circle cx="75" cy="28" r="14" fill="#c98549" ${O}/><circle cx="25" cy="28" r="7" fill="#f3c496"/><circle cx="75" cy="28" r="7" fill="#f3c496"/><circle cx="50" cy="54" r="32" fill="#c98549" ${O}/><ellipse cx="50" cy="63" rx="15" ry="12" fill="#f3c496" ${O}/><ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#121212"/><path d="M50 61v5M43 66q7 6 14 0" fill="none" ${O}/><circle cx="38" cy="46" r="3.6" fill="#121212"/><circle cx="62" cy="46" r="3.6" fill="#121212"/>`,
  strawberry: `<path d="M50 88C28 84 16 62 18 42c2-14 16-20 32-20s30 6 32 20c2 20-10 42-32 46z" fill="#ff2d4f" ${O}/><path d="M30 26c6-10 14-12 20-8 6-4 14-2 20 8-8 6-14 4-20-1-6 5-12 7-20 1z" fill="#3fd06a" ${O}/><path d="M50 18V9" fill="none" stroke="#2c8a3a" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="44" r="2.2" fill="#ffd84a"/><circle cx="50" cy="40" r="2.2" fill="#ffd84a"/><circle cx="64" cy="44" r="2.2" fill="#ffd84a"/><circle cx="42" cy="58" r="2.2" fill="#ffd84a"/><circle cx="58" cy="58" r="2.2" fill="#ffd84a"/><circle cx="50" cy="72" r="2.2" fill="#ffd84a"/>`,
  cloud: `<path d="M24 74h52a16 16 0 0 0 2-31.8A22 22 0 0 0 36 34a18 18 0 0 0-16 18A15 15 0 0 0 24 74z" fill="#ffffff" ${O}/><path d="M24 68h52" stroke="#cfe8ff" stroke-width="5" stroke-linecap="round"/>${face(50, 53, 0.72)}`,
  moon: `<path d="M64 14a36 36 0 1 0 22 64 28 28 0 0 1-22-64z" fill="#ffe14d" ${O}/><circle cx="34" cy="42" r="3.5" fill="#e8a92a"/><circle cx="44" cy="68" r="4.5" fill="#e8a92a"/><path d="M36 55q6 6 12 0" fill="none" ${O}/>`,
  disco: `<circle cx="50" cy="50" r="36" fill="#d9e2ec" ${O}/><path d="M18 36h64M14 50h72M18 64h64M50 14v72M32 18c-8 20-8 44 0 64M68 18c8 20 8 44 0 64" fill="none" stroke="#121212" stroke-width="2.4"/><rect x="34" y="36" width="14" height="14" fill="#ffffff" opacity=".8"/><rect x="52" y="50" width="14" height="14" fill="#7fe8ff" opacity=".75"/><path d="M78 16l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffffff" ${O}/>`,
  bow: `<path d="M46 48L14 26c-6 12-6 32 0 44l32-22zM54 48l32-22c6 12 6 32 0 44L54 48z" fill="#ff5ca8" ${O}/><path d="M44 54l-14 30h12l8-24zM56 54l14 30H58l-8-24z" fill="#ff3b93" ${O}/><circle cx="50" cy="48" r="10" fill="#ff85c0" ${O}/>`,
  evileye: `<path d="M8 50C22 24 78 24 92 50 78 76 22 76 8 50z" fill="#1d4ed8" ${O}/><circle cx="50" cy="50" r="21" fill="#ffffff" ${O}/><circle cx="50" cy="50" r="13" fill="#38bdf8" ${O}/><circle cx="50" cy="50" r="6" fill="#121212"/><circle cx="54" cy="46" r="2.5" fill="#ffffff"/>`,
  cupcake: `<path d="M26 54l7 32h34l7-32z" fill="#ffd166" ${O}/><path d="M40 54l2 32M50 54v32M60 54l-2 32" stroke="#e09f3e" stroke-width="2.6"/><path d="M20 54c0-14 14-20 30-20s30 6 30 20c-8 4-14-3-20 0s-14 3-20 0-12 4-20 0z" fill="#ff85c0" ${O}/><path d="M32 36c2-12 14-18 18-18s16 6 18 18" fill="#ffb3d9" ${O}/><circle cx="50" cy="18" r="8" fill="#ff2d4f" ${O}/><circle cx="47" cy="15" r="2.5" fill="#ffffff" opacity=".8"/>`,
};

export const stickerNames = Object.keys(art);

/** One sticker, cut out with a white border and a shadow, as a data URL for an <img>. lift is how far it
 * stands off the page: 1 floats, 0.5 is stuck down. */
export function sticker(name: string, lift = 1) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 124 124" width="248" height="248"><defs><filter id="cut" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="5.5" result="edge"/><feFlood flood-color="#ffffff"/><feComposite in2="edge" operator="in" result="border"/><feGaussianBlur in="edge" stdDeviation="${3.5 * lift}"/><feOffset dy="${4 * lift}" result="blur"/><feFlood flood-color="#000000" flood-opacity="${0.45 * lift}"/><feComposite in2="blur" operator="in" result="shadow"/><feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#cut)">${art[name]}</g></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

type Props = {
  /** What the water is made of: small white shapes, or the cartoon stickers. */
  look?: "shapes" | "stickers";
  /** Which stickers to use, by name from the sheet; all of them by default. */
  stickers?: string[];
  /** How many pieces there are, as a share of the screen they would cover packed side by side, 0 to 1. */
  fill?: number;
  /** A sticker's size as a share of the screen's shorter side (stickers only). */
  size?: number;
  /** The shapes' colour (shapes only). */
  color?: string;
  className?: string;
};

const VERT = `#version 300 es
in vec2 aCorner;
in vec4 aItem;
in float aScale;
uniform vec2 uView;
uniform float uHalf;
uniform vec2 uGrid;
out vec2 vP;
out vec2 vUv;
flat out float vKind;
void main() {
  float c = cos(aItem.z), s = sin(aItem.z);
  vec2 p = aCorner * uHalf * aScale;
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  vec2 at = aItem.xy + p;
  vP = aCorner;
  vKind = aItem.w;
  float col = mod(aItem.w, uGrid.x);
  float row = floor(aItem.w / uGrid.x);
  vUv = (vec2(col, row) + aCorner * 0.5 + 0.5) / uGrid;
  gl_Position = vec4(at.x / uView.x * 2.0 - 1.0, 1.0 - at.y / uView.y * 2.0, 0.0, 1.0);
}`;

const SHAPES = `#version 300 es
precision highp float;
in vec2 vP;
in vec2 vUv;
flat in float vKind;
uniform vec3 uColor;
out vec4 o;
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float tri(vec2 p) {
  const float k = 1.7320508;
  p.y += 0.2;
  p.x = abs(p.x) - 0.75;
  p.y = p.y + 0.75 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -1.5, 0.0);
  return -length(p) * sign(p.y);
}
void main() {
  float d;
  if (vKind < 0.5) d = length(vP) - 0.62;
  else if (vKind < 1.5) d = box(vP, vec2(0.52)) - 0.04;
  else if (vKind < 2.5) d = tri(vP);
  else d = min(box(vP, vec2(0.78, 0.13)), box(vP, vec2(0.13, 0.78)));
  float a = 1.0 - smoothstep(-fwidth(d), fwidth(d), d);
  o = vec4(uColor, 1.0) * a;
}`;

const STICKERS = `#version 300 es
precision highp float;
in vec2 vP;
in vec2 vUv;
flat in float vKind;
uniform sampler2D uAtlas;
out vec4 o;
void main() { o = texture(uAtlas, vUv); }`;

export function StickerFlood({ look = "shapes", stickers = stickerNames, fill = 0.3, size = 0.085, color = "#ffffff", className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const names = stickers.join(",");

  useEffect(() => {
    const host = box.current!;
    const el = canvas.current!;
    const gl = el.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const useStickers = look === "stickers";
    const list = names.split(",").filter((n) => stickerNames.includes(n));
    if (useStickers && !list.length) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn("StickerFlood shader:", gl.getShaderInfoLog(s));
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, useStickers ? STICKERS : SHAPES);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, "aCorner");
    gl.bindAttribLocation(prog, 1, "aItem");
    gl.bindAttribLocation(prog, 2, "aScale");
    gl.linkProgram(prog);
    const u = Object.fromEntries(["uView", "uHalf", "uGrid", "uAtlas", "uColor"].map((k) => [k, gl.getUniformLocation(prog, k)]));
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const corners = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const itemBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, itemBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 20, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 20, 16);
    gl.vertexAttribDivisor(2, 1);
    const probe = document.createElement("canvas").getContext("2d")!;
    probe.fillStyle = color;
    probe.fillRect(0, 0, 1, 1);
    const rgb = Array.from(probe.getImageData(0, 0, 1, 1).data.slice(0, 3)).map((v) => v / 255);

    const atlas = gl.createTexture()!;
    const gridCols = Math.max(1, Math.ceil(Math.sqrt(list.length)));
    const gridRows = Math.max(1, Math.ceil(list.length / gridCols));
    const images = useStickers
      ? list.map((name) => {
          const img = new Image();
          img.decoding = "async";
          img.src = sticker(name, 0.7);
          return img;
        })
      : [];
    let ready = !useStickers;
    const paintAtlas = () => {
      if (!useStickers) return;
      const cellPx = Math.ceil(half * 2 * dpr);
      const c = document.createElement("canvas");
      c.width = cellPx * gridCols;
      c.height = cellPx * gridRows;
      const g = c.getContext("2d")!;
      images.forEach((img, i) => {
        if (img.complete && img.naturalWidth) g.drawImage(img, (i % gridCols) * cellPx, Math.floor(i / gridCols) * cellPx, cellPx, cellPx);
      });
      gl.bindTexture(gl.TEXTURE_2D, atlas);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
    };

    let W = 0;
    let H = 0;
    let dpr = 1;
    let half = 6;
    let gap = 18;
    let lo = 6;
    let h = 43;
    let rest = 1;
    let n = 0;
    let x = new Float32Array(0);
    let y = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let xp = new Float32Array(0);
    let yp = new Float32Array(0);
    let ang = new Float32Array(0);
    let spin = new Float32Array(0);
    let kind = new Float32Array(0);
    let crowd = new Float32Array(0);
    let age = new Float32Array(0);
    let leaving = new Float32Array(0);
    let laneOf = new Float32Array(0);
    let bx = new Float32Array(0);
    let by = new Float32Array(0);
    let draw = new Float32Array(0);
    let poured = 0;
    let pouring = false;
    let cols = 1;
    let rows = 1;
    let count = new Int32Array(0);
    let start = new Int32Array(0);
    let sorted = new Int32Array(0);
    let home = new Int32Array(0);
    const nb = new Int32Array(256);
    const nw = new Float32Array(256);
    const nx = new Float32Array(256);
    const ny = new Float32Array(256);
    const nd = new Float32Array(256);

    const STEP = 1 / 120;
    const G = 5200 * STEP * STEP;
    const K = 0.04;
    const KN = 0.12;
    const PULL = 0.6;
    const VISC = 0.12;
    const POUR = 0.7;
    const FRESH = 0.35 / STEP;
    const GROW = 0.6 / STEP;
    const HOLD = 4;
    const LINES = 4;
    const FAN = 0.42;
    const SPOUT_V = 420;
    const LEAVE = 0.2 / STEP;

    const layout = () => {
      W = host.clientWidth;
      H = host.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.max(1, Math.round(W * dpr));
      el.height = Math.max(1, Math.round(H * dpr));
      if (useStickers) {
        const sz = Math.max(34, Math.min(W, H) * size);
        half = sz * 0.62;
        gap = sz * 0.86;
        lo = sz * 0.5;
      } else {
        gap = Math.min(22, Math.max(12, Math.min(W, H) * 0.025));
        half = gap * 0.32;
        lo = gap * 0.4;
      }
      h = gap * 2.4;
      rest = 0;
      for (let a = -4; a <= 4; a++)
        for (let b = -4; b <= 4; b++) {
          const q = Math.hypot((a + (b % 2) * 0.5) * gap, b * gap * 0.866) / h;
          if (q > 0 && q < 1) rest += (1 - q) ** 2;
        }
      n = Math.min(useStickers ? 600 : 3200, Math.floor((W * H * fill) / (gap * gap * 0.866)));
      cols = Math.ceil(W / h) + 1;
      rows = Math.ceil(H / h) + 1;
      count = new Int32Array(cols * rows);
      start = new Int32Array(cols * rows + 1);
      sorted = new Int32Array(n);
      home = new Int32Array(n);
      x = new Float32Array(n);
      y = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      xp = new Float32Array(n);
      yp = new Float32Array(n);
      ang = new Float32Array(n);
      spin = new Float32Array(n);
      kind = new Float32Array(n);
      crowd = new Float32Array(n);
      age = new Float32Array(n).fill(1e6);
      leaving = new Float32Array(n);
      laneOf = new Float32Array(n);
      bx = new Float32Array(n);
      by = new Float32Array(n);
      draw = new Float32Array(n * 5);
      for (let i = 0; i < n; i++) {
        ang[i] = Math.random() * Math.PI * 2;
        const f = i / n;
        kind[i] = useStickers ? i % list.length : f < 0.22 ? 3 : f < 0.46 ? 1 : f < 0.73 ? 0 : 2;
      }
      if (reduced) {
        const per = Math.max(1, Math.floor((W - gap * 0.5) / gap));
        for (let i = 0; i < n; i++) {
          const row = Math.floor(i / per);
          x[i] = xp[i] = Math.min(W - lo, lo + (i % per) * gap + (row % 2) * gap * 0.5);
          y[i] = yp[i] = H - lo - row * gap * 0.866;
        }
        poured = n;
      } else poured = 0;
      gl.bindBuffer(gl.ARRAY_BUFFER, itemBuf);
      gl.bufferData(gl.ARRAY_BUFFER, draw.byteLength, gl.DYNAMIC_DRAW);
      if (useStickers && images.every((img) => img.complete)) paintAtlas();
    };

    const pourSome = () => {
      const each = Math.max(1, Math.round(n / (POUR / STEP)));
      for (let k = 0; k < each && poured < n; k++) {
        const i = poured++;
        x[i] = xp[i] = W / 2 + (Math.random() - 0.5) * Math.min(W * 0.36, 380);
        y[i] = yp[i] = H * 0.28 + (Math.random() - 0.5) * gap * 0.5;
        vx[i] = vy[i] = 0;
        age[i] = 0;
      }
    };

    const pointer = { x: -9999, y: -9999, lx: -9999, ly: -9999, vx: 0, vy: 0, on: false };
    let holding = false;
    let held = 0;
    const holdPour = () => {
      held++;
      for (let lane = 0; lane < LINES; lane++) {
        const every = Math.max(HOLD, Math.round((LINES / STEP) / (n * 0.25)));
        if ((held + lane * 3) % every) continue;
        let pick = -1;
        let low = -1;
        for (let t = 0; t < 40; t++) {
          const i = (Math.random() * n) | 0;
          if (leaving[i] > 0 || age[i] < GROW) continue;
          if (y[i] > low) {
            low = y[i];
            pick = i;
          }
        }
        if (pick >= 0) {
          leaving[pick] = LEAVE;
          laneOf[pick] = ((lane - (LINES - 1) / 2) / ((LINES - 1) / 2)) * FAN;
        }
      }
    };

    let pace = 0;
    const reach = () => Math.min(W, H) * (0.01 + 0.13 * Math.min(1, pace / 70)) + gap * 0.4;

    const step = () => {
      const vmax = 4000 * STEP;
      if (pouring && poured < n) pourSome();
      const m0 = poured;
      for (let i = 0; i < m0; i++) age[i]++;
      if ((holding || pointer.on) && poured === n) holdPour();
      for (let i = 0; i < m0; i++)
        if (leaving[i] > 0 && --leaving[i] <= 0) {
          leaving[i] = 0;
          const a = laneOf[i] + (Math.random() - 0.5) * 0.04;
          x[i] = xp[i] = pointer.x;
          y[i] = yp[i] = pointer.y;
          vx[i] = Math.sin(a) * SPOUT_V * STEP;
          vy[i] = Math.cos(a) * SPOUT_V * STEP;
          age[i] = 0;
        }
      for (let i = 0; i < m0; i++) {
        const slow = Math.abs(vx[i]) + Math.abs(vy[i]);
        const keep = slow < 0.6 && crowd[i] > rest * 0.85 ? 0.8 : 0.999;
        vx[i] *= keep;
        vy[i] = vy[i] * keep + G;
        const v = Math.hypot(vx[i], vy[i]);
        if (v > vmax) {
          vx[i] *= vmax / v;
          vy[i] *= vmax / v;
        }
        xp[i] = x[i];
        yp[i] = y[i];
        x[i] += vx[i];
        y[i] += vy[i];
      }
      count.fill(0);
      for (let i = 0; i < m0; i++) {
        const c = Math.min(cols - 1, Math.max(0, (x[i] / h) | 0)) + Math.min(rows - 1, Math.max(0, (y[i] / h) | 0)) * cols;
        home[i] = c;
        count[c]++;
      }
      start[0] = 0;
      for (let c = 0; c < cols * rows; c++) start[c + 1] = start[c] + count[c];
      count.fill(0);
      for (let i = 0; i < m0; i++) sorted[start[home[i]] + count[home[i]]++] = i;
      const h2 = h * h;
      const touch = gap * 0.8;
      const scale = 0.5 * h * (13 / gap);
      const cap = gap * 0.2;
      for (let i = 0; i < m0; i++) {
        const cx = home[i] % cols;
        const cy = (home[i] / cols) | 0;
        let rho = 0;
        let rhoN = 0;
        let m = 0;
        for (let yy = cy - 1; yy <= cy + 1; yy++) {
          if (yy < 0 || yy >= rows) continue;
          for (let xx = cx - 1; xx <= cx + 1; xx++) {
            if (xx < 0 || xx >= cols) continue;
            const c = xx + yy * cols;
            for (let a = start[c]; a < start[c + 1]; a++) {
              const j = sorted[a];
              if (j === i) continue;
              const dx = x[j] - x[i];
              const dy = y[j] - y[i];
              const q2 = (dx * dx + dy * dy) / h2;
              if (q2 >= 1 || q2 < 1e-9) continue;
              const q = Math.sqrt(q2);
              const w = 1 - q;
              rho += w * w;
              rhoN += w * w * w;
              if (m < 256) {
                const d = q * h;
                nb[m] = j;
                nw[m] = w;
                nx[m] = dx / d;
                ny[m] = dy / d;
                nd[m] = d;
                m++;
              }
            }
          }
        }
        crowd[i] = rho;
        const P = (rho > rest ? K : K * PULL) * (rho - rest);
        const PN = KN * rhoN;
        let sx = 0;
        let sy = 0;
        for (let k = 0; k < m; k++) {
          const w = nw[k];
          let D = (P * w + PN * w * w) * scale;
          if (nd[k] < touch) D += (touch - nd[k]) * 0.25;
          const j0 = nb[k];
          const soft = Math.min(age[i], age[j0]) / FRESH;
          if (soft < 1) {
            D *= soft * soft;
            if (D < 0) D = 0;
          }
          if (D > cap) D = cap;
          else if (D < -cap) D = -cap;
          const j = nb[k];
          const jy = ny[k] * D;
          x[j] += nx[k] * D;
          y[j] += age[j] < FRESH && jy < 0 ? 0 : jy;
          sx -= nx[k] * D;
          sy -= ny[k] * D;
        }
        if (age[i] < FRESH && sy < 0) sy = 0;
        const st = Math.hypot(sx, sy);
        if (st > gap * 0.5) {
          sx *= (gap * 0.5) / st;
          sy *= (gap * 0.5) / st;
        }
        x[i] += sx;
        y[i] += sy;
      }
      const pr = reach();
      const sxp = pointer.x - pointer.lx;
      const syp = pointer.y - pointer.ly;
      const sl = sxp * sxp + syp * syp;
      for (let i = 0; i < m0; i++) {
        if (pointer.on && !holding && age[i] > FRESH) {
          const t = sl > 0 ? Math.min(1, Math.max(0, ((x[i] - pointer.lx) * sxp + (y[i] - pointer.ly) * syp) / sl)) : 1;
          const px = pointer.lx + sxp * t;
          const py = pointer.ly + syp * t;
          const dx = x[i] - px;
          const dy = y[i] - py;
          const d = Math.hypot(dx, dy) || 1e-3;
          if (d < pr) {
            x[i] = px + (dx / d) * pr;
            y[i] = py + (dy / d) * pr;
          }
        }
        if (x[i] < lo) x[i] = lo;
        else if (x[i] > W - lo) x[i] = W - lo;
        if (y[i] < lo) y[i] = lo;
        else if (y[i] > H - lo) y[i] = H - lo;
        vx[i] = x[i] - xp[i];
        vy[i] = y[i] - yp[i];
        const sp = Math.hypot(vx[i], vy[i]);
        if (sp > vmax) {
          vx[i] *= vmax / sp;
          vy[i] *= vmax / sp;
        }
        spin[i] += (vx[i] * 0.02 - spin[i]) * 0.1;
        ang[i] += spin[i];
      }
      for (let i = 0; i < m0; i++) {
        const cx = home[i] % cols;
        const cy = (home[i] / cols) | 0;
        let ax = 0;
        let ay = 0;
        let wt = 0;
        for (let yy = cy - 1; yy <= cy + 1; yy++) {
          if (yy < 0 || yy >= rows) continue;
          for (let xx = cx - 1; xx <= cx + 1; xx++) {
            if (xx < 0 || xx >= cols) continue;
            const c = xx + yy * cols;
            for (let a = start[c]; a < start[c + 1]; a++) {
              const j = sorted[a];
              if (j === i) continue;
              const q = Math.hypot(x[j] - x[i], y[j] - y[i]) / h;
              if (q >= 1) continue;
              const w = 1 - q;
              ax += vx[j] * w;
              ay += vy[j] * w;
              wt += w;
            }
          }
        }
        if (wt > 0 && age[i] > FRESH) {
          bx[i] = vx[i] + (ax / wt - vx[i]) * VISC;
          by[i] = vy[i] + (ay / wt - vy[i]) * VISC;
        } else {
          bx[i] = vx[i];
          by[i] = vy[i];
        }
      }
      for (let i = 0; i < m0; i++) {
        vx[i] = bx[i];
        vy[i] = by[i];
      }
    };

    const show = () => {
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!ready || !poured) return;
      for (let i = 0; i < poured; i++) {
        const t = Math.min(1, age[i] / GROW);
        const grow = 0.5 + 0.5 * t * t * (3 - 2 * t);
        const speed = Math.hypot(vx[i], vy[i]) / STEP;
        const swell = 1 + Math.min(0.75, speed / 2000);
        draw[i * 5] = x[i] * dpr;
        draw[i * 5 + 1] = y[i] * dpr;
        draw[i * 5 + 2] = ang[i];
        draw[i * 5 + 3] = kind[i];
        draw[i * 5 + 4] = grow * swell * (leaving[i] > 0 ? leaving[i] / LEAVE : 1);
      }
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, itemBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, draw, 0, poured * 5);
      if (useStickers) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, atlas);
        gl.uniform1i(u.uAtlas, 0);
      } else gl.uniform3f(u.uColor, rgb[0], rgb[1], rgb[2]);
      gl.uniform2f(u.uView, el.width, el.height);
      gl.uniform1f(u.uHalf, half * dpr);
      gl.uniform2f(u.uGrid, gridCols, gridRows);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, poured);
    };

    let raf = 0;
    let running = false;
    let visible = false;
    let then = 0;
    let carry = 0;
    let calm = 0;
    let lastMove = 0;
    let disposed = false;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      carry += dt;
      const total = Math.max(1, Math.min(4, Math.round(carry / STEP)));
      pace += (Math.hypot(pointer.x - pointer.lx, pointer.y - pointer.ly) - pace) * 0.35;
      const fromX = pointer.lx;
      const fromY = pointer.ly;
      const toX = pointer.x;
      const toY = pointer.y;
      let steps = 0;
      while (carry >= STEP && steps < 4) {
        pointer.lx = fromX + ((toX - fromX) * steps) / total;
        pointer.ly = fromY + ((toY - fromY) * steps) / total;
        pointer.x = fromX + ((toX - fromX) * (steps + 1)) / total;
        pointer.y = fromY + ((toY - fromY) * (steps + 1)) / total;
        step();
        carry -= STEP;
        steps++;
      }
      if (steps === 4) carry = 0;
      pointer.x = pointer.lx = toX;
      pointer.y = pointer.ly = toY;
      show();
      let fast = 0;
      for (let i = 0; i < poured; i += 3) fast = Math.max(fast, Math.abs(vx[i]) + Math.abs(vy[i]));
      calm = fast < 0.3 && poured === n ? calm + dt : 0;
      if (!visible || (calm > 1 && now - lastMove > 1500 && !holding)) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (running || !visible || disposed || !ready) return;
      running = true;
      calm = 0;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      const px = e.clientX - b.left;
      const py = e.clientY - b.top;
      if (!pointer.on) {
        pointer.lx = px;
        pointer.ly = py;
      }
      pointer.x = px;
      pointer.y = py;
      pointer.on = true;
      lastMove = performance.now();
      wake();
    };
    const onDown = (e: PointerEvent) => {
      onMove(e);
      if (e.button !== 0 && e.pointerType === "mouse") return;
      holding = true;
      wake();
    };
    const onLeave = () => {
      pointer.on = false;
      holding = false;
    };
    const onUp = (e: PointerEvent) => {
      holding = false;
      if (e.pointerType === "touch") onLeave();
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerup", onUp);

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !pouring && !reduced && ready) {
          pouring = true;
          lastMove = performance.now();
        }
        if (visible && !reduced) wake();
        else if (visible) show();
      },
      { threshold: 0.35 },
    );
    io.observe(host);
    let timer = 0;
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        layout();
        if (pouring) poured = reduced ? n : 0;
        show();
        wake();
      }, 150);
    });
    ro.observe(host);

    layout();
    show();
    if (useStickers)
      Promise.all(images.map((img) => img.decode().catch(() => undefined))).then(() => {
        if (disposed) return;
        paintAtlas();
        show();
        if (visible && !reduced) {
          pouring = true;
          lastMove = performance.now();
          wake();
        }
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerup", onUp);
      gl.deleteTexture(atlas);
      gl.deleteBuffer(corners);
      gl.deleteBuffer(itemBuf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [look, names, fill, size, color]);

  return (
    <div ref={box} className={`relative h-svh w-full touch-pan-y overflow-hidden select-none ${className}`}>
      <canvas ref={canvas} role="img" aria-label="A liquid of small pieces that pours in and flows like water" className="absolute inset-0 size-full" />
    </div>
  );
}

export default StickerFlood;
