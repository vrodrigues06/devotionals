import type {
  CreateDevotionalInput,
  Devotional,
  DevotionalRecord,
  MobileDevotionalDocument
} from "./types.js";

const TITLE_SEPARATOR = "-";

const titleCaseSegment = (segment: string): string =>
  `${segment.slice(0, 1).toUpperCase()}${segment.slice(1)}`;

export const formatDevotionalTitle = (id: string): string =>
  id
    .split(TITLE_SEPARATOR)
    .filter((segment) => segment.length > 0)
    .map(titleCaseSegment)
    .join(" ");

export const resolveDevotionalSelectionMode = (
  devotional: Pick<CreateDevotionalInput, "date" | "selectionMode">
): "rotation" | "date" => {
  if (devotional.selectionMode !== undefined) {
    return devotional.selectionMode;
  }

  return devotional.date === undefined ? "rotation" : "date";
};

const canonicalizeRecordPayload = (record: {
  publicId: string;
  slug: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  selectionMode: "rotation" | "date";
  rotationIndex?: number;
  date?: string;
  version: number;
}): string =>
  JSON.stringify({
    publicId: record.publicId,
    slug: record.slug,
    title: record.title,
    verse: record.verse,
    reference: record.reference,
    reflection: record.reflection,
    selectionMode: record.selectionMode,
    rotationIndex: record.rotationIndex ?? null,
    date: record.date ?? null,
    version: record.version
  });

export const createDevotionalChecksum = (
  record: Pick<
    DevotionalRecord,
    | "publicId"
    | "slug"
    | "title"
    | "verse"
    | "reference"
    | "reflection"
    | "selectionMode"
    | "rotationIndex"
    | "date"
    | "version"
  >
): string => canonicalizeRecordPayload(record);

export const getDevotionalRecordIssues = (
  record: Pick<
    DevotionalRecord,
    | "publicId"
    | "slug"
    | "title"
    | "verse"
    | "reference"
    | "reflection"
    | "selectionMode"
    | "rotationIndex"
    | "date"
    | "publicationStatus"
    | "publishedAt"
  >
): string[] => {
  const issues: string[] = [];

  if (record.publicId.trim().length === 0) {
    issues.push("publicId is required.");
  }

  if (record.slug.trim().length === 0) {
    issues.push("slug is required.");
  }

  if (record.title.trim().length === 0) {
    issues.push("title is required.");
  }

  if (record.verse.trim().length === 0) {
    issues.push("verse is required.");
  }

  if (record.reference.trim().length === 0) {
    issues.push("reference is required.");
  }

  if (record.reflection.trim().length === 0) {
    issues.push("reflection is required.");
  }

  if (record.selectionMode === "rotation" && record.rotationIndex === undefined) {
    issues.push("rotationIndex is required for rotation devotionals.");
  }

  if (record.selectionMode === "date" && record.date === undefined) {
    issues.push("date is required for dated devotionals.");
  }

  if (record.selectionMode === "rotation" && record.date !== undefined) {
    issues.push("date must be empty for rotation devotionals.");
  }

  if (record.selectionMode === "date" && record.rotationIndex !== undefined) {
    issues.push("rotationIndex must be empty for dated devotionals.");
  }

  if (record.publicationStatus === "published" && record.publishedAt === undefined) {
    issues.push("publishedAt is required for published devotionals.");
  }

  return issues;
};

export const createDevotionalRecord = (
  devotional: CreateDevotionalInput,
  timestamp: string
): DevotionalRecord => {
  const selectionMode = resolveDevotionalSelectionMode(devotional);
  const title = devotional.title ?? formatDevotionalTitle(devotional.id);
  const slug = devotional.slug ?? devotional.id;
  const publicId = devotional.publicId ?? devotional.id;
  const version = 1;
  const recordForChecksum = {
    publicId,
    slug,
    title,
    verse: devotional.verse,
    reference: devotional.reference,
    reflection: devotional.reflection,
    selectionMode,
    version,
    ...(selectionMode === "rotation" && devotional.rotationIndex !== undefined
      ? { rotationIndex: devotional.rotationIndex }
      : {}),
    ...(selectionMode === "date" && devotional.date !== undefined
      ? { date: devotional.date }
      : {})
  };

  return {
    id: devotional.id,
    publicId,
    slug,
    title,
    verse: devotional.verse,
    reference: devotional.reference,
    reflection: devotional.reflection,
    selectionMode,
    ...(selectionMode === "rotation" && devotional.rotationIndex !== undefined
      ? { rotationIndex: devotional.rotationIndex }
      : {}),
    ...(selectionMode === "date" && devotional.date !== undefined
      ? { date: devotional.date }
      : {}),
    publicationStatus: "draft",
    version,
    checksum: createDevotionalChecksum(recordForChecksum),
    createdAt: timestamp,
    updatedAt: timestamp
  };
};

export const createPublishedDevotional = (
  record: Pick<
    DevotionalRecord,
    | "id"
    | "publicId"
    | "slug"
    | "title"
    | "verse"
    | "reference"
    | "reflection"
    | "selectionMode"
    | "rotationIndex"
    | "date"
    | "version"
    | "checksum"
    | "publishedAt"
    | "updatedAt"
  >
): Devotional => ({
  id: record.id,
  publicId: record.publicId,
  slug: record.slug,
  title: record.title,
  verse: record.verse,
  reference: record.reference,
  reflection: record.reflection,
  selectionMode: record.selectionMode,
  ...(record.rotationIndex !== undefined ? { rotationIndex: record.rotationIndex } : {}),
  ...(record.date !== undefined ? { date: record.date } : {}),
  version: record.version,
  checksum: record.checksum,
  ...(record.publishedAt !== undefined ? { publishedAt: record.publishedAt } : {}),
  updatedAt: record.updatedAt
});

export const createMobileDevotionalDocument = (
  record: Pick<
    DevotionalRecord,
    | "publicId"
    | "slug"
    | "title"
    | "verse"
    | "reference"
    | "reflection"
    | "selectionMode"
    | "rotationIndex"
    | "date"
    | "version"
    | "checksum"
    | "publishedAt"
    | "updatedAt"
  >
): MobileDevotionalDocument => ({
  publicId: record.publicId,
  slug: record.slug,
  title: record.title,
  verse: record.verse,
  reference: record.reference,
  reflection: record.reflection,
  selectionMode: record.selectionMode,
  ...(record.rotationIndex !== undefined ? { rotationIndex: record.rotationIndex } : {}),
  ...(record.date !== undefined ? { date: record.date } : {}),
  version: record.version,
  checksum: record.checksum,
  publishedAt: record.publishedAt ?? record.updatedAt,
  updatedAt: record.updatedAt
});

export const sortPublishedDevotionals = (
  devotionals: readonly Devotional[]
): Devotional[] =>
  [...devotionals].sort((left, right) => {
    const leftSelection = left.selectionMode ?? (left.date === undefined ? "rotation" : "date");
    const rightSelection = right.selectionMode ?? (right.date === undefined ? "rotation" : "date");

    if (leftSelection !== rightSelection) {
      return leftSelection === "date" ? -1 : 1;
    }

    if (leftSelection === "date" && rightSelection === "date") {
      return (left.date ?? "").localeCompare(right.date ?? "");
    }

    return (left.rotationIndex ?? Number.MAX_SAFE_INTEGER) -
      (right.rotationIndex ?? Number.MAX_SAFE_INTEGER);
  });
