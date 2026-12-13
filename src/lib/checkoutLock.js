
import "server-only";

import { adminDb } from "@/lib/firebaseAdmin";
import { randomUUID } from "node:crypto";

export async function reserveCheckout(uid, plan) {
  const lockRef = adminDb
    .collection("checkoutLocks")
    .doc(uid);

  return adminDb.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(lockRef);

    if (snapshot.exists) {
      return {
        reserved: false,
        lock: snapshot.data(),
      };
    }

    const lock = {
      attemptId: randomUUID(),
      plan,
      sessionId: null,
      createdAt: Date.now(),
    };

    transaction.set(lockRef, lock);

    return {
      reserved: true,
      lock,
    };
  });
}

export async function saveCheckoutSession(
  uid,
  attemptId,
  sessionId
) {
  const lockRef = adminDb
    .collection("checkoutLocks")
    .doc(uid);

  return adminDb.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(lockRef);

    if (
      !snapshot.exists ||
      snapshot.data().attemptId !== attemptId
    ) {
      return false;
    }

    transaction.update(lockRef, {
      sessionId,
    });

    return true;
  });
}

export async function releaseCheckout(uid, attemptId) {
  const lockRef = adminDb
    .collection("checkoutLocks")
    .doc(uid);

  return adminDb.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(lockRef);

    if (
      snapshot.exists &&
      snapshot.data().attemptId === attemptId
    ) {
      transaction.delete(lockRef);
      return true;
    }

    return false;
  });
}
