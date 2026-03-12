import type { StorageAdapter } from "@devotional/core";

const getLocalStorage = (): Storage | null => {
  if (typeof window === "undefined") {
    return null;
  }

  return window.localStorage;
};

export const createBrowserStorageAdapter = (): StorageAdapter => ({
  getItem(key: string): Promise<string | null> {
    const storage = getLocalStorage();
    return Promise.resolve(storage?.getItem(key) ?? null);
  },
  setItem(key: string, value: string): Promise<void> {
    const storage = getLocalStorage();

    if (storage === null) {
      return Promise.resolve();
    }

    storage.setItem(key, value);
    return Promise.resolve();
  }
});
