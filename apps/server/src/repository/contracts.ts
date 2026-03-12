import type { DevotionalPublicationJob, DevotionalRecord } from "@devotional/core";

export type DevotionalStore = {
  countRecords(): Promise<number>;
  getRecord(id: string): Promise<DevotionalRecord | null>;
  listPublishedRecords(): Promise<readonly DevotionalRecord[]>;
  saveRecord(record: DevotionalRecord): Promise<DevotionalRecord>;
};

export type PublicationJobStore = {
  enqueue(job: DevotionalPublicationJob): Promise<DevotionalPublicationJob>;
  getJob(id: string): Promise<DevotionalPublicationJob | null>;
  listPending(): Promise<readonly DevotionalPublicationJob[]>;
  saveJob(job: DevotionalPublicationJob): Promise<DevotionalPublicationJob>;
};
