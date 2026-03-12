import { describe, expect, it } from "vitest";

import { NoopMobilePublisher } from "../src/publication/noop-publisher.js";
import { LocalDevotionalStore } from "../src/repository/local-store.js";
import { DevotionalCatalogService } from "../src/services/devotional-catalog-service.js";

describe("DevotionalCatalogService", () => {
  it("seeds the current devotional collection and exposes published devotionals", async () => {
    const store = new LocalDevotionalStore();
    const publisher = new NoopMobilePublisher();
    const service = new DevotionalCatalogService(store, store, publisher);

    await service.ensureSeeded(new Date("2026-03-12T10:00:00.000Z"));

    const devotionals = await service.listPublishedDevotionals();

    expect(devotionals).toHaveLength(7);
    expect(devotionals[0]?.title).toBe("Steadfast Mercy");
    expect(publisher.publishedDocuments).toHaveLength(7);
  });

  it("publishes a saved draft and marks it as published", async () => {
    const store = new LocalDevotionalStore();
    const publisher = new NoopMobilePublisher();
    const service = new DevotionalCatalogService(store, store, publisher);

    await service.ensureSeeded(new Date("2026-03-12T10:00:00.000Z"));

    const record = await store.getRecord("quiet-trust");

    expect(record?.publicationStatus).toBe("published");
    expect(record?.lastSyncedAt).toBe("2026-03-12T10:00:00.000Z");
  });
});
