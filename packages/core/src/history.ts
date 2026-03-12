import { toDateKey } from "./date.js";
import type {
  DevotionalHistory,
  DevotionalHistoryEntry,
  DevotionalStatus,
  HistoryStorageKey
} from "./types.js";

export const HISTORY_STORAGE_KEY: HistoryStorageKey = "@devotional/history";

type TimestampInput = Date | string;

const toIsoString = (value: TimestampInput): string =>
  value instanceof Date ? value.toISOString() : value;

const isHistoryEntry = (value: unknown): value is DevotionalHistoryEntry => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const status = candidate.status;
  const startedAt = candidate.startedAt;
  const completedAt = candidate.completedAt;

  const hasValidStatus = status === "in_progress" || status === "completed";
  const hasValidStartedAt = startedAt === undefined || typeof startedAt === "string";
  const hasValidCompletedAt = completedAt === undefined || typeof completedAt === "string";

  return hasValidStatus && hasValidStartedAt && hasValidCompletedAt;
};

export const isDevotionalHistory = (value: unknown): value is DevotionalHistory => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return Object.values(value).every((entry) => isHistoryEntry(entry));
};

export const getStatusForDate = (
  history: DevotionalHistory,
  dateKey: string
): DevotionalStatus => history[dateKey]?.status ?? "not_started";

export const startDevotional = (
  history: DevotionalHistory,
  date: Date,
  timestamp: TimestampInput = new Date()
): DevotionalHistory => {
  const dateKey = toDateKey(date);
  const existingEntry = history[dateKey];

  if (existingEntry?.status === "completed") {
    return history;
  }

  return {
    ...history,
    [dateKey]: {
      status: "in_progress",
      startedAt: existingEntry?.startedAt ?? toIsoString(timestamp)
    }
  };
};

export const completeDevotional = (
  history: DevotionalHistory,
  date: Date,
  timestamp: TimestampInput = new Date()
): DevotionalHistory => {
  const dateKey = toDateKey(date);
  const existingEntry = history[dateKey];
  const completedAt = toIsoString(timestamp);

  return {
    ...history,
    [dateKey]: {
      status: "completed",
      startedAt: existingEntry?.startedAt ?? completedAt,
      completedAt
    }
  };
};

export type StorageAdapter = {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
};

export const createHistoryStorage = (storage: StorageAdapter) => ({
  async read(): Promise<DevotionalHistory> {
    const rawHistory = await storage.getItem(HISTORY_STORAGE_KEY);

    if (rawHistory === null) {
      return {};
    }

    const parsedHistory: unknown = JSON.parse(rawHistory);
    return isDevotionalHistory(parsedHistory) ? parsedHistory : {};
  },
  async write(history: DevotionalHistory): Promise<void> {
    await storage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }
});
