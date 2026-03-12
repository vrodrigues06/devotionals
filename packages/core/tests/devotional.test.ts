import { describe, expect, it } from "vitest";

import {
  createDevotionalChecksum,
  createDevotionalRecord,
  createMobileDevotionalDocument,
  formatDevotionalTitle,
  getDevotionalRecordIssues,
  sortPublishedDevotionals
} from "../src/catalog";
import { getDevotionalForDate } from "../src/devotional";
import { completeDevotional, createHistoryStorage, getStatusForDate, startDevotional } from "../src/history";
import type { Devotional, DevotionalHistory, DevotionalRecord } from "../src/types";

const devotionals: readonly Devotional[] = [
  {
    id: "hope",
    verse: "Romans 15:13",
    reference: "Romans 15:13",
    reflection: "Hope grows where trust is practiced."
  },
  {
    id: "peace",
    verse: "John 14:27",
    reference: "John 14:27",
    reflection: "Christ gives peace that does not depend on the day.",
    date: "2026-03-12"
  },
  {
    id: "wisdom",
    verse: "James 1:5",
    reference: "James 1:5",
    reflection: "Ask God for wisdom before reacting."
  }
] as const;

describe("getDevotionalForDate", () => {
  it("prefers a devotional explicitly assigned to the date", () => {
    const devotional = getDevotionalForDate(devotionals, new Date("2026-03-12T10:00:00.000Z"));

    expect(devotional.id).toBe("peace");
  });

  it("uses the rotation pool when the date has no direct mapping", () => {
    const devotional = getDevotionalForDate(devotionals, new Date("2026-03-11T10:00:00.000Z"));

    expect(["hope", "wisdom"]).toContain(devotional.id);
  });
});

describe("history", () => {
  it("starts and completes a devotional while keeping timestamps coherent", () => {
    const date = new Date("2026-03-11T10:00:00.000Z");

    const inProgress = startDevotional({}, date, "2026-03-11T10:00:00.000Z");
    const completed = completeDevotional(inProgress, date, "2026-03-11T10:10:00.000Z");

    expect(getStatusForDate(inProgress, "2026-03-11")).toBe("in_progress");
    expect(completed["2026-03-11"]).toEqual({
      status: "completed",
      startedAt: "2026-03-11T10:00:00.000Z",
      completedAt: "2026-03-11T10:10:00.000Z"
    });
  });

  it("parses persisted history through the storage adapter contract", async () => {
    const persistedHistory: DevotionalHistory = {
      "2026-03-11": {
        status: "completed",
        startedAt: "2026-03-11T10:00:00.000Z",
        completedAt: "2026-03-11T10:10:00.000Z"
      }
    };

    const storage = createHistoryStorage({
      getItem() {
        return Promise.resolve(JSON.stringify(persistedHistory));
      },
      setItem() {
        return Promise.resolve();
      }
    });

    await expect(storage.read()).resolves.toEqual(persistedHistory);
  });
});

describe("catalog", () => {
  it("formats a devotional title from the id when no explicit title exists", () => {
    expect(formatDevotionalTitle("peace-in-christ")).toBe("Peace In Christ");
  });

  it("creates a draft devotional record with deterministic metadata", () => {
    const record = createDevotionalRecord(
      {
        id: "peace-in-christ",
        verse: "My peace I give to you.",
        reference: "John 14:27",
        reflection: "Christ gives peace.",
        rotationIndex: 2
      },
      "2026-03-12T10:00:00.000Z"
    );

    expect(record).toMatchObject({
      id: "peace-in-christ",
      publicId: "peace-in-christ",
      slug: "peace-in-christ",
      title: "Peace In Christ",
      selectionMode: "rotation",
      rotationIndex: 2,
      publicationStatus: "draft",
      version: 1
    });
    expect(record.checksum).toBe(
      createDevotionalChecksum({
        publicId: record.publicId,
        slug: record.slug,
        title: record.title,
        verse: record.verse,
        reference: record.reference,
        reflection: record.reflection,
        selectionMode: record.selectionMode,
        ...(record.rotationIndex !== undefined
          ? { rotationIndex: record.rotationIndex }
          : {}),
        version: record.version
      })
    );
  });

  it("reports invariant violations for invalid devotional records", () => {
    const issues = getDevotionalRecordIssues({
      publicId: "",
      slug: "",
      title: "",
      verse: "",
      reference: "",
      reflection: "",
      selectionMode: "rotation",
      publicationStatus: "published"
    });

    expect(issues).toContain("publicId is required.");
    expect(issues).toContain("rotationIndex is required for rotation devotionals.");
    expect(issues).toContain("publishedAt is required for published devotionals.");
  });

  it("creates a mobile document from a published devotional record", () => {
    const record: DevotionalRecord = {
      id: "quiet-trust",
      publicId: "quiet-trust",
      slug: "quiet-trust",
      title: "Quiet Trust",
      verse: "Be still, and know that I am God.",
      reference: "Psalm 46:10",
      reflection: "Stillness is surrender.",
      selectionMode: "rotation",
      rotationIndex: 1,
      publicationStatus: "published",
      version: 3,
      checksum: "checksum-3",
      publishedAt: "2026-03-12T10:00:00.000Z",
      createdAt: "2026-03-10T10:00:00.000Z",
      updatedAt: "2026-03-12T10:00:00.000Z"
    };

    expect(createMobileDevotionalDocument(record)).toEqual({
      publicId: "quiet-trust",
      slug: "quiet-trust",
      title: "Quiet Trust",
      verse: "Be still, and know that I am God.",
      reference: "Psalm 46:10",
      reflection: "Stillness is surrender.",
      selectionMode: "rotation",
      rotationIndex: 1,
      date: undefined,
      version: 3,
      checksum: "checksum-3",
      publishedAt: "2026-03-12T10:00:00.000Z",
      updatedAt: "2026-03-12T10:00:00.000Z"
    });
  });

  it("sorts published devotionals with dated entries before the rotation pool", () => {
    const sorted = sortPublishedDevotionals([
      {
        id: "rotation-two",
        title: "Rotation Two",
        verse: "Verse",
        reference: "Ref",
        reflection: "Reflection",
        selectionMode: "rotation",
        rotationIndex: 2
      },
      {
        id: "dated-entry",
        title: "Dated Entry",
        verse: "Verse",
        reference: "Ref",
        reflection: "Reflection",
        selectionMode: "date",
        date: "2026-03-20"
      },
      {
        id: "rotation-one",
        title: "Rotation One",
        verse: "Verse",
        reference: "Ref",
        reflection: "Reflection",
        selectionMode: "rotation",
        rotationIndex: 1
      }
    ]);

    expect(sorted.map((devotional) => devotional.id)).toEqual([
      "dated-entry",
      "rotation-one",
      "rotation-two"
    ]);
  });
});
