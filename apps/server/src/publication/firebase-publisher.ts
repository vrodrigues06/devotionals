import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import type { MobileDevotionalDocument } from "@devotional/core";

import type { MobileDevotionalPublisher } from "./contracts.js";

export type FirebasePublisherConfig = {
  clientEmail: string;
  privateKey: string;
  projectId: string;
};

const getFirebaseApp = (config: FirebasePublisherConfig) => {
  const existingApp = getApps()[0];

  if (existingApp !== undefined) {
    return existingApp;
  }

  return initializeApp({
    credential: cert({
      clientEmail: config.clientEmail,
      privateKey: config.privateKey.replace(/\\n/g, "\n"),
      projectId: config.projectId
    })
  });
};

export class FirebaseMobilePublisher implements MobileDevotionalPublisher {
  constructor(private readonly config: FirebasePublisherConfig) {}

  async publish(document: MobileDevotionalDocument): Promise<void> {
    const firestore = getFirestore(getFirebaseApp(this.config));

    await firestore.collection("devotionals").doc(document.publicId).set(document);
  }

  async remove(publicId: string): Promise<void> {
    const firestore = getFirestore(getFirebaseApp(this.config));

    await firestore.collection("devotionals").doc(publicId).delete();
  }
}
