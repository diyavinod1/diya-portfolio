import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js"

const MODEL_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261115_071021_742152ba-5554-4270-9dc5-286bcff36a1a.glb"
const TOTAL_DOTS = 66000
const CANDIDATE_COUNT = TOTAL_DOTS * 5
const RING_COUNT = 96
const RING_RADIUS_PX = 92

interface PointCloudIntroProps {
  onScatterStart: () => void
  onScatterComplete: () => void
}

function buildDotsFromGeometry(geometry: THREE.BufferGeometry) {
  const sampler = new MeshSurfaceSampler(new THREE.Mesh(geometry)).build()

  const candPos = new Float32Array(CANDIDATE_COUNT * 3)
  const candNorm = new Float32Array(CANDIDATE_COUNT * 3)
  const isLeaf = new Uint8Array(CANDIDATE_COUNT)

  const tmpPos = new THREE.Vector3()
  const tmpNorm = new THREE.Vector3()
  const leafIndices: number[] = []
  const bustCandidateIndices: number[] = []

  const HM_X_MIN = -0.32
  const HM_Y_MIN = 0.2
  const HM_CELL = 0.01
  const HM_NX = 64
  const HM_NY = 25
  const heightMap = new Float32Array(HM_NX * HM_NY).fill(-Infinity)

  for (let i = 0; i < CANDIDATE_COUNT; i++) {
    sampler.sample(tmpPos, tmpNorm)
    tmpNorm.normalize()
    const i3 = i * 3
    candPos[i3] = tmpPos.x
    candPos[i3 + 1] = tmpPos.y
    candPos[i3 + 2] = tmpPos.z
    candNorm[i3] = tmpNorm.x
    candNorm[i3 + 1] = tmpNorm.y
    candNorm[i3 + 2] = tmpNorm.z

    const leaf =
      tmpPos.x > 0.13 &&
      tmpPos.y > 0.6 &&
      (tmpPos.x - 0.02) * (tmpPos.x - 0.02) + (tmpPos.z + 0.06) * (tmpPos.z + 0.06) > 0.035

    if (leaf) {
      isLeaf[i] = 1
      leafIndices.push(i)
    } else {
      bustCandidateIndices.push(i)
    }

    if (
      tmpNorm.z >= 0.2 &&
      tmpPos.x >= HM_X_MIN &&
      tmpPos.x <= 0.32 &&
      tmpPos.y >= HM_Y_MIN &&
      tmpPos.y <= 0.45
    ) {
      const ix = Math.min(HM_NX - 1, Math.max(0, Math.floor((tmpPos.x - HM_X_MIN) / HM_CELL)))
      const iy = Math.min(HM_NY - 1, Math.max(0, Math.floor((tmpPos.y - HM_Y_MIN) / HM_CELL)))
      const idx = iy * HM_NX + ix
      if (tmpPos.z > heightMap[idx]) {
        heightMap[idx] = tmpPos.z
      }
    }
  }

  function faceHeight(x: number, y: number) {
    const cx = Math.floor((x - HM_X_MIN) / HM_CELL)
    const cy = Math.floor((y - HM_Y_MIN) / HM_CELL)
    let maxZ = -Infinity
    for (let dy = -1; dy <= 1; dy++) {
      const iy = cy + dy
      if (iy < 0 || iy >= HM_NY) continue
      for (let dx = -1; dx <= 1; dx++) {
        const ix = cx + dx
        if (ix < 0 || ix >= HM_NX) continue
        const z = heightMap[iy * HM_NX + ix]
        if (z > maxZ) maxZ = z
      }
    }
    return maxZ
  }

  const W = 0.215
  const clearance = 0.028
  const topEdge = (x: number) => 0.378 - 0.022 * (x / W) * (x / W)
  const lowEdge = (x: number) => {
    const nx = x / 0.034
    const xw = x / W
    return 0.282 + 0.032 * Math.exp(-(nx * nx)) + 0.026 * xw * xw * xw * xw
  }

  let maxFront = -Infinity
  for (let x = -0.06; x <= 0.0601; x += 0.01) {
    for (let y = 0.3; y <= 0.3601; y += 0.01) {
      const fh = faceHeight(x, y)
      if (fh > maxFront) maxFront = fh
    }
  }
  const front = (Number.isFinite(maxFront) ? maxFront : 0.35) + clearance

  let wrap = Infinity
  for (let x = -W; x <= W + 0.0001; x += 0.01) {
    if (Math.abs(x) < 0.05) continue
    const lo = lowEdge(x)
    const hi = topEdge(x)
    let need = -Infinity
    for (let y = lo; y <= hi + 0.0001; y += 0.01) {
      const fh = faceHeight(x, y)
      if (fh > need) need = fh
    }
    if (Number.isFinite(need)) {
      const w = (front - need - 0.7 * clearance) / (x * x)
      if (w < wrap) wrap = w
    }
  }
  if (!Number.isFinite(wrap) || wrap <= 0) wrap = 2.4

  const visorZ = (x: number) => front - wrap * x * x
  const visorNorm = (x: number) => {
    const nx = 2 * wrap * x
    const nz = 1
    const len = Math.hypot(nx, nz)
    return [nx / len, 0, nz / len]
  }

  const visorDots: { x: number; y: number; z: number; nx: number; ny: number; nz: number; part: number }[] = []
  const j = (s = 0.002) => (Math.random() - 0.5) * s

  for (let i = 0; i < 950; i++) {
    const x = (Math.random() * 2 - 1) * W
    const y = topEdge(x) - Math.pow(Math.random(), 2) * 0.016 + j(0.001)
    const z = visorZ(x) + 0.004 + j(0.002)
    const [nx, ny, nz] = visorNorm(x)
    visorDots.push({ x, y, z, nx, ny, nz, part: 3 })
  }

  for (let i = 0; i < 380; i++) {
    const x = (Math.random() * 2 - 1) * W
    const y = lowEdge(x) + j(0.002)
    const z = visorZ(x) + 0.002 + j(0.002)
    const [nx, ny, nz] = visorNorm(x)
    visorDots.push({ x, y, z, nx, ny, nz, part: 3 })
  }

  for (const side of [-1, 1]) {
    const x = side * W
    const lo = lowEdge(x)
    const hi = topEdge(x)
    const [nx, ny, nz] = visorNorm(x)
    for (let i = 0; i < 70; i++) {
      const y = lo + Math.random() * (hi - lo)
      const z = visorZ(x) + j(0.002)
      visorDots.push({ x: x + j(0.002), y, z, nx, ny, nz, part: 3 })
    }
  }

  for (let i = 0; i < 1500; i++) {
    const x = (Math.random() * 2 - 1) * W
    const lo = lowEdge(x)
    const hi = topEdge(x)
    const y = lo + Math.random() * (hi - lo)
    const z = visorZ(x) + j(0.0015)
    const [nx, ny, nz] = visorNorm(x)
    visorDots.push({ x, y, z, nx, ny, nz, part: 4 })
  }

  for (const side of [-1, 1]) {
    const x0 = side * W
    const y0 = topEdge(x0) - 0.008
    const z0 = visorZ(x0)
    for (let i = 0; i < 70; i++) {
      const t = Math.random()
      const x = x0 + side * 0.03 * t + j(0.002)
      const y = y0 + j(0.0025)
      const z = z0 - 0.15 * t + j(0.002)
      visorDots.push({ x, y, z, nx: side, ny: 0, nz: 0.2, part: 3 })
    }
  }

  const keptLeafCount = Math.floor(leafIndices.length * 0.6)
  const keptLeafIndices = leafIndices.slice(0, keptLeafCount)
  const bustNeeded = TOTAL_DOTS - visorDots.length - keptLeafCount

  const VOXEL = 0.022
  const voxelBuckets = new Map<string, number[]>()
  for (let idx = 0; idx < bustCandidateIndices.length; idx++) {
    const ci = bustCandidateIndices[idx]
    const i3 = ci * 3
    const vx = Math.floor(candPos[i3] / VOXEL)
    const vy = Math.floor(candPos[i3 + 1] / VOXEL)
    const vz = Math.floor(candPos[i3 + 2] / VOXEL)
    const key = `${vx},${vy},${vz}`
    let arr = voxelBuckets.get(key)
    if (!arr) {
      arr = []
      voxelBuckets.set(key, arr)
    }
    arr.push(ci)
  }

  const targetPoolSize = Math.ceil(1.8 * bustNeeded)
  const counts: number[] = []
  let maxBucket = 0
  for (const arr of voxelBuckets.values()) {
    counts.push(arr.length)
    if (arr.length > maxBucket) maxBucket = arr.length
  }

  let loCap = 1
  let hiCap = maxBucket
  let bestCap = maxBucket
  while (loCap <= hiCap) {
    const mid = (loCap + hiCap) >> 1
    let sum = 0
    for (let i = 0; i < counts.length; i++) {
      sum += counts[i] < mid ? counts[i] : mid
    }
    if (sum >= targetPoolSize) {
      bestCap = mid
      hiCap = mid - 1
    } else {
      loCap = mid + 1
    }
  }

  const pool: number[] = []
  for (const arr of voxelBuckets.values()) {
    const take = Math.min(arr.length, bestCap)
    for (let i = 0; i < take; i++) {
      pool.push(arr[i])
    }
  }

  for (let i = pool.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1))
    const tmp = pool[i]
    pool[i] = pool[k]
    pool[k] = tmp
  }
  const chosenBust = pool.slice(0, bustNeeded)

  const modelPos = new Float32Array(TOTAL_DOTS * 3)
  const modelNorm = new Float32Array(TOTAL_DOTS * 3)
  const aPart = new Float32Array(TOTAL_DOTS)
  const aRand = new Float32Array(TOTAL_DOTS)

  let cursor = 0
  for (let i = 0; i < chosenBust.length; i++) {
    const ci = chosenBust[i]
    const i3 = ci * 3
    const o3 = cursor * 3
    modelPos[o3] = candPos[i3]
    modelPos[o3 + 1] = candPos[i3 + 1]
    modelPos[o3 + 2] = candPos[i3 + 2]
    modelNorm[o3] = candNorm[i3]
    modelNorm[o3 + 1] = candNorm[i3 + 1]
    modelNorm[o3 + 2] = candNorm[i3 + 2]
    aPart[cursor] = 1
    aRand[cursor] = Math.random()
    cursor++
  }

  for (let i = 0; i < keptLeafIndices.length; i++) {
    const ci = keptLeafIndices[i]
    const i3 = ci * 3
    const o3 = cursor * 3
    modelPos[o3] = candPos[i3]
    modelPos[o3 + 1] = candPos[i3 + 1]
    modelPos[o3 + 2] = candPos[i3 + 2]
    modelNorm[o3] = candNorm[i3]
    modelNorm[o3 + 1] = candNorm[i3 + 1]
    modelNorm[o3 + 2] = candNorm[i3 + 2]
    aPart[cursor] = 2
    aRand[cursor] = Math.random()
    cursor++
  }

  for (let i = 0; i < visorDots.length; i++) {
    const d = visorDots[i]
    const o3 = cursor * 3
    modelPos[o3] = d.x
    modelPos[o3 + 1] = d.y
    modelPos[o3 + 2] = d.z
    modelNorm[o3] = d.nx
    modelNorm[o3 + 1] = d.ny
    modelNorm[o3 + 2] = d.nz
    aPart[cursor] = d.part
    aRand[cursor] = Math.random()
    cursor++
  }

  const R = 0.03
  const R2 = R * R
  const halfCand = CANDIDATE_COUNT >> 1
  const hashGrid = new Map<number, number[]>()

  function hashKey(ix: number, iy: number, iz: number) {
    return ((ix + 512) * 1024 + (iy + 512)) * 1024 + (iz + 512)
  }

  for (let i = 0; i < halfCand; i++) {
    const i3 = i * 3
    const ix = Math.floor(candPos[i3] / R)
    const iy = Math.floor(candPos[i3 + 1] / R)
    const iz = Math.floor(candPos[i3 + 2] / R)
    const key = hashKey(ix, iy, iz)
    let bucket = hashGrid.get(key)
    if (!bucket) {
      bucket = []
      hashGrid.set(key, bucket)
    }
    bucket.push(i)
  }

  const rawRidge = new Float32Array(TOTAL_DOTS)
  const absRidge = new Float32Array(TOTAL_DOTS)
  const nbrCounts = new Float32Array(TOTAL_DOTS)

  for (let i = 0; i < TOTAL_DOTS; i++) {
    const i3 = i * 3
    const px = modelPos[i3]
    const py = modelPos[i3 + 1]
    const pz = modelPos[i3 + 2]
    const nx = modelNorm[i3]
    const ny = modelNorm[i3 + 1]
    const nz = modelNorm[i3 + 2]

    const cx = Math.floor(px / R)
    const cy = Math.floor(py / R)
    const cz = Math.floor(pz / R)

    let sumX = 0
    let sumY = 0
    let sumZ = 0
    let cnt = 0

    for (let dz = -1; dz <= 1; dz++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const bucket = hashGrid.get(hashKey(cx + dx, cy + dy, cz + dz))
          if (!bucket) continue
          for (let b = 0; b < bucket.length; b++) {
            const ci = bucket[b]
            const c3 = ci * 3
            const ox = candPos[c3] - px
            const oy = candPos[c3 + 1] - py
            const oz = candPos[c3 + 2] - pz
            if (ox * ox + oy * oy + oz * oz < R2) {
              sumX += ox
              sumY += oy
              sumZ += oz
              cnt++
            }
          }
        }
      }
    }

    let rVal = 0
    if (cnt > 0) {
      rVal = -((sumX / cnt) * nx + (sumY / cnt) * ny + (sumZ / cnt) * nz) / R
    }
    rawRidge[i] = rVal
    absRidge[i] = Math.abs(rVal)
    nbrCounts[i] = cnt
  }

  absRidge.sort()
  const p90 = absRidge[Math.floor(TOTAL_DOTS * 0.9)] || 1
  const sortedCounts = Float32Array.from(nbrCounts).sort()
  const medCount = sortedCounts[TOTAL_DOTS >> 1] || 1

  const aShade = new Float32Array(TOTAL_DOTS * 2)
  for (let i = 0; i < TOTAL_DOTS; i++) {
    const ridge = Math.max(-1, Math.min(1, rawRidge[i] / p90))
    const thin = Math.max(0, Math.min(1, 1 - nbrCounts[i] / (0.55 * medCount)))
    aShade[i * 2] = ridge
    aShade[i * 2 + 1] = thin
  }

  const worldPos = new Float32Array(TOTAL_DOTS * 3)
  let minNonBustX = Infinity
  let maxNonBustX = -Infinity
  for (let i = 0; i < TOTAL_DOTS; i++) {
    const i3 = i * 3
    const wx = modelPos[i3] * 2.8
    const wy = modelPos[i3 + 1] * 2.8 - 0.68
    const wz = modelPos[i3 + 2] * 2.8
    worldPos[i3] = wx
    worldPos[i3 + 1] = wy
    worldPos[i3 + 2] = wz
    if (aPart[i] >= 2) {
      if (wx < minNonBustX) minNonBustX = wx
      if (wx > maxNonBustX) maxNonBustX = wx
    }
  }

  const ptsGeo = new THREE.BufferGeometry()
  ptsGeo.setAttribute("position", new THREE.BufferAttribute(worldPos, 3))
  ptsGeo.setAttribute("aNormal", new THREE.BufferAttribute(modelNorm, 3))
  ptsGeo.setAttribute("aRand", new THREE.BufferAttribute(aRand, 1))
  ptsGeo.setAttribute("aPart", new THREE.BufferAttribute(aPart, 1))
  ptsGeo.setAttribute("aShade", new THREE.BufferAttribute(aShade, 2))

  return { geometry: ptsGeo, minNonBustX, maxNonBustX }
}

