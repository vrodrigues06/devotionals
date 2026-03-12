import type { DevotionalPublicationJob, DevotionalRecord } from "@devotional/core";

import type { DevotionalStore, PublicationJobStore } from "./contracts.js";

const cloneRecord = (record: DevotionalRecord): DevotionalRecord => ({ ...record });

const cloneJob = (job: DevotionalPublicationJob): DevotionalPublicationJob => ({ ...job });

export class LocalDevotionalStore implements DevotionalStore, PublicationJobStore {
  private readonly jobs = new Map<string, DevotionalPublicationJob>();

  private readonly records = new Map<string, DevotionalRecord>();

  countRecords(): Promise<number> {
    return Promise.resolve(this.records.size);
  }

  enqueue(job: DevotionalPublicationJob): Promise<DevotionalPublicationJob> {
    this.jobs.set(job.id, cloneJob(job));
    return Promise.resolve(cloneJob(job));
  }

  getJob(id: string): Promise<DevotionalPublicationJob | null> {
    const job = this.jobs.get(id);
    return Promise.resolve(job === undefined ? null : cloneJob(job));
  }

  getRecord(id: string): Promise<DevotionalRecord | null> {
    const record = this.records.get(id);
    return Promise.resolve(record === undefined ? null : cloneRecord(record));
  }

  listPending(): Promise<readonly DevotionalPublicationJob[]> {
    return Promise.resolve(
      [...this.jobs.values()]
        .filter((job) => job.status === "pending")
        .map(cloneJob)
    );
  }

  listPublishedRecords(): Promise<readonly DevotionalRecord[]> {
    return Promise.resolve(
      [...this.records.values()]
        .filter((record) => record.publicationStatus === "published")
        .map(cloneRecord)
    );
  }

  saveJob(job: DevotionalPublicationJob): Promise<DevotionalPublicationJob> {
    this.jobs.set(job.id, cloneJob(job));
    return Promise.resolve(cloneJob(job));
  }

  saveRecord(record: DevotionalRecord): Promise<DevotionalRecord> {
    this.records.set(record.id, cloneRecord(record));
    return Promise.resolve(cloneRecord(record));
  }
}
