import { createDevotionalRecord, type DevotionalRecord } from "@devotional/core";

import { devotionalCollection } from "./devotionals.js";

export const createSeedDevotionalRecords = (
  timestamp: string,
  devotionals = devotionalCollection
): DevotionalRecord[] => {
  let rotationIndex = 0;

  return devotionals.map((devotional) => {
    const nextRotationIndex =
      devotional.date === undefined ? rotationIndex++ : undefined;

    return createDevotionalRecord(
      {
        ...devotional,
        ...(nextRotationIndex !== undefined
          ? { rotationIndex: nextRotationIndex }
          : {})
      },
      timestamp
    );
  });
};
