<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useIsDark } from "@/utils/useIsDark";

const emit = defineEmits(["need"]);

const canvas = ref(null);
const isDark = useIsDark();

const LIGHT = {
  halo: ["rgba(42,184,87,0.22)", "rgba(46,196,182,0.08)"],
  body: [
    "rgba(255,255,255,0.86)",
    "rgba(234,242,247,0.78)",
    "rgba(208,223,233,0.74)",
  ],
  landFill: [
    "rgba(42,184,87,0.3)",
    "rgba(25,82,121,0.3)",
    "rgba(25,82,121,0.42)",
  ],
  coast: "rgba(25,82,121,0.55)",
  border: "rgba(255,255,255,0.9)",
  back: "rgba(25,82,121,0.07)",
  grid: "rgba(25,82,121,0.09)",
  emboss: "rgba(10,40,60,0.22)",
  shade: ["rgba(14,45,70,0.06)", "rgba(14,45,70,0.34)"],
  spec: "rgba(255,255,255,0.5)",
  atmo: "rgba(90,190,235,0.38)",
  air: "rgba(120,205,250,0.14)",
  airLine: "rgba(120,210,250,0.85)",
  rimHi: "rgba(42,184,87,0.45)",
  arc: "25,82,121",
  arcA: 0.24,
  track: 0.26,
  link: "90,169,214",
  glass: ["rgba(255,255,255,0.62)", "rgba(255,255,255,0.3)"],
  edge: ["rgba(255,255,255,0.95)", "rgba(25,82,121,0.14)"],
  shadow: "rgba(25,82,121,0.08)",
};

const DARK = {
  halo: ["rgba(42,184,87,0.3)", "rgba(46,196,182,0.1)"],
  body: ["rgba(44,48,54,0.9)", "rgba(30,33,38,0.84)", "rgba(20,22,26,0.82)"],
  landFill: [
    "rgba(120,230,170,0.32)",
    "rgba(70,180,145,0.28)",
    "rgba(45,130,115,0.34)",
  ],
  coast: "rgba(150,225,185,0.65)",
  border: "rgba(18,19,22,0.75)",
  back: "rgba(150,225,185,0.06)",
  grid: "rgba(255,255,255,0.07)",
  emboss: "rgba(0,0,0,0.38)",
  shade: ["rgba(0,0,0,0.12)", "rgba(0,0,0,0.5)"],
  spec: "rgba(255,255,255,0.12)",
  atmo: "rgba(80,220,170,0.36)",
  air: "rgba(80,220,170,0.12)",
  airLine: "rgba(110,230,190,0.6)",
  rimHi: "rgba(60,255,122,0.4)",
  arc: "255,255,255",
  arcA: 0.18,
  track: 0.32,
  link: "130,195,235",
  glass: ["rgba(255,255,255,0.16)", "rgba(255,255,255,0.05)"],
  edge: ["rgba(255,255,255,0.5)", "rgba(255,255,255,0.12)"],
  shadow: "rgba(0,0,0,0.18)",
};

const STYLES = {
  teal: ["#B5F3EC", "#2EC4B6", "#117A71"],
  navy: ["#8DBBDA", "#1F5F8A", "#0D3150"],
  green: ["#BDF3CF", "#2AB857", "#14773A"],
  sky: ["#D3ECFA", "#5AA9D6", "#27638B"],
  core: ["#AEF2CB", "#1E9E77", "#123F63"],
};

const ICON_PATHS = {
  heart:
    "M12 20s-6.6-4.1-8.7-8.1A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.7 5.2C18.6 15.9 12 20 12 20z",
  pulse: "M6.2 12.4h2.6l1.3-2.4 2.1 4.6 1.5-3 1 1.1h3.1",
  wind: "M3 8.5h10.5a2.75 2.75 0 1 0-2.75-2.75M3 12.5h15a3 3 0 1 1-3 3M3 16.5h6.5",
  shield: "M12 3.5l6.5 2.8v5c0 4-2.7 7.4-6.5 8.9-3.8-1.5-6.5-4.9-6.5-8.9v-5z",
  check: "M9.2 12l2 2 3.8-3.9",
  page: "M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z",
  fold: "M14 3.5v4h4z",
  lines: "M9 12.5h6M9 16h4",
  plus: "M10 5.5h4a1 1 0 0 1 1 1V9h2.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H15v2.5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V15H6.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1H9V6.5a1 1 0 0 1 1-1z",
  body: "M4.8 20.2c.6-3.9 3.6-6.2 7.2-6.2s6.6 2.3 7.2 6.2z",
  tower: "M6.5 20.5V6a1.5 1.5 0 0 1 1.5-1.5h6A1.5 1.5 0 0 1 15.5 6v14.5z",
  wing: "M15.5 10h2.5a1.5 1.5 0 0 1 1.5 1.5v9h-4z",
  drop: "M12 3.5s6 6.4 6 10.3a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5z",
  brainL:
    "M12 4.6A2.9 2.9 0 0 0 7 5.5A3.3 3.3 0 0 0 3.9 10.1A3.2 3.2 0 0 0 4.6 15.6A3.1 3.1 0 0 0 8.6 19.3A2.6 2.6 0 0 0 12 18.6Z",
  brainR:
    "M12 4.6A2.9 2.9 0 0 1 17 5.5A3.3 3.3 0 0 1 20.1 10.1A3.2 3.2 0 0 1 19.4 15.6A3.1 3.1 0 0 1 15.4 19.3A2.6 2.6 0 0 1 12 18.6Z",
  foldsL:
    "M9.6 6.6c-.9.5-1.3 1.6-.8 2.6M5.3 10.8c1.3-.3 2.5.3 3 1.5M4.9 14.4c1-.1 1.9.5 2.2 1.4M7.4 17.7c.6-.9 1.8-1.3 2.9-.9M10.3 12.3c-.8.5-1 1.5-.5 2.3",
  circuit:
    "M12 7h3.1l1.4 1.4h1.9M15.1 7V5.7M16.7 12.1h1.5l1.2-1.2M12 17.2h2.6l1.5-1.5h1.6M14.6 17.2v1.1",
};

const CIRCUIT_NODES = [
  [18.4, 8.4],
  [15.1, 5.7],
  [19.4, 10.9],
  [17.7, 15.7],
  [14.6, 18.3],
];

const CITIES = [
  [-6.2, 106.8],
  [1.35, 103.8],
  [3.6, 98.7],
  [-3.0, 104.8],
  [-7.25, 112.75],
  [-8.65, 115.2],
  [-1.27, 116.8],
  [-0.03, 109.3],
  [-5.15, 119.4],
  [1.47, 124.8],
  [-3.7, 128.2],
  [-2.53, 140.7],
  [-10.2, 123.6],
];

const NODES = [
  [3.14, 101.69],
  [13.75, 100.5],
  [10.82, 106.63],
  [14.6, 120.98],
  [22.32, 114.17],
  [3.6, 98.67],
  [-7.25, 112.75],
  [-5.15, 119.41],
  [-12.46, 130.84],
  [-2.53, 140.7],
  [16.84, 96.17],
  [-8.65, 115.22],
  [4.94, 114.95],
  [7.07, 125.61],
  [-31.95, 115.86],
];

const ICON_CYCLE = [
  { icon: "heart", st: "pearl" },
  { icon: "shield", st: "navy" },
  { icon: "cross", st: "green" },
  { icon: "doc", st: "pearl" },
  { icon: "wind", st: "teal" },
  { icon: "user", st: "pearl" },
  { icon: "building", st: "sky" },
  { icon: "drop", st: "pearl" },
];

