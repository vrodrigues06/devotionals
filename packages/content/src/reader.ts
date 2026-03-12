import type { Devotional } from "@devotional/core";

import { devotionalCollection } from "./devotionals.js";

export type DevotionalContentReader = {
  getAllDevotionals(): readonly Devotional[];
  getDevotionalById(id: string): Devotional | null;
};

export const createLocalDevotionalContentReader = (
  devotionals: readonly Devotional[] = devotionalCollection
): DevotionalContentReader => ({
  getAllDevotionals(): readonly Devotional[] {
    return devotionals;
  },
  getDevotionalById(id: string): Devotional | null {
    return devotionals.find((devotional) => devotional.id === id) ?? null;
  }
});

export const localDevotionalContentReader = createLocalDevotionalContentReader();
