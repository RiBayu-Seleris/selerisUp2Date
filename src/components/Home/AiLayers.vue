<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import facePhoto from "@/assets/images/ai-face-scan.webp";
import {
  FACE_FEATURE_EDGES,
  FACE_MESH_EDGES,
  FACE_POINTS,
} from "@/Data/AiFaceMesh.js";
import { VITAL_SAMPLES } from "@/Data/AiVitalSamples.js";

const { t, locale } = useI18n();

const BW = 680;
const BH = 330;
const IW = 1024;
const IH = 683;
const PW = 360;
const PH = (PW * IH) / IW;
const PXO = -130;
const SX = 76;
const SY = -92;
const HX = 255;
const HY = [-120, -72, -24, 24, 72, 120];
const OXN = 363;
const OX = 564;
const CYC = 14.2;
const STAGES = ["scan", "ai", "result"];

const px = (v) => `${Math.round(v * 10) / 10}px`;
const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const out3 = (p) => 1 - Math.pow(1 - p, 3);
const ip = (x, y) => [(x * PW) / IW - PW / 2 + PXO, (y * PH) / IH - PH / 2];
const at = (x, y) => ({ left: px(x + BW / 2), top: px(y + BH / 2) });
const pane = (zi) => ({
  left: px(-BW / 2),
  top: px(-BH / 2),
  width: px(BW),
  height: px(BH),
  "--zi": zi,
});

const panes = {
  back: pane(-4.35),
  result: pane(-4),
  outputs: pane(-3),
  hidden: pane(-2),
  signal: pane(-1),
  marks: pane(1),
  photo: {
    left: px(PXO - PW / 2),
    top: px(-PH / 2),
    width: px(PW),
    height: px(PH),
    "--zi": 0,
  },
};
const meshWrap = {
  left: px(BW / 2 + PXO - PW / 2),
  top: px(BH / 2 - PH / 2),
  width: px(PW),
  height: px(PH),
};
const scanLine = {
  left: `${((440 / IW) * 100).toFixed(2)}%`,
  right: `${(100 - (708 / IW) * 100).toFixed(2)}%`,
};

const box = (b, cls, d) => {
  const [x1, y1] = ip(b[0], b[1]);
  const [x2, y2] = ip(b[2], b[3]);
  return {
    cls,
    cx: (x1 + x2) / 2,
    cy: (y1 + y2) / 2,
    style: {
      left: px(x1 + BW / 2),
      top: px(y1 + BH / 2),
      width: px(x2 - x1),
      height: px(y2 - y1),
      "--d": `${d}s`,
    },
  };
};
const faceBox = box([418, 40, 730, 470], "f bl", 0.7);
const rois = [
  { key: "forehead", ...box([524, 124, 626, 170], "g", 2.05) },
  { key: "cheek", ...box([452, 258, 512, 312], "g bl", 2.2) },
  { key: "cheek", ...box([638, 258, 698, 312], "g br", 2.35) },
];
const checks = ["light", "distance", "motion"].map((key, i) => {
  const [x, y] = ip(64, 196 + i * 84);
  return {
    key,
    style: { ...at(x, y), "--d": `${(0.15 + i * 0.22).toFixed(2)}s` },
  };
});

