import { afterEach, describe, expect, it, vi } from "vitest";

import { createBrowserStorageAdapter } from "../src/lib/web-storage";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createBrowserStorageAdapter", () => {
  it("reads and writes values from localStorage in the browser", async () => {
    const adapter = createBrowserStorageAdapter();

    await adapter.setItem("key", "value");

    await expect(adapter.getItem("key")).resolves.toBe("value");
  });

  it("returns null and does not throw when localStorage is unavailable", async () => {
    vi.stubGlobal("window", undefined);

    const adapter = createBrowserStorageAdapter();

    await expect(adapter.getItem("missing")).resolves.toBeNull();
    await expect(adapter.setItem("missing", "value")).resolves.toBeUndefined();
  });
});