const HUB = [-6.2, 106.8];
const CENTER = -(HUB[1] * Math.PI) / 180;
const SWAY = 0.2;
const SWING = 24;
const HOLD = 0.45;
const GROW = 1.6;
const FROM = 0.7;
const CAP_MIN = 180;
const STILL_T = 9;

let ctx = null;
let host = null;
let grip = null;
let W = 0;
let H = 0;
let dpr = 1;
let lw = 1;
let ui = 1;
let world = null;
let BX = new Float32Array(0);
let BY = new Float32Array(0);
let BZ = new Float32Array(0);
let landT0 = null;
let homes = [];
let seeds = [];
let rings = [];
let live = [];
let ripples = [];
let pulses = [];
let chips = [];
let nodes = [];
let links = [];
let hubGeo = null;
let nextSpawn = 0;
let nextChip = 0;
let iconTurn = 0;
let glow = null;
let paths = {};
let gridLines = [];
let raf = 0;
let shown = true;
let still = false;
let dead = false;
let enterT0 = null;
let io = null;
let ro = null;
let lastNeed = 0;
let tailEl = null;
let fade = null;
const geo = {
  cx: 0,
  cy: 0,
  r: 0,
  horizon: 0,
  top: 0,
  tilt: 0,
  room: 120,
  ground: 0,
};
const final = { x: 0, y: 0, r: 0 };
const hub = { x: 0, y: 0, z: 1 };
let under = null;
let over = null;
let layerTop = 0;
let layerKey = "";
let work = null;
let offX = 0;
let offY = 0;

const vec = (lat, lon) => {
  const a = (lat * Math.PI) / 180;
  const b = (lon * Math.PI) / 180;
  return {
    x: Math.cos(a) * Math.sin(b),
    y: Math.sin(a),
    z: Math.cos(a) * Math.cos(b),
  };
};

