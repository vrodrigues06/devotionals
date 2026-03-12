import type { Devotional } from "./types.js";
import { getDayIndex, toDateKey } from "./date.js";

const assertDevotionalList = (devotionals: readonly Devotional[]): void => {
  if (devotionals.length === 0) {
    throw new Error("At least one devotional is required.");
  }
};

export const getDevotionalForDate = (
  devotionals: readonly Devotional[],
  date: Date
): Devotional => {
  assertDevotionalList(devotionals);

  const dateKey = toDateKey(date);
  const datedDevotional = devotionals.find((devotional) => devotional.date === dateKey);

  if (datedDevotional) {
    return datedDevotional;
  }

  const rotationPool = devotionals.filter((devotional) => devotional.date === undefined);
  assertDevotionalList(rotationPool);

  const devotional = rotationPool[getDayIndex(date) % rotationPool.length];

  if (devotional === undefined) {
    throw new Error("A devotional could not be selected from the rotation pool.");
  }

  return devotional;
};
