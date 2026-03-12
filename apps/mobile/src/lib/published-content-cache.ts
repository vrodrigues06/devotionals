import type { Devotional } from "@devotional/core";

export const PUBLISHED_CONTENT_STORAGE_KEY = "@devotional/published-content";

export type ContentStorageAdapter = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

const isDevotional = (value: unknown): value is Devotional => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.verse === "string" &&
    typeof candidate.reference === "string" &&
    typeof candidate.reflection === "string"
  );
};

export const isPublishedDevotionalCollection = (
  value: unknown
): value is Devotional[] => Array.isArray(value) && value.every((entry) => isDevotional(entry));

export const createPublishedContentCache = (storage: ContentStorageAdapter) => ({
  async read(): Promise<readonly Devotional[]> {
    const rawValue = await storage.getItem(PUBLISHED_CONTENT_STORAGE_KEY);

    if (rawValue === null) {
      return [];
    }

    const parsedValue: unknown = JSON.parse(rawValue);

    return isPublishedDevotionalCollection(parsedValue) ? parsedValue : [];
  },
  async write(devotionals: readonly Devotional[]): Promise<void> {
    await storage.setItem(PUBLISHED_CONTENT_STORAGE_KEY, JSON.stringify(devotionals));
  }
});
