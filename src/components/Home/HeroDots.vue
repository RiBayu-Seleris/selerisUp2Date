<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useIsDark } from "@/utils/useIsDark";

const props = defineProps([
  "globe",
  "section",
  "block",
  "live",
  "lamps",
  "lampScale",
]);

const canvas = ref(null);
const isDark = useIsDark();

const GAP = 24;

const LIGHT = {
  dot: "25,82,121",
  dotA: 0.22,
  glow: "42,184,87",
  haloA: 0.15,
  litA: 0.9,
};

const DARK = {
  dot: "200,214,224",
  dotA: 0.14,
  glow: "60,214,120",
  haloA: 0.13,
  litA: 0.85,
};

let ctx = null;
let W = 0;
let H = 0;
let dpr = 1;
let raf = 0;
let last = 0;
let shown = true;
let still = false;
let dead = false;
const G = { x: 0, y: 0, r: 0 };
const B = { x0: 0, y0: 0, x1: 0, y1: 0 };
let bottom = 0;
let pts = [];
let base = null;
let baseKey = "";
let mask = null;
let maskKey = "";
let routes = [];
let us = [];
let ro = null;
let io = null;

const pageOffset = (el) => {
  let x = 0;
  let y = 0;
  for (let n = el; n; n = n.offsetParent) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { x, y };
};

const spline = (p0, p1, p2, p3, t) =>
  0.5 *
  (2 * p1 +
    (p2 - p0) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t +
    (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);

function layer() {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(W * dpr));
  c.height = Math.max(1, Math.round(H * dpr));
  const g = c.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c, g };
}

function locate() {
  const at = pageOffset(canvas.value);
  const globe = props.globe;
  if (globe?.canvas && globe.center) {
    const c = globe.center();
    const o = pageOffset(globe.canvas);
    G.x = o.x - at.x + c.x;
    G.y = o.y - at.y + c.y;
    G.r = c.r;
  }
  if (props.block) {
    const o = pageOffset(props.block);
    B.x0 = o.x - at.x;
    B.y0 = o.y - at.y;
    B.x1 = B.x0 + props.block.offsetWidth;
    B.y1 = B.y0 + props.block.offsetHeight;
  }
  bottom = props.section
    ? pageOffset(props.section).y - at.y + props.section.offsetHeight
    : H;
}

function paintDots(pal) {
  pts = [];
  const cols = Math.ceil(W / GAP) + 1;
  const rows = Math.ceil(H / GAP) + 1;
  const ox = (W - (cols - 1) * GAP) / 2;
  const fall = Math.max(240, H * 0.6);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = ox + c * GAP;
      const y = 10 + r * GAP;
      const d = Math.hypot(x - G.x, y - G.y);
      if (G.r && d < G.r * 1.03) continue;
      const near = G.r ? Math.max(0, 1 - (d - G.r) / fall) : 0;
      pts.push({ x, y, f: 0.5 + 0.5 * near });
    }
  }
  base = layer();
  for (const p of pts) {
    base.g.fillStyle = `rgba(${pal.dot},${(pal.dotA * p.f).toFixed(3)})`;
    base.g.beginPath();
    base.g.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
    base.g.fill();
  }
}

function buildMask() {
  mask = layer();
  const m = mask.g;
  m.save();
  m.shadowColor = "rgba(0,0,0,0.66)";
  m.shadowBlur = 60 * dpr;
  m.shadowOffsetX = 10000 * dpr;
  m.fillStyle = "#000000";
  m.fillRect(B.x0 - 40 - 10000, B.y0 - 28, B.x1 - B.x0 + 80, B.y1 - B.y0 + 56);
  m.restore();
  const top = bottom - 130;
  const fade = m.createLinearGradient(0, top, 0, bottom + 20);
  fade.addColorStop(0, "rgba(0,0,0,0)");
  fade.addColorStop(1, "rgba(0,0,0,1)");
  m.fillStyle = fade;
  m.fillRect(0, top, W, Math.max(0, H - top));
  if (G.r > 0) {
    m.fillStyle = "#000000";
    m.beginPath();
    m.arc(G.x, G.y, G.r, 0, Math.PI * 2);
    m.fill();
  }
}

function pick(from, band = [0.12, 0.88]) {
  const diag = Math.hypot(W, H) || 1;
  let found = null;
  for (let k = 0; k < 24; k++) {
    const c = {
      x: 0.08 + Math.random() * 0.84,
      y: band[0] + Math.random() * (band[1] - band[0]),
    };
    if (G.r && Math.hypot(c.x * W - G.x, c.y * H - G.y) < G.r * 0.95) {
      continue;
    }
    found = c;
    const dist = Math.hypot((c.x - from.x) * W, (c.y - from.y) * H) / diag;
    if (dist > 0.22 && dist < 0.5) break;
  }
  return found || { x: 0.3, y: 0.4 };
}