export default function PointCloudIntro({ onScatterStart, onScatterComplete }: PointCloudIntroProps) {
  const pageRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const [phase, setPhase] = useState<"loading" | "ready" | "scattering">("loading")
  const [fading, setFading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(false)

  const scatterTriggerRef = useRef<(() => void) | null>(null)
  const onScatterStartRef = useRef(onScatterStart)
  const onScatterCompleteRef = useRef(onScatterComplete)
  onScatterStartRef.current = onScatterStart
  onScatterCompleteRef.current = onScatterComplete

  useEffect(() => {
    const stageEl = stageRef.current
    if (!stageEl) return

    let disposed = false
    let rafId = 0
    let renderer: THREE.WebGLRenderer | null = null
    let cleanupListeners: (() => void) | null = null

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    async function fetchWithProgress(url: string) {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const contentLength = Number(res.headers.get("Content-Length")) || 0
      const reader = res.body?.getReader()
      if (!reader) {
        const buf = await res.arrayBuffer()
        if (!disposed) setProgress(1)
        return buf
      }

      const chunks: Uint8Array[] = []
      let received = 0
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        chunks.push(value)
        received += value.byteLength
        const p = contentLength > 0 ? received / contentLength : Math.min(0.95, received / (1.5 * 1024 * 1024))
        if (!disposed) setProgress(p)
      }

      const merged = new Uint8Array(received)
      let offset = 0
      for (const chunk of chunks) {
        merged.set(chunk, offset)
        offset += chunk.byteLength
      }
      return merged.buffer
    }

    function startScene(dotData: ReturnType<typeof buildDotsFromGeometry>) {
      if (disposed || !stageEl) return
      const { geometry: bustGeo, minNonBustX, maxNonBustX } = dotData

      renderer = new THREE.WebGLRenderer({
        antialias: false,
        powerPreference: "high-performance",
      })
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(dpr)
      renderer.setClearColor(0x0f110d, 1)
      stageEl.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const target = new THREE.Vector3(0, -0.15, 0)
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)

      const uniforms = {
        uTime: { value: 0 },
        uAssemble: { value: reducedMotion ? 1 : 0 },
        uScatter: { value: 0 },
        uSize: { value: 26 * dpr },
        uGlint: { value: -9 },
        uShine: { value: 99 },
        uHead: { value: new THREE.Vector2(0, 0) },
        uLight: { value: new THREE.Vector3(-1.4, 1.2, 1.6) },
        uRingCenter: { value: new THREE.Vector3(0, -0.15, 0) },
        uRingRadius: { value: 0.5 },
        uInk: { value: new THREE.Color("#c9d4b8") },
        uBlue: { value: new THREE.Color("#7fa8a3") },
        uCream: { value: new THREE.Color("#f0e5c8") },
      }

      const bustMat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          attribute vec3 aNormal;
          attribute float aRand;
          attribute float aPart;
          attribute vec2 aShade;

          uniform float uTime;
          uniform float uAssemble;
          uniform float uScatter;
          uniform float uSize;
          uniform float uGlint;
          uniform float uShine;
          uniform vec2 uHead;
          uniform vec3 uLight;
          uniform vec3 uRingCenter;
          uniform float uRingRadius;

          varying float vBright;
          varying float vAlpha;
          varying float vPart;
          varying float vGlint;
          varying float vShine;

          vec3 rotateYX(vec3 v, float ay, float ax) {
            float cx = cos(ax), sx = sin(ax);
            vec3 vx = vec3(v.x, v.y * cx - v.z * sx, v.y * sx + v.z * cx);
            float cy = cos(ay), sy = sin(ay);
            return vec3(vx.x * cy + vx.z * sy, vx.y, -vx.x * sy + vx.z * cy);
          }

          void main() {
            float head = smoothstep(-1.3, -0.6, position.y);
            float ay = uHead.x * (0.25 + 0.75 * head);
            float ax = uHead.y * head;
            vec3 pivot = vec3(0.0, -1.0, 0.0);
            vec3 p = rotateYX(position - pivot, ay, ax) + pivot;
            vec3 n = normalize(rotateYX(aNormal, ay, ax));

            p += n * sin(uTime * 1.4 + aRand * 60.0) * 0.006;

            float r2 = fract(sin(aRand * 91.7) * 43758.5453);
            float t = clamp((uAssemble - aRand * 0.45) / 0.55, 0.0, 1.0);
            float e = t < 0.5
              ? 4.0 * t * t * t
              : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5;
            float ang = aRand * 6.28318530718;
            float rad = uRingRadius * (1.0 + (r2 - 0.5) * 0.06);
            vec3 start = uRingCenter + vec3(sin(ang), cos(ang), 0.0) * rad;
            vec3 arc = vec3(sin(aRand * 40.0 + uTime * 0.3), cos(aRand * 31.0), 0.9 + r2 * 1.4) * sin(e * 3.14159265) * 0.45;
            vec3 pos = mix(start, p, e) + arc;

            // Smooth scatter outward on click
            if (uScatter > 0.0) {
              float st = clamp((uScatter - aRand * 0.25) / 0.75, 0.0, 1.0);
              float sEase = st * st * (3.0 - 2.0 * st);
              float sAng = aRand * 62.831853 + r2 * 6.283185;
              vec3 sDir = normalize(vec3(
                cos(sAng) * (0.6 + r2),
                sin(sAng * 0.73) * (0.6 + aRand * 0.8),
                0.35 + r2 * 1.1
              ));
              pos += sDir * (2.2 + r2 * 4.5) * sEase;
            }

            vec3 toLight = uLight - pos;
            float lit = max(dot(n, normalize(toLight)), 0.0) / (1.0 + dot(toLight, toLight) * 0.32);
            float key = max(dot(n, normalize(vec3(-0.5, 0.6, 0.7))), 0.0);
            float facing = (viewMatrix * vec4(n, 0.0)).z;
            float rim = pow(1.0 - abs(facing), 3.0);

            float b = 0.3 + key * 0.22 + lit * 1.5 + rim * 0.14;
            b *= mix(0.55, 1.0, smoothstep(-0.3, 0.25, facing));

            b *= aShade.x > 0.0 ? 1.0 + aShade.x * 0.7 : 1.0 + aShade.x * 0.5;
            b += aShade.y * (0.26 + key * 0.3);

            if (aPart > 1.5 && aPart < 2.5) b *= 0.9;
            if (aPart > 2.5) b *= 0.78;
            if (aPart > 3.5) b *= 0.7;
            b *= 0.7 + r2 * 0.5;

            float glint = 0.0;
            if (aPart > 1.5) {
              glint = smoothstep(0.09, 0.0, abs(position.x - uGlint));
              b += glint * 1.2;
            }

            float band = p.y - p.x * 0.5 - uShine;
            float shine = exp(-band * band * 4.0);
            b += shine * 1.3;

            vBright = b;
            vAlpha = mix(0.75, 1.0, e) * (1.0 - smoothstep(0.25, 0.98, uScatter));
            vPart = aPart;
            vGlint = glint;
            vShine = shine;

            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = uSize * (0.45 + r2 * r2 * 1.3) * (1.0 + shine * 0.6) * (1.0 - uScatter * 0.4) / -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uInk;
          uniform vec3 uBlue;
          uniform vec3 uCream;

          varying float vBright;
          varying float vAlpha;
          varying float vPart;
          varying float vGlint;
          varying float vShine;

          void main() {
            vec2 d = gl_PointCoord - 0.5;
            float r2 = dot(d, d);
            if (r2 > 0.25) discard;
            float a = exp(-16.0 * r2) * smoothstep(0.25, 0.16, r2) * vAlpha;

            vec3 ink = mix(uInk, uCream, vShine * 0.6);
            if (vPart > 3.5) ink = mix(ink, uBlue, 0.6);
            ink = mix(ink, uBlue, vGlint * 0.7);

            gl_FragColor = vec4(ink * vBright, a);
          }
        `,
      })

      const bustPoints = new THREE.Points(bustGeo, bustMat)
      bustPoints.frustumCulled = false
      scene.add(bustPoints)

      const lightGeo = new THREE.BufferGeometry()
      lightGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0]), 3))
      const lightUniforms = {
        uSize: { value: 240 * dpr },
        uOn: { value: reducedMotion ? 1 : 0 },
      }
      const lightMat = new THREE.ShaderMaterial({
        uniforms: lightUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          uniform float uSize;
          uniform float uOn;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = uSize * uOn / -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          void main() {
            float r = length(gl_PointCoord - 0.5) * 2.0;
            if (r > 1.0) discard;
            float core = smoothstep(0.14, 0.08, r);
            float glow = exp(-4.0 * r) * 0.45 + exp(-12.0 * r) * 0.7;
            float val = (core + glow) * smoothstep(1.0, 0.72, r);
            gl_FragColor = vec4(vec3(val), 1.0);
          }
        `,
      })
      const lightPoints = new THREE.Points(lightGeo, lightMat)
      lightPoints.frustumCulled = false
      lightPoints.position.copy(uniforms.uLight.value)
      scene.add(lightPoints)

      const DUST_COUNT = 900
      const dustPos = new Float32Array(DUST_COUNT * 3)
      const dustRand = new Float32Array(DUST_COUNT)
      for (let i = 0; i < DUST_COUNT; i++) {
        dustPos[i * 3] = (Math.random() * 2 - 1) * 9
        dustPos[i * 3 + 1] = (Math.random() * 2 - 1) * 6
        dustPos[i * 3 + 2] = -6 + Math.random() * 8
        dustRand[i] = Math.random()
      }
      const dustGeo = new THREE.BufferGeometry()
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3))
      dustGeo.setAttribute("aRand", new THREE.BufferAttribute(dustRand, 1))
      const dustUniforms = {
        uTime: { value: 0 },
        uSize: { value: 22 * dpr },
        uOn: { value: reducedMotion ? 1 : 0 },
        uInk: { value: uniforms.uInk.value },
      }
      const dustMat = new THREE.ShaderMaterial({
        uniforms: dustUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
          attribute float aRand;
          uniform float uTime;
          uniform float uSize;
          uniform float uOn;
          varying float vBright;

          void main() {
            vec3 p = position;
            float rise = (0.03 + aRand * 0.05) * uTime;
            p.y = mod(p.y + rise + 6.0, 12.0) - 6.0;
            p.x += sin(uTime * 0.2 + aRand * 40.0) * 0.15;
            vBright = (0.1 + aRand * 0.18) * uOn;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = uSize * (0.5 + aRand) / -mv.z;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uInk;
          varying float vBright;
          void main() {
            vec2 d = gl_PointCoord - 0.5;
            float r2 = dot(d, d);
            if (r2 > 0.25) discard;
            float a = exp(-16.0 * r2) * smoothstep(0.25, 0.16, r2) * vBright;
            gl_FragColor = vec4(uInk * a, a);
          }
        `,
      })
      const dustPoints = new THREE.Points(dustGeo, dustMat)
      dustPoints.frustumCulled = false
      scene.add(dustPoints)

      function resize() {
        if (!renderer) return
        const w = window.innerWidth
        const h = window.innerHeight
        const aspect = w / h
        const tan15 = Math.tan((15 * Math.PI) / 180)
        const dist = Math.max(2.35 / tan15, 1.7 / (tan15 * aspect))

        camera.aspect = aspect
        camera.position.set(0, -0.15, dist)
        camera.lookAt(target)
        camera.updateProjectionMatrix()
        renderer.setSize(w, h, false)

        const pxWorld = (2 * dist * tan15) / h
        uniforms.uRingRadius.value = RING_RADIUS_PX * pxWorld
        uniforms.uRingCenter.value.set(0, -0.15, 0)
      }

      window.addEventListener("resize", resize)
      resize()

      const pointerNDC = new THREE.Vector2(0, 0)
      let pointerActive = false
      let lastTouchTime = -Infinity
      const raycaster = new THREE.Raycaster()
      const lightPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -2.6)
      const hitPoint = new THREE.Vector3()

      const headCurrent = new THREE.Vector2(0, 0)
      const headTarget = new THREE.Vector2(0, 0)
      const lightTarget = new THREE.Vector3().copy(uniforms.uLight.value)

      function updatePointer(e: PointerEvent) {
        pointerNDC.x = (e.clientX / window.innerWidth) * 2 - 1
        pointerNDC.y = -(e.clientY / window.innerHeight) * 2 + 1
        pointerActive = true
        if (e.pointerType === "touch") {
          lastTouchTime = performance.now() * 0.001
        }
      }
      const onPointerLeave = () => {
        pointerActive = false
      }

      window.addEventListener("pointermove", updatePointer)
      window.addEventListener("pointerdown", updatePointer)
      window.addEventListener("pointerleave", onPointerLeave)
      window.addEventListener("pointercancel", onPointerLeave)

      cleanupListeners = () => {
        window.removeEventListener("resize", resize)
        window.removeEventListener("pointermove", updatePointer)
        window.removeEventListener("pointerdown", updatePointer)
        window.removeEventListener("pointerleave", onPointerLeave)
        window.removeEventListener("pointercancel", onPointerLeave)
      }

      const startTime = performance.now()
      let prevTime = startTime
      let readyFired = false
      let scatterStartTime = -1
      let scatterMidFired = false
      let scatterDoneFired = false

      if (reducedMotion) {
        setPhase("ready")
        readyFired = true
      }

      scatterTriggerRef.current = () => {
        if (scatterStartTime >= 0) return
        setPhase("scattering")
        if (reducedMotion) {
          setFading(true)
          onScatterStartRef.current()
          onScatterCompleteRef.current()
          return
        }
        scatterStartTime = performance.now()
      }

      function tick(now: number) {
        if (disposed || !renderer) return
        rafId = requestAnimationFrame(tick)

        const dt = Math.min(0.05, (now - prevTime) * 0.001)
        prevTime = now
        const t = (now - startTime) * 0.001

        if (scatterStartTime >= 0) {
          const sElapsed = (now - scatterStartTime) * 0.001
          const sProg = Math.min(1, sElapsed / 1.15)
          uniforms.uScatter.value = sProg
          if (!scatterMidFired && sProg >= 0.45) {
            scatterMidFired = true
            setFading(true)
            onScatterStartRef.current()
          }
          if (!scatterDoneFired && sProg >= 1) {
            scatterDoneFired = true
            onScatterCompleteRef.current()
            return
          }
        }

        if (!reducedMotion) {
          uniforms.uTime.value = t
          dustUniforms.uTime.value = t
          uniforms.uAssemble.value = Math.min(1, t / 2.6)

          const scatterFade = 1 - uniforms.uScatter.value
          const lightTargetOn = Math.min(1, 1.6 * uniforms.uAssemble.value) * scatterFade
          lightUniforms.uOn.value += (lightTargetOn - lightUniforms.uOn.value) * (1 - Math.exp(-dt * 4))
          dustUniforms.uOn.value += (scatterFade - dustUniforms.uOn.value) * (1 - Math.exp(-dt * 0.8))

          if (!readyFired && uniforms.uAssemble.value > 0.55) {
            readyFired = true
            setPhase("ready")
          }

          if (t >= 2.34 && t <= 4.54) {
            const s = (t - 2.34) / 2.2
            uniforms.uShine.value = 2.8 - (1 - (1 - s) * (1 - s)) * 7.4
          } else {
            uniforms.uShine.value = 99
          }

          if (t >= 4.6) {
            const cycle = (t - 4.6) % 4.2
            if (cycle <= 0.9) {
              const gStart = minNonBustX - 0.15
              const gEnd = maxNonBustX + 0.15
              uniforms.uGlint.value = gStart + (cycle / 0.9) * (gEnd - gStart)
            } else {
              uniforms.uGlint.value = -9
            }
          } else {
            uniforms.uGlint.value = -9
          }
        }

        const nowSec = now * 0.001
        const touchExpired = lastTouchTime > 0 && nowSec - lastTouchTime > 1.5
        const hasPointer = pointerActive && !touchExpired

        if (hasPointer) {
          raycaster.setFromCamera(pointerNDC, camera)
          if (raycaster.ray.intersectPlane(lightPlane, hitPoint)) {
            lightTarget.copy(hitPoint)
          }
          headTarget.set(0.5 * pointerNDC.x, 0.18 * pointerNDC.y)

          if (reducedMotion) {
            uniforms.uLight.value.copy(lightTarget)
          } else {
            uniforms.uLight.value.lerp(lightTarget, 1 - Math.exp(-dt * 5))
            headCurrent.lerp(headTarget, 1 - Math.exp(-dt * 3))
          }
        } else {
          if (reducedMotion) {
            uniforms.uLight.value.set(0, 0.5, 2.6)
          } else {
            lightTarget.set(1.9 * Math.sin(0.45 * t), 0.5 + 0.8 * Math.cos(0.33 * t), 2.6)
            headTarget.set(0.35 * Math.sin(0.45 * t), 0.12 * Math.cos(0.33 * t))
            uniforms.uLight.value.lerp(lightTarget, 1 - Math.exp(-dt * 5))
            headCurrent.lerp(headTarget, 1 - Math.exp(-dt * 1.5))
          }
        }

        if (!reducedMotion) {
          uniforms.uHead.value.set(headCurrent.x, -headCurrent.y)
        }
        lightPoints.position.copy(uniforms.uLight.value)

        renderer.render(scene, camera)
      }

      rafId = requestAnimationFrame(tick)
    }

    async function init() {
      try {
        const buffer = await fetchWithProgress(MODEL_URL)
        if (disposed) return
        const gltfLoader = new GLTFLoader()
        const gltf = await new Promise<{ scene: THREE.Group }>((resolve, reject) => {
          gltfLoader.parse(buffer, "", resolve, reject)
        })
        if (disposed) return

        let firstMesh: THREE.Mesh | null = null
        gltf.scene.traverse((obj) => {
          if (!firstMesh && (obj as THREE.Mesh).isMesh) {
            firstMesh = obj as THREE.Mesh
          }
        })
        if (!firstMesh) throw new Error("No mesh found in GLB")

        ;(firstMesh as THREE.Mesh).updateWorldMatrix(true, false)
        const geo = (firstMesh as THREE.Mesh).geometry.clone()
        geo.applyMatrix4((firstMesh as THREE.Mesh).matrixWorld)
        if (!geo.attributes.normal) {
          geo.computeVertexNormals()
        }

        const dotData = buildDotsFromGeometry(geo)
        if (disposed) return
        setProgress(1)

        if (!reducedMotion) {
          await new Promise((r) => setTimeout(r, 380))
        }
        if (disposed) return

        startScene(dotData)
      } catch (err) {
        console.error("Failed to load bust:", err)
        if (!disposed) setError(true)
      }
    }

    init()

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      if (cleanupListeners) cleanupListeners()
      if (renderer) {
        renderer.dispose()
        if (renderer.domElement.parentNode === stageEl) {
          stageEl.removeChild(renderer.domElement)
        }
      }
    }
  }, [])

  const pct = Math.round(Math.max(0, Math.min(1, progress)) * 100)
  const ringDots = Array.from({ length: RING_COUNT }, (_, i) => {
    const angle = (i / RING_COUNT) * Math.PI * 2 - Math.PI / 2
    const cx = (RING_RADIUS_PX * Math.cos(angle)).toFixed(2)
    const cy = (RING_RADIUS_PX * Math.sin(angle)).toFixed(2)
    const on = i / RING_COUNT < progress
    return <circle key={i} cx={cx} cy={cy} r="1.6" {...(on ? { "data-on": "" } : {})} />
  })

  const handleClick = () => {
    if (phase === "ready" && scatterTriggerRef.current) {
      scatterTriggerRef.current()
    }
  }

  return (
    <main
      ref={pageRef}
      className="page"
      data-phase={phase}
      data-fading={fading ? "true" : undefined}
      onClick={handleClick}
    >
      <div ref={stageRef} className="stage" aria-hidden="true" />
      <div
        className="loader"
        role="progressbar"
        aria-label="Loading the dots"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <svg className="loader-ring" viewBox="-110 -110 220 220" aria-hidden="true">
          {ringDots}
        </svg>
        <span className="counter">{error ? "Could not load" : String(pct).padStart(3, "0")}</span>
        <span className="label">{error ? "Refresh to try again" : "66,000 dots"}</span>
      </div>
      <h1 className="name">Diya Vinod</h1>
      <p className="tagline">Click anywhere to enter</p>
    </main>
  )
}
