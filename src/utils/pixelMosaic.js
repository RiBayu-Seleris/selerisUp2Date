import { pseudoRandom, smoothStep } from "@/utils/canvasMath";

const SHADE_BLEND_START = 0.85;
const WAVE_RISE_DURATION = 0.18;
const MAX_SHADE = 4.999;

export const idleShade = (tileIndex, slot, shadeShares) => {
  const roll = pseudoRandom(tileIndex + 1, slot);
  return shadeShares.findIndex((share) => roll < share);
};

export function restingShade(tileIndex, seconds, tileNoise, settings) {
  const clock = seconds / settings.changeInterval + tileNoise * 9;
  const slot = Math.floor(clock);
  const current = idleShade(tileIndex, slot, settings.shadeShares);
  const next = idleShade(tileIndex, slot + 1, settings.shadeShares);
  return (
    current + (next - current) * smoothStep(SHADE_BLEND_START, 1, clock - slot)
  );
}

export function waveStrength(secondsSinceArrival, fadeStart, fadeEnd) {
  if (secondsSinceArrival <= 0) return 0;
  return (
    smoothStep(0, WAVE_RISE_DURATION, secondsSinceArrival) *
    (1 - smoothStep(fadeStart, fadeEnd, secondsSinceArrival))
  );
}

export const clampShade = (shade) => Math.min(MAX_SHADE, shade);

export function shadeColor(palette, shade) {
  const lowerIndex = Math.floor(shade);
  const lower = palette[lowerIndex];
  const upper = palette[lowerIndex + 1];
  const amount = shade % 1;
  const channels = lower.map((channel, index) =>
    Math.round(channel + (upper[index] - channel) * amount),
  );
  return `rgb(${channels})`;
}