const edgePath = (edges) => {
  let d = "";
  for (let i = 0; i < edges.length; i += 2) {
    const a = edges[i] * 2;
    const b = edges[i + 1] * 2;
    d += `M${FACE_POINTS[a]} ${FACE_POINTS[a + 1]}L${FACE_POINTS[b]} ${FACE_POINTS[b + 1]}`;
  }
  return d;
};
const dotPath = (from, to, step, r) => {
  let d = "";
  for (let i = from; i < to; i += step) {
    const x = (FACE_POINTS[i * 2] - r).toFixed(1);
    d += `M${x} ${FACE_POINTS[i * 2 + 1]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }
  return d;
};
const meshD = edgePath(FACE_MESH_EDGES);
const featD = edgePath(FACE_FEATURE_EDGES);
const dotD = dotPath(0, 468, 2, 2.3) + dotPath(468, 478, 1, 3.2);

let seed = 11;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const rawWave = (ph) =>
  Array.from({ length: 44 }, (_, k) => {
    const u = k / 44;
    return (
      0.4 * Math.sin(Math.PI * 6 * u + ph) +
      0.28 * Math.sin(Math.PI * 2 * u + ph * 2) +
      (rnd() - 0.5) * 0.75
    );
  });
const ppgWave = () =>
  Array.from({ length: 120 }, (_, k) => {
    const p = ((k / 120) * 3) % 1;
    const sys = Math.exp(-(((p - 0.18) / 0.075) ** 2));
    const dia = 0.4 * Math.exp(-(((p - 0.47) / 0.09) ** 2));
    return 1.25 * (sys + dia) - 0.5;
  });
const wavePath = (w, h, a) => {
  const n = a.length;
  let d = "";
  for (let k = 0; k <= n * 2; k++) {
    const x = ((k / n) * w).toFixed(1);
    const y = (h / 2 - a[k % n] * h * 0.4).toFixed(1);
    d += `${k ? "L" : "M"}${x} ${y}`;
  }
  return d;
};
const strips = ["r", "g", "b"].map((c, i) => ({
  c,
  label: c.toUpperCase(),
  d: wavePath(100, 16, rawWave(i * 1.7)),
  style: {
    top: px(16 + i * 20),
    "--c": `var(--fl-${c})`,
    "--sp": `${(1.5 + i * 0.3).toFixed(1)}s`,
  },
}));
const ppgD = wavePath(116, 34, ppgWave());

const blockStyle = at(SX, SY);
const aiTitleStyle = at(HX, -151);
const hidden = HY.map((y, i) => ({
  style: {
    ...at(HX, y),
    "--d": `${(i * 0.07).toFixed(2)}s`,
    "--fd": `${(((i * 0.61) % 1.5) + 0.2).toFixed(2)}s`,
  },
}));
const outputs = [
  { key: "hrv", y: -90, n: 0 },
  { key: "pulse", y: -30, n: 0 },
  { key: "resp", y: 30, n: 0 },
  { key: "stress", y: 90 },
].map((o, i) => ({
  ...o,
  nodeStyle: { ...at(OXN, o.y), "--d": `${(i * 0.12).toFixed(2)}s` },
  labelStyle: {
    ...at(OXN + 12, o.y),
    "--d": `${(0.1 + i * 0.12).toFixed(2)}s`,
  },
}));
const resultStyle = at(OX, 0);

const wires = [];
const addWire = (set, a, b, bend, wd, pd, pulse = true) =>
  wires.push({
    set,
    a,
    b,
    bend,
    pulse,
    style: { "--wd": `${wd.toFixed(2)}s`, "--pd": `${pd.toFixed(2)}s` },
  });
rois.forEach((r, i) =>
  addWire(
    "fa",
    [r.cx, r.cy, -0.05],
    [SX - 5, SY + 44, -1],
    40 + i * 10,
    i * 0.12,
    i * 0.45,
  ),
);
HY.forEach((y, i) =>
  addWire(
    "rh",
    [SX + 118, SY + 141, -1],
    [HX - 5, y, -2],
    16,
    i * 0.06,
    0.15 + i * 0.29,
  ),
);
HY.forEach((yh, i) =>
  outputs.forEach((o, j) =>
    addWire(
      "ho",
      [HX + 5, yh, -2],
      [OXN - 6, o.y, -3],
      10,
      (i + j) * 0.04,
      ((i * 4 + j) * 0.37) % 2.1,
      (i * 4 + j) % 3 === 0,
    ),
  ),
);
const orWire = outputs.map((o, j) => {
  const th = Math.PI + Math.sign(o.y) * (0.25 + (0.2 * Math.abs(o.y)) / 90);
  addWire(
    "or",
    [OXN + 60, o.y, -3],
    [OX + 38 * Math.cos(th), 38 * Math.sin(th), -4],
    12,
    j * 0.08,
    0.4 + j * 0.33,
  );
  return wires.length - 1;
});

const keyframes = (front, aiA, aiB, res, end) => [
  { t: 0, ...front },
  { t: 3, ...front, ry: -13, g: 12 },
  { t: 4.8, ...aiA },
  { t: 7.6, ...aiB },
  { t: 9.4, ...res },
  { t: 12.8, ...end },
  { t: 13.35, ...end },
  { t: 13.4, ...front },
  { t: CYC, ...front },
];
const KF_WIDE = keyframes(
  { rx: 5, ry: -10, s: 1.15, g: 8, cx: -124, cy: 9 },
  { rx: 3, ry: -40, s: 1, g: 50, cx: 41, cy: 0 },
  { rx: 2.6, ry: -42, s: 1.08, g: 52, cx: 319, cy: 0 },
  { rx: 2, ry: -44, s: 1.08, g: 54, cx: 476, cy: 0 },
  { rx: 2, ry: -45, s: 1.08, g: 55, cx: 481, cy: 0 },
);
const KF_NARROW = keyframes(
  { rx: 5, ry: -10, s: 0.86, g: 8, cx: -128, cy: 10 },
  { rx: 3, ry: -40, s: 1, g: 50, cx: 194, cy: 0 },
  { rx: 2.6, ry: -42, s: 0.96, g: 52, cx: 398, cy: 0 },
  { rx: 2, ry: -44, s: 0.96, g: 54, cx: 550, cy: 0 },
  { rx: 2, ry: -45, s: 0.96, g: 55, cx: 553, cy: 0 },
);
const KEYS = ["rx", "ry", "s", "g", "cx", "cy"];
const ease = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);
const cam = {};
const sample = (kf, tau) => {
  let i = 0;
  while (i < kf.length - 2 && tau > kf[i + 1].t) i++;
  const a = kf[i];
  const b = kf[i + 1];
  const u = ease(cl((tau - a.t) / (b.t - a.t)));
  KEYS.forEach((k) => (cam[k] = a[k] + (b[k] - a[k]) * u));
  return cam;
};

const CLASSES = [
  ["st-detect", 0.35, 13.4],
  ["st-req", 0.7, 3.2],
  ["st-sig", 3.8, 13.4],
  ["st-ai", 4.9, 13.4],
  ["st-pred", 5.9, 13.4],
  ["st-res", 8.9, 13.4],
  ["st-out", 12.8, 13.6],
];
const SOFT = new Set(["st-req", "st-out"]);

const jitter = (v, d, lo, hi) =>
  Math.min(hi, Math.max(lo, v + Math.round((Math.random() * 2 - 1) * d)));
const stressOf = (hr, hrv) =>
  hrv >= 45 && hr <= 76 ? "low" : hrv < 28 || hr >= 86 ? "high" : "moderate";
const STRESS_POINTS = { low: 1, moderate: 0.6, high: 0.2 };
const scoreOf = (hr, rr, hrv) => {
  const sHr = hr <= 72 ? 1 : cl(1 - (hr - 72) / 30);
  const sHrv = cl((hrv - 20) / 45);
  const sRr = rr <= 16 ? 1 : cl(1 - (rr - 16) / 8);
  const sSt = STRESS_POINTS[stressOf(hr, hrv)];
  return Math.round(
    50 + 45 * (0.3 * sHr + 0.35 * sHrv + 0.15 * sRr + 0.2 * sSt),
  );
};
const levelOf = (score) =>
  score >= 80 ? "good" : score >= 65 ? "fair" : "poor";

let sampleIndex = -1;
const pickSample = (first) => {
  let pool = VITAL_SAMPLES.map((_, i) => i).filter((i) => i !== sampleIndex);
  if (first) {
    pool = pool.filter((i) => {
      const s = VITAL_SAMPLES[i];
      return scoreOf(s.hr, s.rr, s.hrv) >= 80;
    });
  }
  sampleIndex = pool[Math.floor(Math.random() * pool.length)];
  const s = VITAL_SAMPLES[sampleIndex];
  const hr = jitter(s.hr, 2, 56, 95);
  const rr = jitter(s.rr, 1, 12, 20);
  const hrv = jitter(s.hrv, 3, 20, 70);
  const score = scoreOf(hr, rr, hrv);
  return {
    hr,
    rr,
    hrv,
    stress: stressOf(hr, hrv),
    score,
    level: levelOf(score),
    conf: (0.96 + Math.floor(Math.random() * 4) / 100).toFixed(2),
  };
};

const root = ref(null);
const stackEl = ref(null);
const scoreEl = ref(null);
const arcEl = ref(null);
const confEl = ref(null);
const levelEl = ref(null);
const ppgEl = ref(null);
const wireEls = [];
const labelEls = [];
const valueEls = [];
const stageEls = [];
const barEls = [];

const reduce =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let T = reduce ? 9.8 : 0;
let W = 0;
let K = 1;
let narrow = false;
let lastG = -1;
let lastStage = "";
let lastScore = "";
let lastCycle = 0;
let vital = null;
const lastValue = [];

const valueText = (o, p) =>
  o.n == null
    ? t(`home.aiLayers.stressLevels.${vital.stress}`)
    : `${Math.round(o.n * p)} ${t(`home.aiLayers.units.${o.key}`)}`;

const writeTexts = () => {
  if (confEl.value) confEl.value.textContent = vital.conf;
  if (levelEl.value) {
    levelEl.value.textContent = t(`home.aiLayers.levels.${vital.level}`);
  }
};

const measure = () => {
  outputs.forEach((o, j) => {
    const lab = labelEls[j];
    const val = valueEls[j];
    if (!lab || !val) return;
    const prev = val.textContent;
    val.textContent = valueText(o, 1);
    wires[orWire[j]].a = [OXN + 12 + lab.offsetWidth + 8, o.y, -3];
    val.textContent = prev;
  });
  lastG = -1;
};

const applySample = (s) => {
  vital = s;
  outputs[0].n = s.hrv;
  outputs[1].n = s.hr;
  outputs[2].n = s.rr;
  const el = root.value;
  ["good", "fair", "poor"].forEach((lv) =>
    el.classList.toggle(`tone-${lv}`, lv === s.level),
  );
  ppgEl.value?.style.setProperty("--sp", `${(180 / s.hr).toFixed(2)}s`);
  writeTexts();
  lastValue.length = 0;
  lastScore = "";
  measure();
};

const layoutWires = (g) => {
  if (Math.abs(g - lastG) < 0.05) return;
  lastG = g;
  wires.forEach((w, i) => {
    const el = wireEls[i];
    if (!el) return;
    const [xa, ya, za] = w.a;
    const [xb, yb, zb] = w.b;
    const dy = yb - ya;
    const dz = (zb - za) * g;
    const L = Math.max(1, Math.hypot(dy, dz));
    const phi = (Math.atan2(dz, dy) * 180) / Math.PI;
    el.style.left = px(-BW / 2);
    el.style.top = px(ya);
    el.style.width = px(BW);
    el.style.height = px(L);
    el.style.transform = `translateZ(${(za * g).toFixed(1)}px) rotateX(${phi.toFixed(2)}deg)`;
    const ua = xa + BW / 2;
    const ub = xb + BW / 2;
    const d = `M${ua.toFixed(1)} 0C${(ua + w.bend).toFixed(1)} ${(L * 0.32).toFixed(1)} ${(ub - w.bend * 0.7).toFixed(1)} ${(L * 0.7).toFixed(1)} ${ub.toFixed(1)} ${L.toFixed(1)}`;
    const svg = el.firstElementChild;
    svg.setAttribute("viewBox", `0 0 ${BW} ${L.toFixed(1)}`);
    for (const path of svg.children) path.setAttribute("d", d);
  });
};

const sync = (tau, hardAll) => {
  const el = root.value;
  const next = CLASSES.map(([c, a, b]) => [c, tau >= a && tau < b]);
  const hard =
    hardAll ||
    next.some(([c, v]) => !v && !SOFT.has(c) && el.classList.contains(c));
  if (hard) el.classList.add("fl-reset");
  next.forEach(([c, v]) =>
    el.classList.toggle(c, v && !(hardAll && c === "st-out")),
  );
  if (hard) {
    void el.offsetWidth;
    el.classList.remove("fl-reset");
  }
};

const resize = () => {
  const el = root.value;
  if (!el) return;
  W = el.clientWidth;
  const H = el.clientHeight;
  narrow = W < 500;
  K = narrow ? Math.min(W / 340, H / 383) : Math.min(W / 600, H / 500);
  el.classList.toggle("fl-narrow", narrow);
};

const frame = (dt) => {
  if (!W) resize();
  if (!W || !stackEl.value) return;
  if (!reduce) T += dt;
  const cycle = Math.floor(T / CYC);
  if (cycle !== lastCycle) {
    lastCycle = cycle;
    applySample(pickSample(false));
  }
  const tau = T % CYC;
  const c = sample(narrow ? KF_NARROW : KF_WIDE, tau);
  const sk = c.s * K;
  const st = stackEl.value.style;
  st.transform = `translate3d(${(-c.cx * sk).toFixed(1)}px,${(-c.cy * sk).toFixed(1)}px,0) scale(${sk.toFixed(4)}) perspective(1700px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg)`;
  st.setProperty("--g", `${c.g.toFixed(2)}px`);
  layoutWires(c.g);
  sync(tau, false);
  outputs.forEach((o, i) => {
    const text = valueText(o, out3(cl((tau - (6.25 + i * 0.15)) / 0.9)));
    if (text !== lastValue[i] && valueEls[i]) {
      lastValue[i] = text;
      valueEls[i].textContent = text;
    }
  });
  const sp = out3(cl((tau - 9.25) / 1.3));
  const score = String(Math.round(vital.score * sp));
  arcEl.value?.setAttribute(
    "stroke-dashoffset",
    (100 - vital.score * sp).toFixed(2),
  );
  if (score !== lastScore && scoreEl.value) {
    lastScore = score;
    scoreEl.value.textContent = score;
  }
  const stage =
    tau < 4.9 ? "scan" : tau < 8.9 ? "ai" : tau < 13.4 ? "result" : "";
  if (stage !== lastStage) {
    lastStage = stage;
    stageEls.forEach((s, i) => s?.classList.toggle("on", STAGES[i] === stage));
  }
  const f =
    tau < 13.4
      ? [cl(tau / 4.9), cl((tau - 4.9) / 4), cl((tau - 8.9) / 3.9)]
      : [0, 0, 0];
  barEls.forEach((b, i) => b?.style.setProperty("--f", f[i].toFixed(3)));
};

let raf = 0;
let last = 0;
let inView = false;
let io;
let ro;
const loop = (now) => {
  raf = requestAnimationFrame(loop);
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
  last = now;
  frame(dt);
};
const start = () => {
  if (raf || reduce || !inView || document.hidden) return;
  last = 0;
  raf = requestAnimationFrame(loop);
};
const stop = () => {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
};
const onVisibility = () => (document.hidden ? stop() : start());

onMounted(async () => {
  await nextTick();
  resize();
  applySample(pickSample(true));
  frame(0);
  io = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    },
    { rootMargin: "80px 0px" },
  );
  io.observe(root.value);
  ro = new ResizeObserver(() => {
    resize();
    lastG = -1;
    frame(0);
  });
  ro.observe(root.value);
  document.addEventListener("visibilitychange", onVisibility);
});

onBeforeUnmount(() => {
  stop();
  io?.disconnect();
  ro?.disconnect();
  document.removeEventListener("visibilitychange", onVisibility);
});

watch(locale, async () => {
  await nextTick();
  if (!vital) return;
  writeTexts();
  lastValue.length = 0;
  lastScore = "";
  measure();
  frame(0);
});
</script>

<template>
  <div ref="root" class="fl" role="img" :aria-label="t('home.aiLayers.label')">
    <div class="fl-view">
      <div class="fl-glow"></div>
      <div ref="stackEl" class="fl-stack" aria-hidden="true">
        <div class="pane pane-o" :style="panes.back"></div>
        <div class="pane pane-o" :style="panes.result">
          <div class="out" :style="resultStyle">
            <div class="ring">
              <svg viewBox="0 0 72 72">
                <circle class="trk" cx="36" cy="36" r="33" />
                <circle
                  ref="arcEl"
                  class="arc"
                  cx="36"
                  cy="36"
                  r="33"
                  pathLength="100"
                  stroke-dasharray="100"
                  stroke-dashoffset="100"
                />
              </svg>
              <b ref="scoreEl"></b>
            </div>
            <div class="ocap">
              {{ t("home.aiLayers.score") }}<b ref="levelEl"></b>
            </div>
          </div>
        </div>
        <div class="pane pane-o" :style="panes.outputs">
          <template v-for="(o, i) in outputs" :key="o.key">
            <i class="nd" :style="o.nodeStyle"></i>
            <span
              :ref="(el) => (labelEls[i] = el)"
              class="ol"
              :style="o.labelStyle"
              >{{ t(`home.aiLayers.outputs.${o.key}`)
              }}<b :ref="(el) => (valueEls[i] = el)"></b
            ></span>
          </template>
        </div>
        <div class="pane pane-o" :style="panes.hidden">
          <span class="ai-t" :style="aiTitleStyle"><i></i>AI &amp; ML</span>
          <i v-for="(h, i) in hidden" :key="i" class="hn" :style="h.style"></i>
        </div>
        <div class="pane pane-o" :style="panes.signal">
          <div class="blk" :style="blockStyle">
            <span class="ttl">{{ t("home.aiLayers.rgb") }}</span>
            <div v-for="s in strips" :key="s.c" class="strip" :style="s.style">
              <em>{{ s.label }}</em>
              <span class="wv wv-raw">
                <svg width="200" height="16" viewBox="0 0 200 16">
                  <g class="mv"><path :d="s.d" /></g>
                </svg>
              </span>
            </div>
            <span class="ttl ttl-ppg"
              >{{ t("home.aiLayers.rppg")
              }}<small
                >{{ t("home.aiLayers.filter") }}<br />{{
                  t("home.aiLayers.noise")
                }}</small
              ></span
            >
            <span ref="ppgEl" class="wv wv-ppg">
              <svg width="232" height="34" viewBox="0 0 232 34">
                <g class="mv"><path :d="ppgD" /></g>
              </svg>
            </span>
          </div>
        </div>
        <div class="pane p-photo" :style="panes.photo">
          <img :src="facePhoto" alt="" decoding="async" />
        </div>
        <div class="pane p-m" :style="panes.marks">
          <div class="meshwrap" :style="meshWrap">
            <svg class="mesh" :viewBox="`0 0 ${IW} ${IH}`">
              <path class="tess" :d="meshD" />
              <path class="feat" :d="featD" />
              <path class="dots" :d="dotD" />
            </svg>
            <i class="scanl" :style="scanLine"></i>
          </div>
          <div class="det" :class="faceBox.cls" :style="faceBox.style">
            <b>{{ t("home.aiLayers.face") }} <span ref="confEl"></span></b
            ><i></i><i></i><i></i><i></i>
          </div>
          <div
            v-for="(r, i) in rois"
            :key="i"
            class="det"
            :class="r.cls"
            :style="r.style"
          >
            <b>{{ t(`home.aiLayers.${r.key}`) }}</b><i></i><i></i><i></i><i></i>
          </div>
          <span v-for="c in checks" :key="c.key" class="req" :style="c.style"
            ><svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg
            >{{ t(`home.aiLayers.checks.${c.key}`) }}</span
          >
        </div>
        <div
          v-for="(w, i) in wires"
          :key="i"
          :ref="(el) => (wireEls[i] = el)"
          class="wire"
          :class="w.set"
          :style="w.style"
        >
          <svg>
            <path class="w-base" pathLength="1" />
            <path v-if="w.pulse" class="w-pulse" pathLength="100" />
          </svg>
        </div>
      </div>
    </div>
    <div class="fl-cap" aria-hidden="true">
      <div class="fl-swap">
        <span
          v-for="(s, i) in STAGES"
          :key="s"
          :ref="(el) => (stageEls[i] = el)"
          ><b>0{{ i + 1 }}</b
          >{{ t(`home.aiLayers.steps.${s}`) }}</span
        >
      </div>
      <div class="fl-bars">
        <i v-for="i in 3" :key="i" :ref="(el) => (barEls[i - 1] = el)"></i>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fl {
  --fl-mono:
    ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  --fl-ink: #10283a;
  --fl-muted: #56707e;
  --fl-line: rgba(25, 82, 121, 0.24);
  --fl-wire: rgba(25, 82, 121, 0.3);
  --fl-wire-on: rgba(25, 82, 121, 0.42);
  --fl-pulse: #2ab857;
  --fl-acc: #2ab857;
  --fl-acc-ink: #1f9a48;
  --fl-node: #ffffff;
  --fl-node-line: rgba(25, 82, 121, 0.55);
  --fl-glow: rgba(42, 184, 87, 0.45);
  --fl-shadow:
    0 26px 60px -24px rgba(16, 40, 58, 0.42), 0 0 0 1px rgba(16, 40, 58, 0.08);
  --fl-tone: #2ab857;
  --fl-tone-ink: #062814;
  --fl-tone-glow: rgba(42, 184, 87, 0.45);
  --fl-tone-bg: rgba(42, 184, 87, 0.16);
  --fl-tone-bg2: rgba(42, 184, 87, 0.03);
  --fl-track: rgba(25, 82, 121, 0.16);
  --fl-r: #d64545;
  --fl-g: #1f9a48;
  --fl-b: #1485cb;
  --fl-ppg: #2ab857;
  --fl-halo-a: rgba(42, 184, 87, 0.07);
  --fl-halo-b: rgba(20, 133, 203, 0.04);
  --fl-halo-c: rgba(255, 255, 255, 0);
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  container-type: inline-size;
  font-family: "Poppins", ui-sans-serif, system-ui, sans-serif;
}
.dark .fl {
  --fl-ink: #f4f8fa;
  --fl-muted: #93a4ae;
  --fl-line: rgba(255, 255, 255, 0.2);
  --fl-wire: rgba(255, 255, 255, 0.28);
  --fl-wire-on: rgba(200, 236, 220, 0.5);
  --fl-pulse: #8df5bf;
  --fl-acc-ink: #5be08a;
  --fl-node: #17181a;
  --fl-node-line: rgba(255, 255, 255, 0.7);
  --fl-glow: rgba(42, 184, 87, 0.75);
  --fl-shadow:
    0 30px 80px -22px rgba(42, 184, 87, 0.28),
    0 0 0 1px rgba(255, 255, 255, 0.14);
  --fl-tone-glow: rgba(42, 184, 87, 0.75);
  --fl-tone-bg: rgba(42, 184, 87, 0.38);
  --fl-tone-bg2: rgba(42, 184, 87, 0.06);
  --fl-track: rgba(255, 255, 255, 0.14);
  --fl-r: #ff7a7a;
  --fl-g: #5be08a;
  --fl-b: #6cb8f0;
  --fl-ppg: #8df5bf;
  --fl-halo-a: rgba(42, 184, 87, 0.12);
  --fl-halo-b: rgba(20, 133, 203, 0.05);
  --fl-halo-c: rgba(23, 24, 26, 0);
}
.fl.tone-fair {
  --fl-tone: #f0a030;
  --fl-tone-ink: #2b1a00;
  --fl-tone-glow: rgba(240, 160, 48, 0.45);
  --fl-tone-bg: rgba(240, 160, 48, 0.16);
  --fl-tone-bg2: rgba(240, 160, 48, 0.03);
}
.fl.tone-poor {
  --fl-tone: #d93a41;
  --fl-tone-ink: #ffffff;
  --fl-tone-glow: rgba(217, 58, 65, 0.42);
  --fl-tone-bg: rgba(217, 58, 65, 0.14);
  --fl-tone-bg2: rgba(217, 58, 65, 0.03);
}
.dark .fl.tone-fair {
  --fl-tone-glow: rgba(240, 160, 48, 0.7);
  --fl-tone-bg: rgba(240, 160, 48, 0.34);
  --fl-tone-bg2: rgba(240, 160, 48, 0.06);
}
.dark .fl.tone-poor {
  --fl-tone-glow: rgba(217, 58, 65, 0.7);
  --fl-tone-bg: rgba(217, 58, 65, 0.34);
  --fl-tone-bg2: rgba(217, 58, 65, 0.06);
}
.fl-view {
  position: absolute;
  inset: 0;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent 0,
    #000 6%,
    #000 94%,
    transparent 100%
  );
  mask-image: linear-gradient(
    90deg,
    transparent 0,
    #000 6%,
    #000 94%,
    transparent 100%
  );
}
.fl-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    closest-side at 50% 50%,
    var(--fl-halo-a),
    var(--fl-halo-b) 60%,
    var(--fl-halo-c) 100%
  );
}
.fl-stack {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  transform-style: preserve-3d;
  will-change: transform;
}
.pane {
  position: absolute;
  transform: translateZ(calc(var(--g, 8px) * var(--zi, 0)));
  transition: opacity 0.6s;
}
.pane-o::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--fl-line);
  border-radius: 18px;
  -webkit-mask-image: linear-gradient(90deg, #000 26%, transparent 58%);
  mask-image: linear-gradient(90deg, #000 26%, transparent 58%);
}
.fl-narrow .pane-o::before {
  display: none;
}
.p-photo {
  border-radius: 14px;
  overflow: hidden;
  box-shadow: var(--fl-shadow);
}
.p-photo img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  object-fit: cover;
}
.p-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(5, 7, 12, 0), rgba(5, 7, 12, 0.22));
}
.pane svg {
  position: absolute;
  left: 0;
  top: 0;
  display: block;
  overflow: visible;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.det {
  position: absolute;
  border: 1px solid #ffffff;
  border-radius: 3px;
  opacity: 0;
  transform: scale(1.08);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.fl.st-detect .det {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.45s,
    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
  transition-delay: var(--d, 0s);
}
.det b {
  position: absolute;
  left: -1px;
  bottom: 100%;
  margin-bottom: 4px;
  white-space: nowrap;
  font: 600 9.5px/1 var(--fl-mono);
  letter-spacing: 0.04em;
  color: #0b1b26;
  background: #ffffff;
  padding: 3px 4px;
  border-radius: 3px;
}
.det i {
  position: absolute;
  width: 5px;
  height: 5px;
  background: #ffffff;
  border-radius: 1px;
}
.det i:nth-of-type(1) {
  left: -3px;
  top: -3px;
}
.det i:nth-of-type(2) {
  right: -3px;
  top: -3px;
}
.det i:nth-of-type(3) {
  left: -3px;
  bottom: -3px;
}
.det i:nth-of-type(4) {
  right: -3px;
  bottom: -3px;
}
.det.f {
  border-color: #9fd3f0;
}
.det.f b,
.det.f i {
  background: #9fd3f0;
}
.det.g {
  border-color: #2ab857;
}
.det.g b,
.det.g i {
  background: #2ab857;
}
.det.g b {
  color: #062814;
}
.det.bl b {
  top: 100%;
  bottom: auto;
  margin: 4px 0 0;
}
.det.br b {
  top: 100%;
  bottom: auto;
  left: auto;
  right: -1px;
  margin: 4px 0 0;
}

.req {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px 4px 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 2px 8px rgba(11, 27, 38, 0.18);
  font: 600 10px/1 var(--fl-mono);
  letter-spacing: 0.05em;
  color: #10283a;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-6px);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.req svg {
  position: static;
  width: 12px;
  height: 12px;
  stroke: #1f9a48;
  stroke-width: 2.6;
}
.fl.st-req .req {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.4s,
    transform 0.4s;
  transition-delay: var(--d, 0s);
}

.meshwrap {
  position: absolute;
}
.mesh {
  width: 100%;
  height: 100%;
  clip-path: inset(0 0 100% 0);
  transition: clip-path 0.3s;
}
.fl.st-detect .mesh {
  clip-path: inset(0 0 0 0);
  transition: clip-path 2s cubic-bezier(0.45, 0, 0.25, 1) 0.15s;
}
.mesh .tess {
  stroke: rgba(178, 222, 244, 0.5);
  stroke-width: 1.6;
}
.mesh .feat {
  stroke: #ffffff;
  stroke-width: 2.8;
}
.mesh .dots {
  fill: #e8f6ff;
  stroke: none;
}
.scanl {
  position: absolute;
  top: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent,
    #8df5bf 22%,
    #ffffff 50%,
    #8df5bf 78%,
    transparent
  );
  box-shadow: 0 0 16px 3px rgba(42, 184, 87, 0.55);
  opacity: 0;
  transition: opacity 0.2s;
}
.fl.st-detect .scanl {
  top: 100%;
  opacity: 1;
  transition:
    top 2s cubic-bezier(0.45, 0, 0.25, 1) 0.15s,
    opacity 0.3s;
  animation: fl-scan-fade 0.35s 2.1s forwards;
}
@keyframes fl-scan-fade {
  to {
    opacity: 0;
  }
}

.blk {
  position: absolute;
  opacity: 0;
  transform: translateX(-6px);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.fl.st-sig .blk {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.5s,
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.ttl {
  position: absolute;
  left: 0;
  top: 0;
  white-space: nowrap;
  font: 600 9.5px/1 var(--fl-mono);
  letter-spacing: 0.08em;
  color: var(--fl-ink);
}
.ttl-ppg {
  top: 82px;
}
.ttl small {
  display: block;
  margin-top: 4px;
  font: 500 8.5px/1.3 var(--fl-mono);
  letter-spacing: 0.03em;
  color: var(--fl-muted);
}
.strip {
  position: absolute;
  left: 0;
  display: flex;
  align-items: center;
  gap: 7px;
}
.strip em {
  width: 8px;
  font: 600 9.5px/1 var(--fl-mono);
  font-style: normal;
  color: var(--c);
}
.wv {
  position: relative;
  display: block;
  overflow: hidden;
}
.wv-raw {
  width: 100px;
  height: 16px;
  --w: 100;
}
.wv-ppg {
  position: absolute;
  left: 0;
  top: 124px;
  width: 116px;
  height: 34px;
  --w: 116;
  --c: var(--fl-ppg);
  --sp: 2.5s;
}
.wv path {
  fill: none;
  stroke: var(--c);
  stroke-width: 1.3;
}
.wv .mv {
  animation: fl-move var(--sp, 1.8s) linear infinite;
}
@keyframes fl-move {
  to {
    transform: translateX(calc(var(--w) * -1px));
  }
}

.ai-t {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 6px;
  transform: translateX(-50%);
  white-space: nowrap;
  font: 700 10.5px/1 var(--fl-mono);
  letter-spacing: 0.08em;
  color: var(--fl-acc-ink);
  opacity: 0;
  transition: opacity 0.3s;
}
.ai-t i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--fl-acc);
  animation: fl-ping 1.4s ease-out infinite;
}
@keyframes fl-ping {
  0% {
    box-shadow: 0 0 0 0 var(--fl-glow);
  }
  100% {
    box-shadow: 0 0 0 7px rgba(42, 184, 87, 0);
  }
}
.fl.st-ai .ai-t {
  opacity: 1;
  transition: opacity 0.4s;
}
.hn {
  position: absolute;
  width: 9px;
  height: 9px;
  margin: -4.5px 0 0 -4.5px;
  border-radius: 50%;
  border: 1.3px solid var(--fl-node-line);
  background: var(--fl-node);
  opacity: 0;
  transform: scale(0.4);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.fl.st-ai .hn {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.4s,
    transform 0.4s;
  transition-delay: var(--d, 0s);
  animation: fl-fire 1.5s ease-in-out infinite;
  animation-delay: var(--fd, 0s);
}
@keyframes fl-fire {
  0%,
  100% {
    background: var(--fl-node);
    border-color: var(--fl-node-line);
    box-shadow: none;
  }
  40% {
    background: var(--fl-acc);
    border-color: var(--fl-acc);
    box-shadow: 0 0 10px var(--fl-glow);
  }
}
.nd {
  position: absolute;
  width: 11px;
  height: 11px;
  margin: -5.5px 0 0 -5.5px;
  border-radius: 50%;
  border: 1.3px solid var(--fl-node-line);
  background: var(--fl-node);
  opacity: 0;
  transform: scale(0.4);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.ol {
  position: absolute;
  margin-top: -5px;
  white-space: nowrap;
  font: 600 10px/1 var(--fl-mono);
  letter-spacing: 0.05em;
  color: var(--fl-muted);
  opacity: 0;
  transform: translateX(-4px);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.ol b {
  margin-left: 6px;
  font-weight: 700;
  color: var(--fl-ink);
  font-variant-numeric: tabular-nums;
}
.fl.st-pred .nd {
  opacity: 1;
  transform: none;
  background: var(--fl-acc);
  border-color: var(--fl-acc);
  box-shadow: 0 0 12px var(--fl-glow);
  transition:
    opacity 0.4s,
    transform 0.4s;
  transition-delay: var(--d, 0s);
}
.fl.st-pred .ol {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.4s,
    transform 0.4s;
  transition-delay: var(--d, 0s);
}

.out {
  position: absolute;
  opacity: 0;
  transform: scale(0.82);
  transition:
    opacity 0.3s,
    transform 0.3s;
}
.fl.st-res .out {
  opacity: 1;
  transform: none;
  transition:
    opacity 0.5s 0.15s,
    transform 0.6s 0.15s cubic-bezier(0.2, 0.9, 0.3, 1.25);
}
.ring {
  position: absolute;
  left: -36px;
  top: -36px;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: radial-gradient(
    circle,
    var(--fl-tone-bg),
    var(--fl-tone-bg2) 70%
  );
  box-shadow: 0 0 28px var(--fl-tone-glow);
}
.ring svg {
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}
.ring .trk {
  stroke: var(--fl-track);
  stroke-width: 2.4;
}
.ring .arc {
  stroke: var(--fl-tone);
  stroke-width: 2.8;
  stroke-linecap: round;
}
.ring b {
  position: relative;
  font:
    600 25px/1 "Poppins",
    ui-sans-serif,
    system-ui,
    sans-serif;
  letter-spacing: -0.02em;
  color: var(--fl-ink);
  font-variant-numeric: tabular-nums;
}
.ocap {
  position: absolute;
  left: 0;
  top: 46px;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  font: 600 9.5px/1 var(--fl-mono);
  letter-spacing: 0.07em;
  color: var(--fl-muted);
}
.ocap b {
  padding: 3px 8px;
  border-radius: 3px;
  background: var(--fl-tone);
  color: var(--fl-tone-ink);
  font-weight: 700;
}

.wire {
  position: absolute;
  transform-origin: 0 0;
  pointer-events: none;
}
.wire svg {
  position: absolute;
  left: 0;
  top: 0;
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.w-base {
  fill: none;
  stroke: var(--fl-wire);
  stroke-width: 1;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.3s;
}
.w-pulse {
  fill: none;
  stroke: var(--fl-pulse);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-dasharray: 6 100;
  stroke-dashoffset: 6;
  opacity: 0;
}
.fl.st-sig .fa .w-base,
.fl.st-ai .rh .w-base,
.fl.st-pred .ho .w-base,
.fl.st-res .or .w-base {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1);
  transition-delay: var(--wd, 0s);
}
.fl.st-pred .rh .w-base,
.fl.st-pred .ho .w-base {
  stroke: var(--fl-wire-on);
}
.fl.st-ai .fa .w-pulse,
.fl.st-ai .rh .w-pulse,
.fl.st-pred .ho .w-pulse,
.fl.st-res .or .w-pulse {
  opacity: 1;
  animation: fl-pulse 2.1s linear infinite;
  animation-delay: var(--pd, 0s);
}
@keyframes fl-pulse {
  0% {
    stroke-dashoffset: 6;
    opacity: 0;
  }
  10%,
  85% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: -100;
    opacity: 0;
  }
}

.fl.st-res .p-photo {
  opacity: 0.35;
  transition: opacity 0.9s;
}
.fl.st-out .pane,
.fl.st-out .wire {
  opacity: 0;
  transition: opacity 0.45s;
}
.fl-reset *,
.fl-reset *::before,
.fl-reset *::after {
  transition: none !important;
  animation: none !important;
}

.fl-cap {
  position: absolute;
  z-index: 4;
  left: clamp(12px, 4.6cqw, 28px);
  bottom: clamp(10px, 4.2cqw, 24px);
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 1.3cqw, 9px);
  font-size: clamp(11px, 2.3cqw, 14px);
  font-weight: 500;
  color: var(--fl-muted);
}
.fl-swap {
  display: grid;
}
.fl-swap span {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: baseline;
  gap: clamp(6px, 1.4cqw, 9px);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.45s ease;
}
.fl-swap span.on {
  opacity: 1;
}
.fl-swap b {
  font-weight: 600;
  color: var(--fl-acc-ink);
  font-variant-numeric: tabular-nums;
}
.fl-bars {
  display: flex;
  gap: clamp(4px, 0.9cqw, 6px);
}
.fl-bars i {
  position: relative;
  display: block;
  width: clamp(22px, 6cqw, 36px);
  height: 3px;
  border-radius: 99px;
  overflow: hidden;
  background: var(--fl-track);
}
.fl-bars i::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--fl-acc);
  transform-origin: 0 50%;
  transform: scaleX(var(--f, 0));
}

@media (prefers-reduced-motion: reduce) {
  .wv .mv,
  .w-pulse,
  .hn,
  .ai-t i {
    animation: none !important;
  }
}
</style>
