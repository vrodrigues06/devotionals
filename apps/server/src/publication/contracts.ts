import type { MobileDevotionalDocument } from "@devotional/core";

export type MobileDevotionalPublisher = {
  publish(document: MobileDevotionalDocument): Promise<void>;
  remove(publicId: string): Promise<void>;
};
