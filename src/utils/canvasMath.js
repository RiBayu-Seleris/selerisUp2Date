export const TAU = Math.PI * 2;

export const MAX_PIXEL_RATIO = 2;

export const getPixelRatio = () =>
  Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const mix = (from, to, amount) => from + (to - from) * amount;

export const smoothStep = (edgeStart, edgeEnd, value) => {
  const progress = clamp((value - edgeStart) / (edgeEnd - edgeStart), 0, 1);
  return progress * progress * (3 - 2 * progress);
};

export const pseudoRandom = (seedA, seedB) => {
  const wave = Math.sin(seedA * 127.1 + seedB * 311.7) * 43758.5453;
  return wave - Math.floor(wave);
};

export const drawSegment = (context, fromX, fromY, toX, toY) => {
  context.moveTo(fromX, fromY);
  context.lineTo(toX, toY);
};