function lamp(i, dt) {
  if (!routes[i]) {
    const n = Math.max(1, props.lamps || 1);
    const band =
      n === 1
        ? [0.12, 0.88]
        : [0.08 + (0.84 * i) / n, 0.08 + (0.84 * (i + 1)) / n];
    const start = { x: 0.5, y: n === 1 ? 0.25 : (band[0] + band[1]) / 2 };
    const second = pick(start, band);
    routes[i] = { band, titik: [start, start, second, pick(second, band)] };
    us[i] = 0;
  }
  const { band, titik: route } = routes[i];
  us[i] += dt / 8;
  while (us[i] >= 1) {
    us[i] -= 1;
    route.shift();
    route.push(pick(route[2], band));
  }
  const [a, b, c, d] = route;
  return {
    x: spline(a.x, b.x, c.x, d.x, us[i]) * W,
    y: spline(a.y, b.y, c.y, d.y, us[i]) * H,
  };
}

function frame(dt) {
  if (!ctx || !W || !canvas.value) return;
  locate();
  const pal = isDark.value ? DARK : LIGHT;
  const bk = [W, H, G.x, G.y, G.r, isDark.value ? 1 : 0]
    .map(Math.round)
    .join(",");
  if (bk !== baseKey) {
    baseKey = bk;
    paintDots(pal);
  }
  const mk = [W, H, G.x, G.y, G.r, B.x0, B.y0, B.x1, B.y1, bottom]
    .map(Math.round)
    .join(",");
  if (mk !== maskKey) {
    maskKey = mk;
    buildMask();
  }
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(base.c, 0, 0, W, H);
  const LR =
    Math.max(150, Math.min(W * 0.23, 340)) * (Number(props.lampScale) || 1);
  const lights = [];
  for (let i = 0; i < Math.max(1, props.lamps || 1); i++) {
    const L = lamp(i, dt);
    lights.push(L);
    const halo = ctx.createRadialGradient(L.x, L.y, 0, L.x, L.y, LR);
    halo.addColorStop(0, `rgba(${pal.glow},${pal.haloA})`);
    halo.addColorStop(1, `rgba(${pal.glow},0)`);
    ctx.fillStyle = halo;
    ctx.fillRect(L.x - LR, L.y - LR, LR * 2, LR * 2);
  }
  for (const p of pts) {
    let s = 0;
    for (const L of lights) {
      const dx = p.x - L.x;
      const dy = p.y - L.y;
      const q = (dx * dx + dy * dy) / (LR * LR);
      if (q < 1) s = Math.max(s, (1 - q) * (1 - q));
    }
    if (s <= 0) continue;
    ctx.fillStyle = `rgba(${pal.glow},${(pal.litA * s).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.1 + 1.4 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "destination-out";
  ctx.drawImage(mask.c, 0, 0);
  ctx.restore();
}

function resize() {
  const el = canvas.value;
  if (!el || !ctx) return;
  const w = el.clientWidth;
  const h = el.clientHeight;
  if (!w || !h) return;
  const d = Math.max(
    0.75,
    Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1.2e6 / (w * h))),
  );
  const bw = Math.round(w * d);
  const bh = Math.round(h * d);
  if (bw === el.width && bh === el.height && d === dpr && w === W && h === H) {
    return;
  }
  dpr = d;
  W = w;
  H = h;
  el.width = bw;
  el.height = bh;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  baseKey = "";
  maskKey = "";
  if (still && props.live) frame(0);
}

watch(
  () => [props.globe, props.section, props.block, props.live],
  () => {
    if (still && props.live) requestAnimationFrame(() => frame(0));
  },
);

watch(isDark, () => {
  baseKey = "";
  if (still && props.live) frame(0);
});

defineExpose({ canvas });

onMounted(() => {
  const el = canvas.value;
  if (!el) return;
  dead = false;
  ctx = el.getContext("2d");
  still = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  resize();
  ro = new ResizeObserver(() => resize());
  ro.observe(el);
  io = new IntersectionObserver((list) => {
    shown = list[list.length - 1].isIntersecting;
  });
  io.observe(el);
  if (still) return;
  const loop = (ms) => {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    if (!props.live || !shown || document.hidden) {
      last = 0;
      return;
    }
    if (last && ms - last < 30) return;
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0;
    last = ms;
    frame(dt);
  };
  raf = requestAnimationFrame(loop);
});

onBeforeUnmount(() => {
  dead = true;
  cancelAnimationFrame(raf);
  ro?.disconnect();
  io?.disconnect();
});
</script>

<template>
  <canvas
    ref="canvas"
    class="pointer-events-none absolute top-0 left-[calc(50%-50vw)] z-0 block h-full w-screen"
    aria-hidden="true"
  />
</template>
