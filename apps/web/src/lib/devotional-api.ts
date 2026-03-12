import type { Devotional } from "@devotional/core";

const DEFAULT_SERVER_URL = "http://127.0.0.1:4100";

const getEnv = (key: string): string | undefined => {
  const processValue = Reflect.get(globalThis, "process") as
    | {
        env?: Record<string, string | undefined>;
      }
    | undefined;

  if (processValue === undefined) {
    return undefined;
  }

  return processValue.env?.[key];
};

const getServerUrl = (): string =>
  getEnv("EXPO_PUBLIC_DEVOTIONAL_SERVER_URL") ?? DEFAULT_SERVER_URL;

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

const isPublishedDevotionalPayload = (
  value: unknown
): value is { devotionals: Devotional[] } => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    Array.isArray(candidate.devotionals) &&
    candidate.devotionals.every((devotional) => isDevotional(devotional))
  );
};

export const fetchPublishedDevotionals = async (
  fetchImpl: typeof fetch = fetch
): Promise<readonly Devotional[]> => {
  const response = await fetchImpl(`${getServerUrl()}/devotionals/published`);

  if (!response.ok) {
    throw new Error(`Devotional server returned ${String(response.status)}.`);
  }

  const payload: unknown = await response.json();

  if (!isPublishedDevotionalPayload(payload)) {
    throw new Error("Devotional server returned an invalid payload.");
  }

  return payload.devotionals;
};
