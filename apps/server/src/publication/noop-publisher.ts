import type { MobileDevotionalDocument } from "@devotional/core";

import type { MobileDevotionalPublisher } from "./contracts.js";

export class NoopMobilePublisher implements MobileDevotionalPublisher {
  readonly publishedDocuments: MobileDevotionalDocument[] = [];

  readonly removedPublicIds: string[] = [];

  publish(document: MobileDevotionalDocument): Promise<void> {
    this.publishedDocuments.push(document);
    return Promise.resolve();
  }

  remove(publicId: string): Promise<void> {
    this.removedPublicIds.push(publicId);
    return Promise.resolve();
  }
}
