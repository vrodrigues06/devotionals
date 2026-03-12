import * as PrismaClientPackage from "@prisma/client";
import type { DevotionalPublicationJob, DevotionalRecord } from "@devotional/core";

import type { DevotionalStore, PublicationJobStore } from "./contracts.js";

const prismaDate = (value: string | undefined): Date | null =>
  value === undefined ? null : new Date(value);

const mapDevotionalRecord = (record: {
  id: string;
  publicId: string;
  slug: string;
  title: string;
  verse: string;
  reference: string;
  reflection: string;
  selectionMode: string;
  rotationIndex: number | null;
  date: string | null;
  publicationStatus: string;
  version: number;
  checksum: string;
  publishedAt: Date | null;
  lastSyncedAt: Date | null;
  lastSyncError: string | null;
  createdAt: Date;
  updatedAt: Date;
}): DevotionalRecord => ({
  id: record.id,
  publicId: record.publicId,
  slug: record.slug,
  title: record.title,
  verse: record.verse,
  reference: record.reference,
  reflection: record.reflection,
  selectionMode: record.selectionMode === "date" ? "date" : "rotation",
  ...(record.rotationIndex !== null ? { rotationIndex: record.rotationIndex } : {}),
  ...(record.date !== null ? { date: record.date } : {}),
  publicationStatus:
    record.publicationStatus === "draft" ||
    record.publicationStatus === "publishing" ||
    record.publicationStatus === "published" ||
    record.publicationStatus === "archived" ||
    record.publicationStatus === "sync_failed"
      ? record.publicationStatus
      : "draft",
  version: record.version,
  checksum: record.checksum,
  ...(record.publishedAt !== null ? { publishedAt: record.publishedAt.toISOString() } : {}),
  ...(record.lastSyncedAt !== null ? { lastSyncedAt: record.lastSyncedAt.toISOString() } : {}),
  ...(record.lastSyncError !== null ? { lastSyncError: record.lastSyncError } : {}),
  createdAt: record.createdAt.toISOString(),
  updatedAt: record.updatedAt.toISOString()
});

const mapPublicationJob = (job: {
  id: string;
  devotionalId: string;
  publicId: string;
  target: string;
  payloadJson: string;
  status: string;
  retryCount: number;
  nextRetryAt: Date | null;
  lastError: string | null;
  createdAt: Date;
  updatedAt: Date;
  processedAt: Date | null;
}): DevotionalPublicationJob => ({
  id: job.id,
  devotionalId: job.devotionalId,
  publicId: job.publicId,
  target: "mobile",
  payloadJson: job.payloadJson,
  status:
    job.status === "pending" ||
    job.status === "processing" ||
    job.status === "processed" ||
    job.status === "failed"
      ? job.status
      : "pending",
  retryCount: job.retryCount,
  ...(job.nextRetryAt !== null ? { nextRetryAt: job.nextRetryAt.toISOString() } : {}),
  ...(job.lastError !== null ? { lastError: job.lastError } : {}),
  createdAt: job.createdAt.toISOString(),
  updatedAt: job.updatedAt.toISOString(),
  ...(job.processedAt !== null ? { processedAt: job.processedAt.toISOString() } : {})
});

export class PrismaDevotionalStore implements DevotionalStore, PublicationJobStore {
  constructor(private readonly prisma: InstanceType<typeof PrismaClientPackage.PrismaClient>) {}

  async countRecords(): Promise<number> {
    return this.prisma.devotional.count();
  }

  async enqueue(job: DevotionalPublicationJob): Promise<DevotionalPublicationJob> {
    const created = await this.prisma.devotionalPublicationJob.create({
      data: {
        id: job.id,
        devotionalId: job.devotionalId,
        publicId: job.publicId,
        target: job.target,
        payloadJson: job.payloadJson,
        status: job.status,
        retryCount: job.retryCount,
        nextRetryAt: prismaDate(job.nextRetryAt),
        lastError: job.lastError ?? null,
        createdAt: new Date(job.createdAt),
        updatedAt: new Date(job.updatedAt),
        processedAt: prismaDate(job.processedAt)
      }
    });

    return mapPublicationJob(created);
  }

