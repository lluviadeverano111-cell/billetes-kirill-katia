function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function nextRand(state: { seed: number }): number {
  state.seed = (Math.imul(state.seed, 1664525) + 1013904223) >>> 0;
  return state.seed / 0x100000000;
}

/**
 * Deterministic Fisher-Yates shuffle given a string key and numeric salt.
 */
export function seededShuffle<T>(items: readonly T[], key: string, salt = 0): T[] {
  const arr = [...items];
  const state = { seed: (hashString(key) ^ (salt * 2654435761)) >>> 0 };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand(state) * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Shuffles an array so that no element stays at its original index (derangement)
 * whenever the array has 2 or more elements.
 */
export function seededDerangement<T>(items: readonly T[], key: string, salt = 0): T[] {
  if (items.length <= 1) return [...items];

  const indexed = items.map((item, idx) => ({ item, idx }));
  for (let attempt = 0; attempt < 24; attempt++) {
    const candidate = seededShuffle(indexed, `${key}:${attempt}`, salt);
    if (candidate.every((entry, pos) => entry.idx !== pos)) {
      return candidate.map((entry) => entry.item);
    }
  }

  // Fallback: guaranteed cyclic shift by 1..length-1
  const shift = 1 + (hashString(`${key}:${salt}`) % (items.length - 1));
  return items.map((_, i) => items[(i + shift) % items.length]);
}

/**
 * Shuffles options for a sequence of choice items so that:
 * 1. Options inside each item are thoroughly shuffled.
 * 2. Two consecutive items never place the correct answer in the same slot.
 * 3. Over a sequence, all slots are used evenly instead of clustering on slot 0.
 */
export function shuffleChoiceOptionsSequence<T>(
  items: readonly { key: string; options: readonly T[]; correctIndex: number }[],
  salt = 0
): Array<Array<{ value: T; originalIdx: number }>> {
  let prevCorrectSlot = -1;

  return items.map((entry, seqIdx) => {
    const wrapped = entry.options.map((value, originalIdx) => ({ value, originalIdx }));
    if (wrapped.length <= 1) return wrapped;

    const shuffled = seededShuffle(wrapped, `${entry.key}:${seqIdx}`, salt);
    const correctPos = shuffled.findIndex((o) => o.originalIdx === entry.correctIndex);

    if (correctPos !== -1 && (correctPos === prevCorrectSlot || (seqIdx === 0 && correctPos === 0))) {
      const state = { seed: (hashString(`${entry.key}:swap:${seqIdx}`) ^ salt) >>> 0 };
      const candidates: number[] = [];
      for (let i = 0; i < shuffled.length; i++) {
        if (i !== correctPos && i !== prevCorrectSlot) {
          candidates.push(i);
        }
      }
      if (candidates.length > 0) {
        const targetSlot = candidates[Math.floor(nextRand(state) * candidates.length)];
        const tmp = shuffled[correctPos];
        shuffled[correctPos] = shuffled[targetSlot];
        shuffled[targetSlot] = tmp;
        prevCorrectSlot = targetSlot;
        return shuffled;
      }
    }

    prevCorrectSlot = correctPos;
    return shuffled;
  });
}
