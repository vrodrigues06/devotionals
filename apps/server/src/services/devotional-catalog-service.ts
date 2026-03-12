import {
  createMobileDevotionalDocument,
  createPublishedDevotional,
  sortPublishedDevotionals,
  type Devotional,
  type DevotionalPublicationJob,
  type DevotionalRecord
} from "@devotional/core";
import { createSeedDevotionalRecords } from "@devotional/content";

import type { MobileDevotionalPublisher } from "../publication/contracts.js";
import type { DevotionalStore, PublicationJobStore } from "../repository/contracts.js";

const toTimestamp = (value: Date): string => value.toISOString();

const createPublicationJob = (
  record: DevotionalRecord,
  timestamp: string
): DevotionalPublicationJob => ({
  id: `publish-${record.id}-${timestamp}`,
  devotionalId: record.id,
  publicId: record.publicId,
  target: "mobile",
  payloadJson: JSON.stringify(createMobileDevotionalDocument({
    ...record,
    publishedAt: record.publishedAt ?? timestamp
  })),
  status: "pending",
  retryCount: 0,
  createdAt: timestamp,
  updatedAt: timestamp
});

const withPublishingState = (record: DevotionalRecord, timestamp: string): DevotionalRecord => ({
  ...record,
  publicationStatus: "publishing",
  updatedAt: timestamp
});

const withPublishedState = (record: DevotionalRecord, timestamp: string): DevotionalRecord => {
  const { lastSyncError, ...rest } = record;
  void lastSyncError;

  return {
    ...rest,
    publicationStatus: "published",
    publishedAt: record.publishedAt ?? timestamp,
    lastSyncedAt: timestamp,
    updatedAt: timestamp
  };
};

const withSyncFailedState = (
  record: DevotionalRecord,
  timestamp: string,
  message: string
): DevotionalRecord => ({
  ...record,
  publicationStatus: "sync_failed",
  lastSyncError: message,
  updatedAt: timestamp
});

const withProcessedJob = (
  job: DevotionalPublicationJob,
  timestamp: string
): DevotionalPublicationJob => ({
  ...job,
  status: "processed",
  processedAt: timestamp,
  updatedAt: timestamp
});

const withFailedJob = (
  job: DevotionalPublicationJob,
  timestamp: string,
  message: string
): DevotionalPublicationJob => ({
  ...job,
  status: "failed",
  retryCount: job.retryCount + 1,
  lastError: message,
  updatedAt: timestamp
});

export class DevotionalCatalogService {
  constructor(
    private readonly devotionalStore: DevotionalStore,
    private readonly publicationJobStore: PublicationJobStore,
    private readonly publisher: MobileDevotionalPublisher
  ) {}

  async ensureSeeded(now: Date): Promise<void> {
    const count = await this.devotionalStore.countRecords();

    if (count > 0) {
      return;
    }

    const records = createSeedDevotionalRecords(toTimestamp(now));

    for (const record of records) {
      await this.devotionalStore.saveRecord(record);
      await this.publishRecord(record.id, now);
    }
  }

  async listPublishedDevotionals(): Promise<readonly Devotional[]> {
    const records = await this.devotionalStore.listPublishedRecords();

    return sortPublishedDevotionals(
      records.map((record) =>
        createPublishedDevotional({
          ...record,
          publishedAt: record.publishedAt ?? record.updatedAt
        })
      )
    );
  }

  async publishRecord(id: string, now: Date): Promise<DevotionalRecord> {
    const timestamp = toTimestamp(now);
    const record = await this.devotionalStore.getRecord(id);

    if (record === null) {
      throw new Error(`Devotional ${id} was not found.`);
    }

    const publishingRecord = await this.devotionalStore.saveRecord(
      withPublishingState(record, timestamp)
    );

    const job = await this.publicationJobStore.enqueue(
      createPublicationJob(publishingRecord, timestamp)
    );

    await this.processJob(job.id, now);

    const updatedRecord = await this.devotionalStore.getRecord(id);

    if (updatedRecord === null) {
      throw new Error(`Devotional ${id} disappeared after publishing.`);
    }

    return updatedRecord;
  }

  async processPendingJobs(now: Date): Promise<number> {
    const jobs = await this.publicationJobStore.listPending();

    for (const job of jobs) {
      await this.processJob(job.id, now);
    }

    return jobs.length;
  }

  private async processJob(id: string, now: Date): Promise<void> {
    const timestamp = toTimestamp(now);
    const job = await this.publicationJobStore.getJob(id);

    if (job?.status !== "pending") {
      return;
    }

    const record = await this.devotionalStore.getRecord(job.devotionalId);

    if (record === null) {
      await this.publicationJobStore.saveJob(
        withFailedJob(job, timestamp, "Associated devotional record was not found.")
      );
      return;
    }

    try {
      await this.publisher.publish(
        createMobileDevotionalDocument({
          ...record,
          publishedAt: record.publishedAt ?? timestamp
        })
      );
      await this.devotionalStore.saveRecord(withPublishedState(record, timestamp));
      await this.publicationJobStore.saveJob(withProcessedJob(job, timestamp));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown publication error.";
      await this.devotionalStore.saveRecord(withSyncFailedState(record, timestamp, message));
      await this.publicationJobStore.saveJob(withFailedJob(job, timestamp, message));
    }
  }
}