  async getJob(id: string): Promise<DevotionalPublicationJob | null> {
    const job = await this.prisma.devotionalPublicationJob.findUnique({
      where: { id }
    });

    return job === null ? null : mapPublicationJob(job);
  }

  async getRecord(id: string): Promise<DevotionalRecord | null> {
    const record = await this.prisma.devotional.findUnique({
      where: { id }
    });

    return record === null ? null : mapDevotionalRecord(record);
  }

  async listPending(): Promise<readonly DevotionalPublicationJob[]> {
    const jobs = await this.prisma.devotionalPublicationJob.findMany({
      where: { status: "pending" },
      orderBy: { createdAt: "asc" }
    });

    return jobs.map(mapPublicationJob);
  }

  async listPublishedRecords(): Promise<readonly DevotionalRecord[]> {
    const records = await this.prisma.devotional.findMany({
      where: { publicationStatus: "published" },
      orderBy: [{ date: "asc" }, { rotationIndex: "asc" }, { id: "asc" }]
    });

    return records.map(mapDevotionalRecord);
  }

  async saveJob(job: DevotionalPublicationJob): Promise<DevotionalPublicationJob> {
    const saved = await this.prisma.devotionalPublicationJob.upsert({
      where: { id: job.id },
      update: {
        devotionalId: job.devotionalId,
        publicId: job.publicId,
        target: job.target,
        payloadJson: job.payloadJson,
        status: job.status,
        retryCount: job.retryCount,
        nextRetryAt: prismaDate(job.nextRetryAt),
        lastError: job.lastError ?? null,
        updatedAt: new Date(job.updatedAt),
        processedAt: prismaDate(job.processedAt)
      },
      create: {
        id: job.id,
        devotionalId: job.devotionalId,
        publicId: job.publicId,
        target: job.target,
        payloadJson: job.payloadJson,
        status: job.status,
        retryCount: job.retryCount,
        nextRetryAt: prismaDate(job.nextRetryAt),
        lastError: job.lastError ?? null,
        createdAt: new Date(job.createdAt),
        updatedAt: new Date(job.updatedAt),
        processedAt: prismaDate(job.processedAt)
      }
    });

    return mapPublicationJob(saved);
  }

  async saveRecord(record: DevotionalRecord): Promise<DevotionalRecord> {
    const saved = await this.prisma.devotional.upsert({
      where: { id: record.id },
      update: {
        publicId: record.publicId,
        slug: record.slug,
        title: record.title,
        verse: record.verse,
        reference: record.reference,
        reflection: record.reflection,
        selectionMode: record.selectionMode,
        rotationIndex: record.rotationIndex ?? null,
        date: record.date ?? null,
        publicationStatus: record.publicationStatus,
        version: record.version,
        checksum: record.checksum,
        publishedAt: prismaDate(record.publishedAt),
        lastSyncedAt: prismaDate(record.lastSyncedAt),
        lastSyncError: record.lastSyncError ?? null,
        updatedAt: new Date(record.updatedAt)
      },
      create: {
        id: record.id,
        publicId: record.publicId,
        slug: record.slug,
        title: record.title,
        verse: record.verse,
        reference: record.reference,
        reflection: record.reflection,
        selectionMode: record.selectionMode,
        rotationIndex: record.rotationIndex ?? null,
        date: record.date ?? null,
        publicationStatus: record.publicationStatus,
        version: record.version,
        checksum: record.checksum,
        publishedAt: prismaDate(record.publishedAt),
        lastSyncedAt: prismaDate(record.lastSyncedAt),
        lastSyncError: record.lastSyncError ?? null,
        createdAt: new Date(record.createdAt),
        updatedAt: new Date(record.updatedAt)
      }
    });

    return mapDevotionalRecord(saved);
  }
}
