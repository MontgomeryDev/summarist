
import "server-only";
import { adminDb } from "@/lib/firebaseAdmin";
import { FieldValue } from "firebase-admin/firestore";

export async function syncSubscription(subscription) {
  const uid = subscription.metadata?.firebaseUID;

  if (!uid) {
    console.log("Skipping subscription without Firebase UID");
    return;
  }

  const priceId = subscription.items.data[0]?.price.id;

  let plan;

  if (priceId === process.env.STRIPE_MONTHLY_PRICE_ID) {
    plan = "premium";
  } else if (
    priceId === process.env.STRIPE_YEARLY_PRICE_ID
  ) {
    plan = "premium-plus";
  } else {
    console.log("Skipping unrecognized subscription price");
    return;
  }

  const hasAccess = ["active", "trialing"].includes(
    subscription.status
  );

  const cancellationScheduled =
    hasAccess &&
    (
      subscription.cancel_at_period_end === true ||
      subscription.cancel_at != null
    );

  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer.id;

  const subscriptionRef = adminDb
    .collection("subscriptions")
    .doc(uid);

  await adminDb.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(subscriptionRef);
    const existing = snapshot.data();

    if (
      existing &&
      existing.stripeSubscriptionId !== subscription.id &&
      ["active", "trialing"].includes(existing.status)
    ) {
      return;
    }

    transaction.set(
      subscriptionRef,
      {
        plan: hasAccess ? plan : "basic",
        status: subscription.status,
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscription.id,
        priceId,

        cancelAtPeriodEnd:
          subscription.cancel_at_period_end === true,

        cancellationScheduled,

        cancelAt: subscription.cancel_at ?? null,

        canceledAt: subscription.canceled_at ?? null,

        endedAt: subscription.ended_at ?? null,

        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );
  });
}
