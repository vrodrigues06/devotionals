export type ServerStorageMode = "local" | "prisma";
export type MobilePublicationMode = "firebase" | "noop";

export type ServerEnvironment = {
  autoSeed: boolean;
  firebaseClientEmail?: string;
  firebasePrivateKey?: string;
  firebaseProjectId?: string;
  mobilePublicationMode: MobilePublicationMode;
  port: number;
  serverStorageMode: ServerStorageMode;
};

const parseBoolean = (value: string | undefined, defaultValue: boolean): boolean => {
  if (value === undefined) {
    return defaultValue;
  }

  return value === "true";
};

const parsePort = (value: string | undefined): number => {
  if (value === undefined) {
    return 4100;
  }

  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error("PORT must be a positive integer.");
  }

  return parsed;
};

export const readServerEnvironment = (
  env: NodeJS.ProcessEnv = process.env
): ServerEnvironment => {
  const hasDatabase = typeof env.DATABASE_URL === "string" && env.DATABASE_URL.length > 0;
  const hasFirebaseConfig =
    typeof env.FIREBASE_PROJECT_ID === "string" &&
    env.FIREBASE_PROJECT_ID.length > 0 &&
    typeof env.FIREBASE_CLIENT_EMAIL === "string" &&
    env.FIREBASE_CLIENT_EMAIL.length > 0 &&
    typeof env.FIREBASE_PRIVATE_KEY === "string" &&
    env.FIREBASE_PRIVATE_KEY.length > 0;

  const serverStorageMode: ServerStorageMode =
    env.DEVOTIONAL_SERVER_STORAGE === "local" ||
    env.DEVOTIONAL_SERVER_STORAGE === "prisma"
      ? env.DEVOTIONAL_SERVER_STORAGE
      : hasDatabase
        ? "prisma"
        : "local";

  const mobilePublicationMode: MobilePublicationMode =
    env.DEVOTIONAL_MOBILE_PUBLICATION === "firebase" ||
    env.DEVOTIONAL_MOBILE_PUBLICATION === "noop"
      ? env.DEVOTIONAL_MOBILE_PUBLICATION
      : hasFirebaseConfig
        ? "firebase"
        : "noop";

  return {
    autoSeed: parseBoolean(env.DEVOTIONAL_AUTO_SEED, true),
    ...(env.FIREBASE_CLIENT_EMAIL !== undefined
      ? { firebaseClientEmail: env.FIREBASE_CLIENT_EMAIL }
      : {}),
    ...(env.FIREBASE_PRIVATE_KEY !== undefined
      ? { firebasePrivateKey: env.FIREBASE_PRIVATE_KEY }
      : {}),
    ...(env.FIREBASE_PROJECT_ID !== undefined
      ? { firebaseProjectId: env.FIREBASE_PROJECT_ID }
      : {}),
    mobilePublicationMode,
    port: parsePort(env.PORT),
    serverStorageMode
  };
};
