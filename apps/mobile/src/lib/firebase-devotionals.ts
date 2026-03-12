import type { Devotional } from "@devotional/core";
import { getApps, initializeApp, type FirebaseOptions } from "firebase/app";
import { collection, getDocs, getFirestore } from "firebase/firestore";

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

const buildFirebaseOptions = (): FirebaseOptions | null => {
  const apiKey = getEnv("EXPO_PUBLIC_FIREBASE_API_KEY");
  const appId = getEnv("EXPO_PUBLIC_FIREBASE_APP_ID");
  const authDomain = getEnv("EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN");
  const messagingSenderId = getEnv("EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID");
  const projectId = getEnv("EXPO_PUBLIC_FIREBASE_PROJECT_ID");
  const storageBucket = getEnv("EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET");

  if (
    apiKey === undefined ||
    appId === undefined ||
    authDomain === undefined ||
    messagingSenderId === undefined ||
    projectId === undefined ||
    storageBucket === undefined
  ) {
    return null;
  }

  return {
    apiKey,
    appId,
    authDomain,
    messagingSenderId,
    projectId,
    storageBucket
  };
};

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

const getFirebaseApp = () => {
  const existingApp = getApps()[0];

  if (existingApp !== undefined) {
    return existingApp;
  }

  const options = buildFirebaseOptions();

  if (options === null) {
    throw new Error("Firebase public configuration is missing.");
  }

  return initializeApp(options);
};

export const fetchPublishedDevotionalsFromFirebase = async (): Promise<
  readonly Devotional[]
> => {
  const firestore = getFirestore(getFirebaseApp());
  const snapshot = await getDocs(collection(firestore, "devotionals"));

  return snapshot.docs
    .map((documentSnapshot) => documentSnapshot.data())
    .filter((value): value is Devotional => isDevotional(value));
};
