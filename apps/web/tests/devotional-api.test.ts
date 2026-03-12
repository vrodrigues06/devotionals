import { describe, expect, it, vi } from "vitest";

import { fetchPublishedDevotionals } from "../src/lib/devotional-api";

describe("fetchPublishedDevotionals", () => {
  it("returns devotionals from the server payload", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          devotionals: [
            {
              id: "quiet-trust",
              title: "Quiet Trust",
              verse: "Be still, and know that I am God.",
              reference: "Psalm 46:10",
              reflection: "Stillness is surrender."
            }
          ]
        })
    } as Response);

    await expect(fetchPublishedDevotionals(fetchMock)).resolves.toEqual([
      {
        id: "quiet-trust",
        title: "Quiet Trust",
        verse: "Be still, and know that I am God.",
        reference: "Psalm 46:10",
        reflection: "Stillness is surrender."
      }
    ]);
  });

  it("throws when the server payload is invalid", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ devotionals: [{ id: 10 }] })
    } as Response);

    await expect(fetchPublishedDevotionals(fetchMock)).rejects.toThrow(
      "Devotional server returned an invalid payload."
    );
  });
});
