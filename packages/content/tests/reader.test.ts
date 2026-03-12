import { describe, expect, it } from "vitest";

import { devotionalCollection } from "../src/devotionals";
import { createLocalDevotionalContentReader, localDevotionalContentReader } from "../src/reader";
import { createSeedDevotionalRecords } from "../src/seed";

describe("localDevotionalContentReader", () => {
  it("returns the full local devotional collection", () => {
    expect(localDevotionalContentReader.getAllDevotionals()).toEqual(devotionalCollection);
  });

  it("finds a devotional by id when it exists", () => {
    const devotional = localDevotionalContentReader.getDevotionalById("quiet-trust");

    expect(devotional?.reference).toBe("Psalm 46:10");
  });

  it("returns null when the devotional id does not exist", () => {
    expect(localDevotionalContentReader.getDevotionalById("missing-id")).toBeNull();
  });
});

describe("createLocalDevotionalContentReader", () => {
  it("supports injecting a custom devotional collection", () => {
    const reader = createLocalDevotionalContentReader([
      {
        id: "custom-devotional",
        verse: "Custom verse",
        reference: "Custom 1:1",
        reflection: "Custom reflection"
      }
    ]);

    expect(reader.getAllDevotionals()).toHaveLength(1);
    expect(reader.getDevotionalById("custom-devotional")?.reference).toBe("Custom 1:1");
  });
});

describe("createSeedDevotionalRecords", () => {
  it("creates deterministic draft records for the local collection", () => {
    const records = createSeedDevotionalRecords("2026-03-12T10:00:00.000Z");

    expect(records).toHaveLength(devotionalCollection.length);
    expect(records[0]).toMatchObject({
      id: "steadfast-mercy",
      publicId: "steadfast-mercy",
      title: "Steadfast Mercy",
      selectionMode: "rotation",
      rotationIndex: 0,
      publicationStatus: "draft"
    });
    expect(records.at(-1)).toMatchObject({
      id: "joyful-perseverance",
      rotationIndex: 6
    });
  });
});