function sprite(rgb) {
  const sp = document.createElement("canvas");
  sp.width = 64;
  sp.height = 64;
  const g = sp.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.18, `rgba(${rgb},0.95)`);
  grad.addColorStop(0.5, `rgba(${rgb},0.3)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return sp;
}

function build() {
  homes = [vec(1.35, 103.8)];
  hubGeo = vec(HUB[0], HUB[1]);
  seeds = CITIES.map(([lat, lon]) => vec(lat, lon));
  nodes = NODES.map(([lat, lon]) => ({
    v: vec(lat, lon),
    P: new Float32Array(99),
    q: null,
    sx: 0,
    sy: 0,
    a: 0,
  }));
  links = [];
  nodes.forEach((n, i) => {
    const near = nodes
      .map((m, j) => ({ j, d: n.v.x * m.v.x + n.v.y * m.v.y + n.v.z * m.v.z }))
      .filter((o) => o.j !== i)
      .sort((a, b) => b.d - a.d)
      .slice(0, 2);
    for (const o of near) {
      const key = `${Math.min(i, o.j)}-${Math.max(i, o.j)}`;
      if (!links.some((l) => l.key === key)) links.push({ key, a: i, b: o.j });
    }
  });

  rings = [
    {
      k: 1.045,
      f: 0.34,
      psi: -0.34,
      phi: 1.05,
      side: 1,
      wob: 0,
      rgb: "42,184,87",
      comets: [
        { s: 0, T: 6.5 },
        { s: 0.5, T: 6.5 },
      ],
    },
    {
      k: 1.075,
      f: 0.52,
      psi: 0.26,
      phi: 1.2,
      side: -1,
      wob: 2.1,
      rgb: "46,196,182",
      comets: [{ s: 0.3, T: 7.5 }],
    },
    {
      k: 1.105,
      f: 0.7,
      psi: -0.04,
      phi: 0.92,
      side: 1,
      wob: 4.2,
      rgb: "90,169,214",
      comets: [{ s: 0.7, T: 8.5 }],
    },
  ];
  for (const ring of rings) ring.glow = sprite(ring.rgb);

  paths = Object.fromEntries(
    Object.entries(ICON_PATHS).map(([key, d]) => [key, new Path2D(d)]),
  );
  const toLine = (pairs) => {
    const out = new Float32Array(pairs.length * 3);
    pairs.forEach(([lat, lon], i) => {
      const v = vec(lat, lon);
      out[i * 3] = v.x;
      out[i * 3 + 1] = v.y;
      out[i * 3 + 2] = v.z;
    });
    return out;
  };
  gridLines = [];
  for (let lon = -180; lon < 180; lon += 30) {
    const pairs = [];
    for (let lat = -80; lat <= 80; lat += 4) pairs.push([lat, lon]);
    gridLines.push(toLine(pairs));
  }
  for (const lat of [-60, -30, 0, 30, 60]) {
    const pairs = [];
    for (let lon = -180; lon <= 180; lon += 4) pairs.push([lat, lon]);
    gridLines.push(toLine(pairs));
  }
  glow = sprite("42,184,87");
}

function fetchWorld() {
  fetch("/assets/data/world.json")
    .then((r) => r.json())
    .then((j) => {
      if (dead) return;
      const q = j.q;
      const decode = (arr) => {
        const n = arr.length / 2;
        const out = new Float32Array(n * 3);
        let x = 0;
        let y = 0;
        for (let i = 0; i < n; i++) {
          if (i === 0) {
            x = arr[0];
            y = arr[1];
          } else {
            x += arr[i * 2];
            y += arr[i * 2 + 1];
          }
          const lon = (x / q) * (Math.PI / 180);
          const lat = (y / q) * (Math.PI / 180);
          out[i * 3] = Math.cos(lat) * Math.sin(lon);
          out[i * 3 + 1] = Math.sin(lat);
          out[i * 3 + 2] = Math.cos(lat) * Math.cos(lon);
        }
        return out;
      };
      const landRings = j.land.map(decode);
      const borderLines = j.borders.map(decode);
      let max = 0;
      const cells = new Map();
      const bin = (arr) => {
        max = Math.max(max, arr.length / 3);
        for (let i = 0; i < arr.length; i += 6) {
          const p = { x: arr[i], y: arr[i + 1], z: arr[i + 2] };
          const row = Math.min(21, Math.floor((p.y + 1) * 11));
          const col =
            Math.floor((Math.atan2(p.x, p.z) / Math.PI + 1) * 22.5) % 45;
          const key = row * 45 + col;
          if (!cells.has(key)) cells.set(key, []);
          cells.get(key).push(p);
        }
      };
      for (const ring of landRings) bin(ring);
      for (const line of borderLines) bin(line);
      BX = new Float32Array(max);
      BY = new Float32Array(max);
      BZ = new Float32Array(max);
      world = {
        land: landRings,
        borders: borderLines,
        pool: [...cells.values()],
      };
      landT0 = null;
      if (still) draw(STILL_T);
    })
    .catch(() => {});
}

function addRing(path, ring, rot, cx, cy, R, flip) {
  const n = ring.length / 3;
  const sign = flip ? -1 : 1;
  let visible = 0;
  let s = -1;
  for (let i = 0; i < n; i++) {
    const x = ring[i * 3];
    const y = ring[i * 3 + 1];
    const z = ring[i * 3 + 2];
    const x1 = x * rot.ct + z * rot.st;
    const z1 = -x * rot.st + z * rot.ct;
    BX[i] = x1;
    BY[i] = y * rot.ca - z1 * rot.sa;
    BZ[i] = sign * (y * rot.sa + z1 * rot.ca);
    if (BZ[i] >= 0) {
      visible++;
      if (s < 0) s = i;
    }
  }
  if (!visible) return;
  if (visible === n) {
    path.moveTo(cx + BX[0] * R, cy - BY[0] * R);
    for (let i = 1; i < n; i++) path.lineTo(cx + BX[i] * R, cy - BY[i] * R);
    path.closePath();
    return;
  }
  path.moveTo(cx + BX[s] * R, cy - BY[s] * R);
  let exit = 0;
  for (let k = 0; k < n; k++) {
    const a = (s + k) % n;
    const b = (s + k + 1) % n;
    const za = BZ[a];
    const zb = BZ[b];
    if (za >= 0 && zb >= 0) {
      path.lineTo(cx + BX[b] * R, cy - BY[b] * R);
      continue;
    }
    if (za < 0 && zb < 0) continue;
    const f = za / (za - zb);
    let ex = BX[a] + (BX[b] - BX[a]) * f;
    let ey = BY[a] + (BY[b] - BY[a]) * f;
    const l = Math.hypot(ex, ey) || 1;
    ex /= l;
    ey /= l;
    const ang = Math.atan2(-ey, ex);
    if (za >= 0) {
      path.lineTo(cx + ex * R, cy - ey * R);
      exit = ang;
    } else {
      let d = ang - exit;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      path.arc(cx, cy, R, exit, exit + d, d < 0);
      path.lineTo(cx + BX[b] * R, cy - BY[b] * R);
    }
  }
  path.closePath();
}

function addLine(path, line, rot, cx, cy, R) {
  const n = line.length / 3;
  let pen = false;
  for (let i = 0; i < n; i++) {
    const x = line[i * 3];
    const y = line[i * 3 + 1];
    const z = line[i * 3 + 2];
    const x1 = x * rot.ct + z * rot.st;
    const z1 = -x * rot.st + z * rot.ct;
    if (y * rot.sa + z1 * rot.ca < 0) {
      pen = false;
      continue;
    }
    const sx = cx + x1 * R;
    const sy = cy - (y * rot.ca - z1 * rot.sa) * R;
    if (pen) path.lineTo(sx, sy);
    else path.moveTo(sx, sy);
    pen = true;
  }
}

function resize() {
  const el = canvas.value;
  if (!el || !ctx) return;
  const w = el.clientWidth;
  const h = el.clientHeight;
  if (!w || !h) return;
  const d = Math.max(
    0.75,
    Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(3.2e6 / (w * h))),
  );
  const bw = Math.round(w * d);
  const bh = Math.round(h * d);
  if (bw !== el.width || bh !== el.height || d !== dpr) {
    el.width = bw;
    el.height = bh;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  W = w;
  H = h;
  dpr = d;
  layout();
  if (still) draw(STILL_T);
}

function layout() {
  const el = canvas.value;
  const top = grip ? grip.offsetTop - el.offsetTop : H * 0.5;
  const cx = grip
    ? grip.offsetLeft - el.offsetLeft + grip.offsetWidth / 2
    : W / 2;
  const tail = tailEl ? Math.min(tailEl.offsetHeight, H * 0.4) : 0;
  const ground = H - tail;
  const narrow = W < 640;
  const shrink = narrow ? 0.82 : 1;
  ui = Math.min(1.1, Math.max(0.78, Math.sqrt(W / 1440)));
  const gap = Math.min(104, Math.max(64, ground * 0.11)) * shrink;
  const half = Math.max(cx, W - cx);
  const cap = Math.max(
    80,
    Math.min(half, ground - Math.min(top + gap, ground * 0.74)),
  );
  const horizon = ground - cap;
  const r = (half * half + cap * cap) / (2 * cap);
  const focus = narrow ? 0.5 : 0.52;
  const lift = Math.max(-1, Math.min(1, (r - focus * cap) / r));
  geo.cx = cx;
  geo.r = r;
  geo.cy = horizon + r;
  geo.horizon = horizon;
  geo.top = top;
  geo.tilt = (HUB[0] * Math.PI) / 180 - Math.asin(lift);
  geo.room = Math.max(60, horizon + focus * cap - top - 14);
  geo.ground = ground;
  fade = null;
  if (tail > 0) {
    fade = ctx.createLinearGradient(0, ground, 0, H);
    fade.addColorStop(0, "rgba(0,0,0,0)");
    fade.addColorStop(0.25, "rgba(0,0,0,0.16)");
    fade.addColorStop(0.5, "rgba(0,0,0,0.5)");
    fade.addColorStop(0.75, "rgba(0,0,0,0.84)");
    fade.addColorStop(1, "rgba(0,0,0,1)");
  }
  final.x = cx;
  final.y = geo.cy;
  final.r = r;
  lw = Math.min(1.6, Math.max(1, Math.pow(r / 300, 0.3)));
  const base = top + 64 * shrink;
  const need = Math.ceil(Math.max(base / 0.74, base + Math.min(CAP_MIN, half)));
  if (need !== lastNeed) {
    lastNeed = need;
    emit("need", need);
  }
}

function pickTarget() {
  const cells = world && world.pool.length ? world.pool : null;
  if (!cells) return seeds[Math.floor(Math.random() * seeds.length)];
  const c = cells[Math.floor(Math.random() * cells.length)];
  return c[Math.floor(Math.random() * c.length)];
}

function spawnArc(t, proj, cx, cy, R, age) {
  const minAng = Math.min(0.3, 60 / R);
  for (let k = 0; k < 60; k++) {
    const a =
      Math.random() < 0.1
        ? homes[Math.floor(Math.random() * homes.length)]
        : pickTarget();
    const q = proj(a);
    if (q.z < 0.04) continue;
    const sx = cx + q.x * R;
    const sy = cy - q.y * R;
    if (sx < -0.04 * W || sx > 1.04 * W || sy > H * 1.25) continue;
    const ang = Math.acos(
      Math.max(-1, Math.min(1, q.x * hub.x + q.y * hub.y + q.z * hub.z)),
    );
    if (ang < minAng || ang > 1.4) continue;
    const dur = 2.4 + Math.random() * 1.2;
    live.push({
      to: a,
      lift: (0.05 + ang * 0.22) * Math.min(1, 320 / R),
      t0: t - (age || 0) * dur,
      dur,
      hit: !!age,
      P: new Float32Array(99),
    });
    return;
  }
}

function arcLine(q, lift, out) {
  const ang = Math.acos(
    Math.max(-1, Math.min(1, q.x * hub.x + q.y * hub.y + q.z * hub.z)),
  );
  const tiny = ang < 1e-3;
  const sinA = Math.sin(ang);
  for (let i = 0; i <= 32; i++) {
    const u = i / 32;
    const A = tiny ? 1 - u : Math.sin((1 - u) * ang) / sinA;
    const B = tiny ? u : Math.sin(u * ang) / sinA;
    const h = 1 + lift * Math.sin(Math.PI * u);
    out[i * 3] = (A * hub.x + B * q.x) * h;
    out[i * 3 + 1] = (A * hub.y + B * q.y) * h;
    out[i * 3 + 2] = (A * hub.z + B * q.z) * h;
  }
}

const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

const smooth01 = (a, b, v) => {
  const k = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

function backdrop(x, y, r) {
  const el = ctx.canvas;
  const pad = r * 0.4;
  const sx = Math.max(0, Math.floor((x - r - pad) * dpr - offX));
  const sy = Math.max(0, Math.floor((y - r - pad) * dpr - offY));
  const sw = Math.min(el.width - sx, Math.ceil((r + pad) * 2 * dpr));
  const sh = Math.min(el.height - sy, Math.ceil((r + pad) * 2 * dpr));
  if (sw <= 0 || sh <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.filter = `blur(${Math.max(3, r * 0.22 * dpr).toFixed(1)}px)`;
  ctx.drawImage(el, sx, sy, sw, sh, sx, sy, sw, sh);
  ctx.restore();
}

function ballBase(x, y, r, name, pal, solid) {
  if (!solid) backdrop(x, y, r);
  ctx.save();
  ctx.shadowColor = pal.shadow;
  ctx.shadowBlur = r * 0.3;
  ctx.shadowOffsetY = r * 0.08;
  const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  if (name === "pearl") {
    g.addColorStop(0, pal.glass[0]);
    g.addColorStop(1, pal.glass[1]);
  } else {
    const st = STYLES[name];
    g.addColorStop(0, hexA(st[1], solid ? 0.94 : 0.52));
    g.addColorStop(1, hexA(st[2], solid ? 0.96 : 0.36));
  }
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function ballGloss(x, y, r, pal) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const sheen = ctx.createLinearGradient(
    x - r,
    y - r,
    x + r * 0.3,
    y + r * 0.3,
  );
  sheen.addColorStop(0, "rgba(255,255,255,0.32)");
  sheen.addColorStop(0.55, "rgba(255,255,255,0.06)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
  const lw = Math.max(1, r * 0.04);
  const edge = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  edge.addColorStop(0, pal.edge[0]);
  edge.addColorStop(1, pal.edge[1]);
  ctx.strokeStyle = edge;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.arc(x, y, r - lw / 2, 0, Math.PI * 2);
  ctx.stroke();
}

function drawBrain(x, y, r) {
  const k = (r * 1.62) / 24;
  const px = k * dpr;
  ctx.save();
  ctx.translate(x - 12 * k, y - 11.6 * k);
  ctx.scale(k, k);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(160,255,210,0.8)";
  ctx.shadowBlur = px;
  ctx.strokeStyle = "rgba(255,255,255,0.97)";
  ctx.lineWidth = 1.15;
  ctx.stroke(paths.brainL);
  ctx.stroke(paths.brainR);
  ctx.strokeStyle = "rgba(255,255,255,0.86)";
  ctx.lineWidth = 0.95;
  ctx.stroke(paths.foldsL);
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 0.8;
  ctx.stroke(paths.circuit);
  for (const [nx, ny] of CIRCUIT_NODES) {
    ctx.shadowColor = "rgba(110,255,180,0.95)";
    ctx.shadowBlur = 1.3 * px;
    ctx.fillStyle = "#A9F6CC";
    ctx.beginPath();
    ctx.arc(nx, ny, 0.85, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(nx, ny, 0.34, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#FFFFFF";
  for (const jy of [7, 17.2]) {
    ctx.beginPath();
    ctx.arc(12, jy, 0.45, 0, Math.PI * 2);
    ctx.fill();
  }
  const pw = 9.6;
  const ph = 5.8;
  const x0 = 12 - pw / 2;
  const y0 = 12.1 - ph / 2;
  const rr = ph / 2;
  ctx.shadowColor = "rgba(4,36,48,0.3)";
  ctx.shadowBlur = 0.9 * px;
  ctx.shadowOffsetY = 0.3 * px;
  ctx.beginPath();
  ctx.moveTo(x0 + rr, y0);
  ctx.arcTo(x0 + pw, y0, x0 + pw, y0 + ph, rr);
  ctx.arcTo(x0 + pw, y0 + ph, x0, y0 + ph, rr);
  ctx.arcTo(x0, y0 + ph, x0, y0, rr);
  ctx.arcTo(x0, y0, x0 + pw, y0, rr);
  ctx.closePath();
  const pill = ctx.createLinearGradient(0, y0, 0, y0 + ph);
  pill.addColorStop(0, "#FFFFFF");
  pill.addColorStop(1, "#E4F7EC");
  ctx.fillStyle = pill;
  ctx.fill();
  ctx.shadowColor = "rgba(0,0,0,0)";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.font = "700 4.5px Poppins, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#195279";
  ctx.fillText("AI", 12, 12.3);
  ctx.restore();
}

function drawIcon(kind, x, y, r) {
  const k = (r * 1.12) / 24;
  ctx.save();
  ctx.translate(x - 12 * k, y - 12 * k);
  ctx.scale(k, k);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const lift = (color) => {
    ctx.shadowColor = color;
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1;
  };
  const flat = () => {
    ctx.shadowColor = "rgba(0,0,0,0)";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  };
  const grad = (top, bottom, y0, y1) => {
    const g = ctx.createLinearGradient(12, y0, 12, y1);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    return g;
  };
  if (kind === "heart") {
    lift("rgba(217,70,111,0.35)");
    ctx.fillStyle = grad("#FF94B0", "#D9466F", 6, 20);
    ctx.fill(paths.heart);
    flat();
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 1.5;
    ctx.stroke(paths.pulse);
  } else if (kind === "wind") {
    lift("rgba(10,90,84,0.35)");
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.3;
    ctx.stroke(paths.wind);
    flat();
  } else if (kind === "shield") {
    lift("rgba(5,30,50,0.4)");
    ctx.fillStyle = grad("#FFFFFF", "#CFE3F1", 3.5, 20.2);
    ctx.fill(paths.shield);
    flat();
    ctx.strokeStyle = "#1F5F8A";
    ctx.lineWidth = 2;
    ctx.stroke(paths.check);
  } else if (kind === "doc") {
    lift("rgba(25,82,121,0.3)");
    ctx.fillStyle = grad("#3A7FAE", "#195279", 3.5, 20.5);
    ctx.fill(paths.page);
    flat();
    ctx.fillStyle = "#9CC6E2";
    ctx.fill(paths.fold);
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 1.5;
    ctx.stroke(paths.lines);
  } else if (kind === "cross") {
    lift("rgba(10,80,40,0.35)");
    ctx.fillStyle = grad("#FFFFFF", "#DDF6E6", 5.5, 18.5);
    ctx.fill(paths.plus);
    flat();
  } else if (kind === "user") {
    lift("rgba(19,138,128,0.3)");
    ctx.fillStyle = grad("#6FE0D3", "#138A80", 4.5, 20.2);
    ctx.beginPath();
    ctx.arc(12, 8.4, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fill(paths.body);
    flat();
  } else if (kind === "building") {
    lift("rgba(15,60,95,0.35)");
    ctx.fillStyle = "#FFFFFF";
    ctx.fill(paths.tower);
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.fill(paths.wing);
    flat();
    ctx.fillStyle = "#5AA9D6";
    for (const wy of [7, 10, 13]) {
      ctx.fillRect(8.4, wy, 2, 1.8);
      ctx.fillRect(11.6, wy, 2, 1.8);
    }
    ctx.fillRect(16.7, 12.6, 1.6, 1.6);
    ctx.fillRect(16.7, 15.6, 1.6, 1.6);
    ctx.fillRect(10.2, 17, 1.6, 3.5);
  } else if (kind === "drop") {
    lift("rgba(30,158,74,0.35)");
    ctx.fillStyle = grad("#8DE6B0", "#1E9E4A", 3.5, 19.8);
    ctx.fill(paths.drop);
    flat();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.beginPath();
    ctx.ellipse(9.9, 14.2, 1.2, 2.1, 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawOrbits(t, cx, cy, R, pal, sway) {
  const free = Math.max(24, geo.horizon - geo.top);
  const R2 = R * R;
  const P = { x: 0, y: 0, z: 0 };
  ctx.lineCap = "round";
  for (const ring of rings) {
    const rho = R + Math.min((ring.k - 1) * R, ring.f * free);
    const d = sway + 0.12 * Math.sin((t * Math.PI * 2) / 31 + ring.wob);
    const cd = Math.cos(d);
    const sd = Math.sin(d);
    const sp = Math.sin(ring.psi);
    const cp = Math.cos(ring.psi);
    const wx = ring.side * Math.cos(ring.phi) * cp;
    const wy = -ring.side * Math.cos(ring.phi) * sp;
    const wz = Math.sin(ring.phi);
    const ax = rho * sp * cd;
    const ay = rho * cp;
    const az = -rho * sp * sd;
    const bx = rho * (wx * cd + wz * sd);
    const by = rho * wy;
    const bz = rho * (wz * cd - wx * sd);
    const at = (th) => {
      const c = Math.cos(th);
      const s = Math.sin(th);
      P.x = ax * c + bx * s;
      P.y = ay * c + by * s;
      P.z = az * c + bz * s;
      return P;
    };
    const shown = (p) => p.z >= 0 || p.x * p.x + p.y * p.y >= R2;
    const inside = (p) => {
      const X = cx + p.x;
      const Y = cy - p.y;
      return X > -12 && X < W + 12 && Y > -12 && Y < H + 12;
    };
    let a = 0;
    while (a > -Math.PI && shown(at(a - 0.02)) && inside(P)) a -= 0.02;
    let b = 0;
    while (b < Math.PI && inside(at(b + 0.02))) b += 0.02;

    const n = Math.max(8, Math.ceil((b - a) / 0.02));
    const step = (b - a) / n;
    const back = new Path2D();
    const front = new Path2D();
    let mode = 0;
    let lx = 0;
    let ly = 0;
    let fx0 = 0;
    let fy0 = 0;
    let fx1 = 0;
    let fy1 = 0;
    let hasFront = false;
    for (let i = 0; i <= n; i++) {
      const p = at(a + step * i);
      const X = cx + p.x;
      const Y = cy - p.y;
      if (!shown(p)) {
        mode = 0;
        continue;
      }
      const next = p.z < 0 ? 1 : 2;
      const path = next === 1 ? back : front;
      if (mode === next) path.lineTo(X, Y);
      else if (mode) {
        path.moveTo(lx, ly);
        path.lineTo(X, Y);
      } else path.moveTo(X, Y);
      if (next === 2) {
        if (!hasFront) {
          fx0 = X;
          fy0 = Y;
          hasFront = true;
        }
        fx1 = X;
        fy1 = Y;
      }
      mode = next;
      lx = X;
      ly = Y;
    }
    ctx.setLineDash([3 * lw, 6 * lw]);
    ctx.lineWidth = 1.1 * lw;
    ctx.strokeStyle = `rgba(${ring.rgb},${(pal.track * 0.55).toFixed(3)})`;
    ctx.stroke(back);
    if (hasFront) {
      const near = `rgba(${ring.rgb},${Math.min(1, pal.track * 1.7).toFixed(3)})`;
      if (Math.hypot(fx1 - fx0, fy1 - fy0) > 1) {
        const g = ctx.createLinearGradient(fx0, fy0, fx1, fy1);
        g.addColorStop(0, `rgba(${ring.rgb},${(pal.track * 0.9).toFixed(3)})`);
        g.addColorStop(1, near);
        ctx.strokeStyle = g;
      } else {
        ctx.strokeStyle = near;
      }
      ctx.lineWidth = 1.3 * lw;
      ctx.stroke(front);
    }
    ctx.setLineDash([]);

    const trail = Math.min(0.9, 420 / rho);
    const s0 = a - 0.12;
    const span = b + trail - s0;
    for (const cm of ring.comets) {
      const phase = (((cm.s + t / cm.T) % 1) + 1) % 1;
      const head = s0 + span * phase;
      let px = 0;
      let py = 0;
      let pz = 0;
      let ok = false;
      for (let i = 0; i <= 24; i++) {
        const f = i / 24;
        const p = at(head - trail * (1 - f));
        const X = cx + p.x;
        const Y = cy - p.y;
        const zf = p.z / rho;
        const vis = shown(p);
        if (i && vis && ok) {
          const fade = (0.06 + 0.86 * f * f) * (zf < 0 ? 0.6 : 1);
          ctx.strokeStyle = `rgba(${ring.rgb},${fade.toFixed(3)})`;
          ctx.lineWidth = (0.8 + 2.2 * f) * lw * (0.75 + 0.35 * zf);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(X, Y);
          ctx.stroke();
        }
        px = X;
        py = Y;
        pz = zf;
        ok = vis;
      }
      if (!ok) continue;
      const near = Math.max(0, pz);
      const size = 30 * lw * (0.8 + 0.5 * near);
      ctx.globalAlpha = pz < 0 ? 0.6 : 1;
      ctx.drawImage(ring.glow, px - size / 2, py - size / 2, size, size);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(px, py, 2.2 * lw * (0.85 + 0.4 * near), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }
}

function light(cx, cy, R) {
  const span = Math.min(R, W * 0.5);
  const top = cy - R;
  const capH = Math.min(2 * R, H - top);
  const x0 = Math.max(0, cx - R);
  const y0 = Math.max(0, top);
  return {
    span,
    lx: cx - 0.35 * span,
    ly: Math.min(cy - 0.5 * R, top + 0.3 * capH),
    LR: Math.min(1.05 * R, W),
    x0,
    y0,
    fw: Math.min(W, cx + R) - x0,
    fh: Math.min(H, cy + R) - y0,
  };
}

function paintUnder(g, cx, cy, R, pal) {
  const L = light(cx, cy, R);
  const inner = Math.max(0, R - 0.08 * L.span);
  const outer = R + 0.2 * L.span;
  const halo = g.createRadialGradient(cx, cy, inner, cx, cy, outer);
  halo.addColorStop(0, pal.halo[0]);
  halo.addColorStop(0.4, pal.halo[1]);
  halo.addColorStop(1, "rgba(46,196,182,0)");
  g.fillStyle = halo;
  g.beginPath();
  g.arc(cx, cy, outer, 0, Math.PI * 2);
  g.fill();
  const body = g.createRadialGradient(
    L.lx,
    L.ly,
    L.LR * 0.05,
    L.lx,
    L.ly,
    L.LR * 1.1,
  );
  body.addColorStop(0, pal.body[0]);
  body.addColorStop(0.6, pal.body[1]);
  body.addColorStop(1, pal.body[2]);
  g.fillStyle = body;
  g.beginPath();
  g.arc(cx, cy, R, 0, Math.PI * 2);
  g.fill();
}

function paintOver(g, cx, cy, R, pal) {
  const L = light(cx, cy, R);
  if (L.fw > 0 && L.fh > 0) {
    g.save();
    g.beginPath();
    g.arc(cx, cy, R, 0, Math.PI * 2);
    g.clip();
    const shade = g.createRadialGradient(
      L.lx - 0.1 * L.span,
      L.ly,
      L.LR * 0.1,
      L.lx + 0.25 * L.span,
      L.ly + 0.4 * L.span,
      L.LR * 1.35,
    );
    shade.addColorStop(0, "rgba(0,0,0,0)");
    shade.addColorStop(0.55, pal.shade[0]);
    shade.addColorStop(1, pal.shade[1]);
    g.fillStyle = shade;
    g.fillRect(L.x0, L.y0, L.fw, L.fh);
    const sx = L.lx - 0.07 * L.span;
    const sy = L.ly + 0.02 * L.span;
    const spec = g.createRadialGradient(
      sx,
      sy,
      0,
      sx,
      sy,
      0.55 * Math.min(R, 0.6 * W),
    );
    spec.addColorStop(0, pal.spec);
    spec.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = spec;
    g.fillRect(L.x0, L.y0, L.fw, L.fh);
    const atmo = g.createRadialGradient(
      cx,
      cy,
      Math.max(0, R - 0.16 * L.span),
      cx,
      cy,
      R,
    );
    atmo.addColorStop(0, "rgba(255,255,255,0)");
    atmo.addColorStop(1, pal.atmo);
    g.fillStyle = atmo;
    g.fillRect(L.x0, L.y0, L.fw, L.fh);
    g.restore();
  }
  g.strokeStyle = pal.air;
  g.lineWidth = 10 * lw;
  g.beginPath();
  g.arc(cx, cy, R + 2 * lw, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = pal.airLine;
  g.lineWidth = 1.6 * lw;
  g.beginPath();
  g.arc(cx, cy, R, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = pal.rimHi;
  g.lineWidth = 2 * lw;
  g.beginPath();
  g.arc(cx, cy, R + 0.5, -Math.PI * 0.86, -Math.PI * 0.42);
  g.stroke();
}

function makeLayer(old, h) {
  const bw = Math.max(1, Math.round(W * dpr));
  const bh = Math.max(1, Math.round(h * dpr));
  const c = old && old.c.width === bw && old.c.height === bh ? old.c : null;
  const cv = c || document.createElement("canvas");
  if (!c) {
    cv.width = bw;
    cv.height = bh;
  }
  const g = cv.getContext("2d");
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, bw, bh);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c: cv, g };
}

function ensureLayers(cx, cy, R, pal) {
  const key = [W, H, dpr, cx, cy, R, pal === DARK ? 1 : 0]
    .map((v) => Math.round(v * 10))
    .join(",");
  if (key === layerKey) return;
  layerKey = key;
  const span = Math.min(R, W * 0.5);
  layerTop = Math.max(0, Math.floor(cy - R - 0.2 * span - 12));
  const h = Math.max(1, H - layerTop);
  under = makeLayer(under, h);
  under.g.translate(0, -layerTop);
  paintUnder(under.g, cx, cy, R, pal);
  over = makeLayer(over, h);
  over.g.translate(0, -layerTop);
  paintOver(over.g, cx, cy, R, pal);
}

function drawLand(t, cx, cy, R, pal, rot) {
  let fade = 0;
  if (world) {
    if (landT0 === null) landT0 = t;
    fade = still ? 1 : Math.min(1, (t - landT0) / 0.9);
    const backPath = new Path2D();
    for (const ring of world.land) {
      addRing(backPath, ring, rot, cx, cy, R, true);
    }
    ctx.globalAlpha = fade;
    ctx.fillStyle = pal.back;
    ctx.fill(backPath);
    ctx.globalAlpha = 1;
  }

  const gridPath = new Path2D();
  for (const line of gridLines) addLine(gridPath, line, rot, cx, cy, R);
  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 0.8 * lw;
  ctx.stroke(gridPath);

  if (world) {
    const L = light(cx, cy, R);
    const landPath = new Path2D();
    for (const ring of world.land) addRing(landPath, ring, rot, cx, cy, R);
    const fill = ctx.createRadialGradient(
      L.lx,
      L.ly,
      L.LR * 0.05,
      L.lx,
      L.ly,
      L.LR,
    );
    fill.addColorStop(0, pal.landFill[0]);
    fill.addColorStop(0.6, pal.landFill[1]);
    fill.addColorStop(1, pal.landFill[2]);
    ctx.globalAlpha = fade;
    ctx.save();
    ctx.shadowColor = pal.emboss;
    ctx.shadowBlur = 3 * dpr * lw;
    ctx.shadowOffsetX = 1.2 * dpr * lw;
    ctx.shadowOffsetY = 1.8 * dpr * lw;
    ctx.fillStyle = fill;
    ctx.fill(landPath);
    ctx.restore();
    ctx.strokeStyle = pal.coast;
    ctx.lineWidth = 0.8 * lw;
    ctx.lineJoin = "round";
    ctx.stroke(landPath);
    const borderPath = new Path2D();
    for (const line of world.borders) addLine(borderPath, line, rot, cx, cy, R);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 0.7 * lw;
    ctx.stroke(borderPath);
    ctx.globalAlpha = 1;
  }
}

function drawMarks(t, cx, cy, R, pal, proj) {
  ctx.lineCap = "round";
  if (!still && t >= nextSpawn && live.length < 14) {
    nextSpawn = t + 0.2 + Math.random() * 0.35;
    spawnArc(t, proj, cx, cy, R);
  }
  if (still && !live.length) {
    for (let k = 0; k < 12; k++) spawnArc(t, proj, cx, cy, R, 0.5);
  }
  live = live.filter((a) => t - a.t0 < a.dur);
  const glowSize = 18 * lw;
  for (const arc of live) {
    const k = (t - arc.t0) / arc.dur;
    const A =
      Math.min(1, (t - arc.t0) / 0.3) *
      (k > 0.7 ? Math.max(0, (1 - k) / 0.3) : 1);
    const q1 = proj(arc.to);
    const P = arc.P;
    arcLine(q1, arc.lift, P);
    ctx.strokeStyle = `rgba(${pal.arc},${(pal.arcA * A).toFixed(3)})`;
    ctx.lineWidth = lw;
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i <= 32; i++) {
      const x = P[i * 3];
      const y = P[i * 3 + 1];
      if (P[i * 3 + 2] > 0 || x * x + y * y > 1) {
        const px = cx + x * R;
        const py = cy - y * R;
        if (pen) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
        pen = true;
      } else {
        pen = false;
      }
    }
    ctx.stroke();
    const v = k / 0.62;
    if (!arc.hit && v >= 1) {
      arc.hit = true;
      ripples.push({ to: arc.to, t0: t });
    }
    const head = Math.min(1, v) * 32;
    const tail = Math.min(head, Math.max(0, v - 0.42) * 32);
    for (let i = Math.floor(tail); i < Math.floor(head) && i < 32; i++) {
      const xa = P[i * 3];
      const ya = P[i * 3 + 1];
      const xb = P[i * 3 + 3];
      const yb = P[i * 3 + 4];
      if (!(P[i * 3 + 2] > 0 || xa * xa + ya * ya > 1)) continue;
      if (!(P[i * 3 + 5] > 0 || xb * xb + yb * yb > 1)) continue;
      const f = Math.max(0, (i - tail) / Math.max(1, head - tail));
      ctx.strokeStyle = `rgba(31,166,78,${((0.18 + 0.75 * f) * A).toFixed(3)})`;
      ctx.lineWidth = (1.2 + 1.5 * f) * lw;
      ctx.beginPath();
      ctx.moveTo(cx + xa * R, cy - ya * R);
      ctx.lineTo(cx + xb * R, cy - yb * R);
      ctx.stroke();
    }
    if (v < 1) {
      const j = Math.min(32, Math.floor(head)) * 3;
      const x = P[j];
      const y = P[j + 1];
      if (P[j + 2] > 0 || x * x + y * y > 1) {
        ctx.drawImage(
          glow,
          cx + x * R - glowSize / 2,
          cy - y * R - glowSize / 2,
          glowSize,
          glowSize,
        );
      }
    }
    if (q1.z >= 0.08) {
      ctx.fillStyle = `rgba(31,166,78,${(0.9 * A).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx + q1.x * R, cy - q1.y * R, 2.2 * lw, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ripples = ripples.filter((r) => t >= r.t0 && t - r.t0 < 1.3);
  for (const r of ripples) {
    const q = proj(r.to);
    if (q.z < 0.1) continue;
    const k = (t - r.t0) / 1.3;
    ctx.strokeStyle = `rgba(31,166,78,${(0.55 * (1 - k)).toFixed(3)})`;
    ctx.lineWidth = 1.3 * lw;
    ctx.beginPath();
    ctx.arc(cx + q.x * R, cy - q.y * R, (3 + 16 * k) * lw, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const hb of homes) {
    const q = proj(hb);
    if (q.z < 0.08) continue;
    const hx = cx + q.x * R;
    const hy = cy - q.y * R;
    const k = (t * 0.7) % 1;
    ctx.fillStyle = "rgba(31,166,78,0.95)";
    ctx.beginPath();
    ctx.arc(hx, hy, 3 * lw, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(31,166,78,${(0.55 * (1 - k)).toFixed(3)})`;
    ctx.lineWidth = 1.3 * lw;
    ctx.beginPath();
    ctx.arc(hx, hy, (4 + 14 * k) * lw, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function ellipseRing(x, y, rx, ry, color, width, dash) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function surfacePulses(t, x, y, squash, size, count, period) {
  for (let k = 0; k < count; k++) {
    const ph = (((t / period + k / count) % 1) + 1) % 1;
    const rr = (6 + size * ph) * ui;
    const a = 0.55 * Math.pow(1 - ph, 1.6);
    ellipseRing(
      x,
      y,
      rr,
      rr * squash,
      `rgba(42,184,87,${a.toFixed(3)})`,
      1.6 * lw,
    );
  }
}

function hubDot(x, y, squash, size) {
  const s = size * ui;
  const sq = Math.max(0.35, squash);
  ctx.drawImage(glow, x - s / 2, y - (s * sq) / 2, s, s * sq);
  ctx.fillStyle = "rgba(42,184,87,0.95)";
  ctx.beginPath();
  ctx.ellipse(x, y, 6 * ui, 6 * ui * sq, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(x, y, 2.8 * ui, 2.8 * ui * sq, 0, 0, Math.PI * 2);
  ctx.fill();
}

function beam(x, from, to, width) {
  const h = from - to;
  if (h <= 0) return;
  let g = ctx.createLinearGradient(0, from, 0, to);
  g.addColorStop(0, "rgba(42,184,87,0.22)");
  g.addColorStop(1, "rgba(42,184,87,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - width * ui, to, 2 * width * ui, h);
  g = ctx.createLinearGradient(0, from, 0, to);
  g.addColorStop(0, "rgba(255,255,255,0.95)");
  g.addColorStop(0.35, "rgba(120,230,170,0.85)");
  g.addColorStop(1, "rgba(42,184,87,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - 1.2 * ui, to, 2.4 * ui, h);
}

function uplink(t, x, from, to, n, speed) {
  const h = from - to;
  const s = 16 * ui;
  for (let k = 0; k < n; k++) {
    const ph = (((t * speed + k / n) % 1) + 1) % 1;
    const py = from - h * ph;
    ctx.globalAlpha = Math.sin(Math.PI * ph);
    ctx.drawImage(glow, x - s / 2, py - s / 2, s, s);
    ctx.globalAlpha = 1;
  }
}

function withWork(x0, y0, x1, y1, fn) {
  const el = canvas.value;
  const dx0 = Math.max(0, Math.floor(x0 * dpr));
  const dy0 = Math.max(0, Math.floor(y0 * dpr));
  const dw = Math.min(el.width, Math.ceil(x1 * dpr)) - dx0;
  const dh = Math.min(el.height, Math.ceil(y1 * dpr)) - dy0;
  if (dw <= 0 || dh <= 0) return;
  if (!work) {
    const c = document.createElement("canvas");
    work = { c, g: c.getContext("2d") };
  }
  if (work.c.width < dw || work.c.height < dh) {
    work.c.width = Math.max(dw, work.c.width);
    work.c.height = Math.max(dh, work.c.height);
  }
  const wg = work.g;
  wg.setTransform(1, 0, 0, 1, 0, 0);
  wg.clearRect(0, 0, work.c.width, work.c.height);
  wg.drawImage(el, dx0, dy0, dw, dh, 0, 0, dw, dh);
  wg.setTransform(dpr, 0, 0, dpr, -dx0, -dy0);
  const main = ctx;
  ctx = wg;
  offX = dx0;
  offY = dy0;
  fn();
  ctx = main;
  offX = 0;
  offY = 0;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(dx0, dy0, dw, dh);
  ctx.drawImage(work.c, 0, 0, dw, dh, dx0, dy0, dw, dh);
  ctx.restore();
}

function drawOrb(t, x, y, r, since, pal) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  const boost = since < 0 ? 0 : Math.min(1, since * 4) * Math.exp(-since * 1.1);
  const reach = r * (2.3 + pulse * 0.3 + boost * 0.6);
  const aura = ctx.createRadialGradient(x, y, r * 0.6, x, y, reach);
  aura.addColorStop(
    0,
    `rgba(42,184,87,${(0.22 + pulse * 0.08 + boost * 0.22).toFixed(3)})`,
  );
  aura.addColorStop(1, "rgba(42,184,87,0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(x, y, reach, 0, Math.PI * 2);
  ctx.fill();
  ballBase(x, y, r, "core", pal, true);
  drawBrain(x, y, r);
  ballGloss(x, y, r, pal);
}

function drawConstellation(t, cx, cy, R, pal, proj, hx, hy) {
  const lift = 0.035 * Math.min(1, 320 / R);
  for (const n of nodes) {
    n.q = proj(n.v);
    n.sx = cx + n.q.x * R;
    n.sy = cy - n.q.y * R;
    const inside = n.sx > -20 && n.sx < W + 20 && n.sy < H + 20;
    n.a = inside ? smooth01(0.04, 0.2, n.q.z) : 0;
  }
  ctx.lineCap = "round";
  ctx.lineWidth = 0.9 * lw;
  ctx.setLineDash([2 * lw, 4 * lw]);
  for (const l of links) {
    const a = nodes[l.a];
    const b = nodes[l.b];
    const al = Math.min(a.a, b.a);
    if (al <= 0.01) continue;
    ctx.strokeStyle = `rgba(${pal.link},${(0.32 * al).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(a.sx, a.sy);
    ctx.lineTo(b.sx, b.sy);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  for (const n of nodes) {
    if (n.a <= 0.01) continue;
    arcLine(n.q, lift, n.P);
    ctx.strokeStyle = `rgba(42,184,87,${(0.2 * n.a).toFixed(3)})`;
    ctx.lineWidth = lw;
    ctx.beginPath();
    let pen = false;
    for (let i = 0; i <= 32; i++) {
      const x = n.P[i * 3];
      const y = n.P[i * 3 + 1];
      if (n.P[i * 3 + 2] > 0 || x * x + y * y > 1) {
        if (pen) ctx.lineTo(cx + x * R, cy - y * R);
        else ctx.moveTo(cx + x * R, cy - y * R);
        pen = true;
      } else {
        pen = false;
      }
    }
    ctx.stroke();
  }
  const open = (i) =>
    nodes[i].a > 0.6 &&
    nodes[i].sy - 60 * ui > geo.top + 8 &&
    Math.hypot(nodes[i].sx - hx, nodes[i].sy - hy) > 70 * ui;
  if (!still && t >= nextChip) {
    nextChip = t + 1.25 + Math.random() * 0.5;
    const pool = nodes
      .map((n, i) => i)
      .filter((i) => open(i) && !chips.some((c) => c.i === i));
    if (pool.length) {
      pulses.push({
        i: pool[Math.floor(Math.random() * pool.length)],
        t0: t,
        dur: 1,
      });
    }
  }
  if (still && !chips.length) {
    nodes
      .map((n, i) => i)
      .filter(open)
      .slice(0, 2)
      .forEach((i, k) => chips.push({ i, t0: t - 0.8, pin: ICON_CYCLE[k] }));
  }
  pulses = pulses.filter((p) => {
    if (t - p.t0 < p.dur) return true;
    chips.push({
      i: p.i,
      t0: t,
      pin: ICON_CYCLE[iconTurn++ % ICON_CYCLE.length],
    });
    return false;
  });
  for (const p of pulses) {
    const n = nodes[p.i];
    if (!n.q || n.a <= 0.01) continue;
    const head = ((t - p.t0) / p.dur) * 32;
    const tail = Math.max(0, head - 10);
    for (let i = Math.floor(tail); i < Math.floor(head) && i < 32; i++) {
      const f = (i - tail) / Math.max(1, head - tail);
      ctx.strokeStyle = `rgba(31,166,78,${((0.2 + 0.75 * f) * n.a).toFixed(3)})`;
      ctx.lineWidth = (1.2 + 1.6 * f) * lw;
      ctx.beginPath();
      ctx.moveTo(cx + n.P[i * 3] * R, cy - n.P[i * 3 + 1] * R);
      ctx.lineTo(cx + n.P[i * 3 + 3] * R, cy - n.P[i * 3 + 4] * R);
      ctx.stroke();
    }
    const j = Math.min(32, Math.floor(head)) * 3;
    const s = 18 * lw;
    ctx.drawImage(
      glow,
      cx + n.P[j] * R - s / 2,
      cy - n.P[j + 1] * R - s / 2,
      s,
      s,
    );
  }
  for (const n of nodes) {
    if (n.a <= 0.01) continue;
    const sq = Math.max(0.25, n.q.z);
    const ph = (t * 0.6 + n.v.x * 3) % 1;
    const rr = (4 + 9 * ph) * lw;
    ellipseRing(
      n.sx,
      n.sy,
      rr,
      rr * sq,
      `rgba(42,184,87,${(0.5 * (1 - ph) * n.a).toFixed(3)})`,
      1.1,
    );
    ctx.globalAlpha = n.a;
    const s = 14 * lw;
    ctx.drawImage(glow, n.sx - s / 2, n.sy - s / 2, s, s);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(n.sx, n.sy, 2.2 * lw, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function drawPillar(t, hx, hy, squash, since, pal) {
  const sq = Math.max(0.28, squash);
  const h = Math.max(50 * ui, Math.min(150 * ui, geo.room - 44 * ui));
  const top = hy - h;
  surfacePulses(t, hx, hy, sq, 140, 3, 2.6);
  ellipseRing(hx, hy, 30 * ui, 30 * ui * sq, "rgba(42,184,87,0.4)", 1, [3, 5]);
  beam(hx, hy, top, 12);
  uplink(t, hx, hy, top + 20 * ui, 4, 0.5);
  hubDot(hx, hy, sq, 56);
  drawOrb(t, hx, top, 22 * ui, since, pal);
  chips = chips.filter((c) => t - c.t0 < 2.4);
  for (const c of chips) {
    const n = nodes[c.i];
    if (!n || n.a <= 0.01) continue;
    const age = t - c.t0;
    const a =
      Math.min(1, age / 0.3) *
      (age > 2 ? Math.max(0, (2.4 - age) / 0.4) : 1) *
      n.a;
    if (a <= 0.01) continue;
    const pr = 16 * ui * (0.85 + 0.15 * Math.min(1, age / 0.3));
    const by = n.sy - 28 * ui - pr;
    ctx.globalAlpha = a;
    ctx.strokeStyle = "rgba(42,184,87,0.7)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(n.sx, n.sy);
    ctx.lineTo(n.sx, by + pr);
    ctx.stroke();
    ctx.globalAlpha = 1;
    withWork(
      n.sx - pr * 1.6,
      by - pr * 1.6,
      n.sx + pr * 1.6,
      by + pr * 1.6,
      () => {
        ctx.globalAlpha = a;
        ballBase(n.sx, by, pr, c.pin.st, pal, false);
        drawIcon(c.pin.icon, n.sx, by, pr);
        ballGloss(n.sx, by, pr, pal);
        ctx.globalAlpha = 1;
      },
    );
  }
}

function draw(t) {
  if (!ctx || !W || !geo.r) return;
  const pal = isDark.value ? DARK : LIGHT;
  ctx.clearRect(0, 0, W, H);

  const tt = still || enterT0 === null ? HOLD + GROW + 2 : t - enterT0;
  const p = Math.min(1, Math.max(0, (tt - HOLD) / GROW));
  const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const g = FROM + (1 - FROM) * e;
  const R = geo.r * g;
  const cx = geo.cx;
  const cy = geo.ground + (geo.cy - geo.ground) * g;
  const clock = still ? 0 : tt - HOLD - GROW;
  const since = still ? -1 : clock;
  const ang = CENTER + SWAY * Math.sin((clock * Math.PI * 2) / SWING);
  const ct = Math.cos(ang);
  const st = Math.sin(ang);
  const ca = Math.cos(geo.tilt);
  const sa = Math.sin(geo.tilt);
  const rot = { ct, st, ca, sa };
  const proj = (v) => {
    const x1 = v.x * ct + v.z * st;
    const z1 = -v.x * st + v.z * ct;
    return { x: x1, y: v.y * ca - z1 * sa, z: v.y * sa + z1 * ca };
  };

  const hq = proj(hubGeo);
  hub.x = hq.x;
  hub.y = hq.y;
  hub.z = hq.z;
  const hx = cx + hq.x * R;
  const hy = cy - hq.y * R;
  const squash = Math.max(0.2, hq.z);

  const settled = p >= 1;
  if (settled) {
    ensureLayers(cx, cy, R, pal);
    ctx.drawImage(under.c, 0, layerTop, W, H - layerTop);
  } else {
    paintUnder(ctx, cx, cy, R, pal);
  }
  drawLand(t, cx, cy, R, pal, rot);
  if (settled) {
    ctx.drawImage(over.c, 0, layerTop, W, H - layerTop);
  } else {
    paintOver(ctx, cx, cy, R, pal);
  }
  drawMarks(t, cx, cy, R, pal, proj);
  drawConstellation(t, cx, cy, R, pal, proj, hx, hy);
  drawOrbits(t, cx, cy, R, pal, ang - CENTER);
  drawPillar(t, hx, hy, squash, since, pal);
  if (fade) {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = fade;
    ctx.fillRect(0, geo.ground, W, H - geo.ground);
    ctx.restore();
  }
}

watch(isDark, () => {
  if (still) draw(STILL_T);
});

function play() {
  if (still || enterT0 !== null) return;
  enterT0 = performance.now() / 1000;
  nextSpawn = enterT0;
  nextChip = enterT0 + HOLD + GROW * 0.6;
}

defineExpose({ canvas, center: () => final, play });

onMounted(() => {
  const el = canvas.value;
  if (!el) return;
  dead = false;
  ctx = el.getContext("2d");
  host = el.parentElement;
  grip = host.querySelector("[data-hero-visual]");
  tailEl = host.querySelector("[data-hero-tail]");
  still = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  build();
  resize();
  fetchWorld();
  ro = new ResizeObserver(() => resize());
  ro.observe(host);
  if (grip) ro.observe(grip);
  io = new IntersectionObserver((list) => {
    shown = list[list.length - 1].isIntersecting;
  });
  io.observe(el);
  if (still) {
    draw(STILL_T);
    return;
  }
  const loop = (ms) => {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    if (enterT0 === null || !shown || document.hidden) return;
    draw(ms / 1000);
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
