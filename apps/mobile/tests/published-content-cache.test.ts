import { describe, expect, it } from "vitest";

import { createPublishedContentCache } from "../src/lib/published-content-cache";

describe("createPublishedContentCache", () => {
  it("reads a valid cached collection", async () => {
    const cache = createPublishedContentCache({
      getItem() {
        return Promise.resolve(
          JSON.stringify([
            {
              id: "quiet-trust",
              title: "Quiet Trust",
              verse: "Be still, and know that I am God.",
              reference: "Psalm 46:10",
              reflection: "Stillness is surrender."
            }
          ])
        );
      },
      setItem() {
        return Promise.resolve();
      }
    });

    await expect(cache.read()).resolves.toEqual([
      {
        id: "quiet-trust",
        title: "Quiet Trust",
        verse: "Be still, and know that I am God.",
        reference: "Psalm 46:10",
        reflection: "Stillness is surrender."
      }
    ]);
  });

  it("returns an empty collection when the cache payload is invalid", async () => {
    const cache = createPublishedContentCache({
      getItem() {
        return Promise.resolve(JSON.stringify([{ id: 12 }]));
      },
      setItem() {
        return Promise.resolve();
      }
    });

    await expect(cache.read()).resolves.toEqual([]);
  });
});
