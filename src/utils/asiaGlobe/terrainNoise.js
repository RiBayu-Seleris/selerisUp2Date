import { mix, pseudoRandom } from "@/utils/canvasMath";

const MOUNTAIN_RIDGES = [
  [73, 36, 82, 30, 2.2, 1],
  [82, 30, 96, 28, 2, 1],
  [96, 28, 101, 24, 2, 0.7],
  [70, 40, 88, 43, 2, 0.7],
  [76, 36, 92, 36, 2.4, 0.6],
  [86, 49, 98, 46, 2.2, 0.6],
  [45, 37, 57, 28, 1.8, 0.7],
  [66, 34, 72, 37, 1.6, 0.8],
  [96, 4.5, 104.5, -5, 0.9, 1],
  [105.5, -6.8, 115, -8.3, 0.7, 1],
  [103.5, 19.5, 108.5, 13, 0.9, 0.8],
  [112, 0, 117, 5.5, 1.2, 0.8],
  [120, -4, 121, 0, 0.9, 0.9],
  [133, -3, 141, -5, 1.1, 1],
  [137, 35.2, 141, 40, 0.8, 0.9],
  [127.5, 42, 129, 36, 0.8, 0.6],
  [121, 17.5, 121.2, 15.5, 0.8, 0.8],
  [124.5, 8.5, 126, 7, 0.9, 0.8],
  [120.8, 24.3, 121, 23, 0.5, 1],
  [110, 60, 132, 56, 2.6, 0.45],
  [98, 20, 99, 15, 1, 0.6],
];

export function valueNoise(x, y) {
  const cellX = Math.floor(x);
  const cellY = Math.floor(y);
  const fractionX = x - cellX;
  const fractionY = y - cellY;
  const easeX = fractionX * fractionX * (3 - 2 * fractionX);
  const easeY = fractionY * fractionY * (3 - 2 * fractionY);
  const top = mix(
    pseudoRandom(cellX, cellY),
    pseudoRandom(cellX + 1, cellY),
    easeX,
  );
  const bottom = mix(
    pseudoRandom(cellX, cellY + 1),
    pseudoRandom(cellX + 1, cellY + 1),
    easeX,
  );
  return mix(top, bottom, easeY);
}

export const layeredNoise = (x, y) =>
  valueNoise(x, y) * 0.5 +
  valueNoise(x * 2.1, y * 2.1) * 0.26 +
  valueNoise(x * 4.3, y * 4.3) * 0.15 +
  valueNoise(x * 9, y * 9) * 0.09;

export function mountainHeight(longitude, latitude) {
  let height = 0;
  for (const ridge of MOUNTAIN_RIDGES) {
    const [fromX, fromY, toX, toY, width, strength] = ridge;
    const deltaX = toX - fromX;
    const deltaY = toY - fromY;
    const along = Math.min(
      1,
      Math.max(
        0,
        ((longitude - fromX) * deltaX + (latitude - fromY) * deltaY) /
          (deltaX * deltaX + deltaY * deltaY),
      ),
    );
    const distance =
      Math.hypot(
        longitude - fromX - along * deltaX,
        latitude - fromY - along * deltaY,
      ) / width;
    if (distance < 3) {
      height = Math.max(height, strength * Math.exp(-distance * distance));
    }
  }
  return height;
}
