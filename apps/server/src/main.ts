import * as PrismaClientPackage from "@prisma/client";

import { readServerEnvironment } from "./environment.js";
import { loadServerEnvFile } from "./load-env.js";
import { createHttpServer } from "./http/app.js";
import { FirebaseMobilePublisher } from "./publication/firebase-publisher.js";
import { NoopMobilePublisher } from "./publication/noop-publisher.js";
import { LocalDevotionalStore } from "./repository/local-store.js";
import { PrismaDevotionalStore } from "./repository/prisma-store.js";
import { DevotionalCatalogService } from "./services/devotional-catalog-service.js";

loadServerEnvFile();

const environment = readServerEnvironment();

const prismaClient =
  environment.serverStorageMode === "prisma"
    ? new PrismaClientPackage.PrismaClient()
    : null;
const store =
  prismaClient === null ? new LocalDevotionalStore() : new PrismaDevotionalStore(prismaClient);
const publisher =
  environment.mobilePublicationMode === "firebase" &&
  environment.firebaseProjectId !== undefined &&
  environment.firebaseClientEmail !== undefined &&
  environment.firebasePrivateKey !== undefined
    ? new FirebaseMobilePublisher({
        clientEmail: environment.firebaseClientEmail,
        privateKey: environment.firebasePrivateKey,
        projectId: environment.firebaseProjectId
      })
    : new NoopMobilePublisher();
const service = new DevotionalCatalogService(store, store, publisher);

if (environment.autoSeed) {
  await service.ensureSeeded(new Date());
}

const server = createHttpServer(service);

server.listen(environment.port, () => {
  process.stdout.write(
    `Devotional server listening on http://127.0.0.1:${String(environment.port)}\n`
  );
});
