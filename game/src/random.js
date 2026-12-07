// Deterministic seeded random numbers for The Clockwork Lighthouse.
// The same seed always yields the same sequence, so screenshot mode
// (?shot=...) and every visual scatter stay identical between runs.
export function makeSeededRandom(seed) {
  let value = seed >>> 0;
  return function nextRandom() {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick a stable element from an array using a seeded random function.
export function pickFrom(random, items) {
  return items[Math.floor(random() * items.length)];
}

// A stable integer in [min, max] from a seeded random function.
export function rangeInt(random, min, max) {
  return min + Math.floor(random() * (max - min + 1));
}
