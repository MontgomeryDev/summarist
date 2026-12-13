
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function listenToSubscription(
  uid,
  onChange,
  onError
) {
  const subscriptionRef = doc(
    db,
    "subscriptions",
    uid
  );

  return onSnapshot(
    subscriptionRef,

    (snapshot) => {
      if (!snapshot.exists()) {
        onChange({
          plan: "basic",
          status: null,
          hasPreviousSubscription: false,
          hasBillingAccount: false,
        });

        return;
      }

      const subscription = snapshot.data();

      const hasAccess = [
        "active",
        "trialing",
      ].includes(subscription.status);

      const validPlan = [
        "premium",
        "premium-plus",
      ].includes(subscription.plan);

      onChange({
        plan:
          hasAccess && validPlan
            ? subscription.plan
            : "basic",

        status: subscription.status || null,

        hasPreviousSubscription:
          !!subscription.stripeSubscriptionId,

        hasBillingAccount:
          !!subscription.stripeCustomerId,
      });
    },

    onError
  );
}
