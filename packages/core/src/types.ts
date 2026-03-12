export type Devotional = {
  id: string;
  publicId?: string;
  slug?: string;
  title?: string;
  date?: string;
  rotationIndex?: number;
  selectionMode?: "rotation" | "date";
  verse: string;
  reference: string;
  reflection: string;
  version?: number;
  checksum?: string;
  publishedAt?: string;
  updatedAt?: string;
};

export type DevotionalSelectionMode = "rotation" | "date";

export type DevotionalPublicationStatus =
  | "draft"
  | "publishing"
  | "published"
  | "archived"
  | "sync_failed";

export type DevotionalRecord = {
  id: string;
  publicId: string;
  slug: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  selectionMode: DevotionalSelectionMode;
  rotationIndex?: number;
  date?: string;
  publicationStatus: DevotionalPublicationStatus;
  version: number;
  checksum: string;
  publishedAt?: string;
  lastSyncedAt?: string;
  lastSyncError?: string;
  createdAt: string;
  updatedAt: string;
};

export type DevotionalPublicationJobStatus =
  | "pending"
  | "processing"
  | "processed"
  | "failed";

export type DevotionalPublicationJob = {
  id: string;
  devotionalId: string;
  publicId: string;
  target: "mobile";
  payloadJson: string;
  status: DevotionalPublicationJobStatus;
  retryCount: number;
  nextRetryAt?: string;
  lastError?: string;
  createdAt: string;
  updatedAt: string;
  processedAt?: string;
};

export type MobileDevotionalDocument = {
  publicId: string;
  slug: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  selectionMode: DevotionalSelectionMode;
  rotationIndex?: number;
  date?: string;
  version: number;
  checksum: string;
  publishedAt: string;
  updatedAt: string;
};

export type CreateDevotionalInput = {
  id: string;
  publicId?: string;
  slug?: string;
  title?: string;
  verse: string;
  reference: string;
  reflection: string;
  date?: string;
  rotationIndex?: number;
  selectionMode?: DevotionalSelectionMode;
};

export type UpdateDevotionalInput = Partial<
  Omit<CreateDevotionalInput, "id" | "publicId">
>;

export type PublishSuccessMeta = {
  publishedAt: string;
  lastSyncedAt: string;
};

export type DevotionalStatus = "not_started" | "in_progress" | "completed";

export type DevotionalHistoryEntry = {
  status: Exclude<DevotionalStatus, "not_started">;
  startedAt?: string;
  completedAt?: string;
};

export type DevotionalHistory = Record<string, DevotionalHistoryEntry>;

export type HistoryStorageKey = "@devotional/history";
