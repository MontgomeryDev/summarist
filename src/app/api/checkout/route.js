
import { NextResponse } from "next/server";

import stripe from "@/lib/stripe";
import { verifyAuth } from "@/lib/verifyAuth";
import { adminDb } from "@/lib/firebaseAdmin";

import {
  reserveCheckout,
  saveCheckoutSession,
  releaseCheckout,
} from "@/lib/checkoutLock";

export const runtime = "nodejs";

export async function POST(request) {
  let user;

  try {
    user = await verifyAuth(request);
  } catch {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const guestEmail = process.env.GUEST_EMAIL;

  if (!guestEmail) {
    return NextResponse.json(
      { error: "Checkout is currently unavailable." },
      { status: 500 }
    );
  }

  if (
    user.email?.toLowerCase() === guestEmail.toLowerCase()
  ) {
    return NextResponse.json(
      {
        error:
          "Please create your own account to purchase a subscription.",
      },
      { status: 403 }
    );
  }

  try {
    const { plan } = await request.json();

    if (plan !== "monthly" && plan !== "yearly") {
      return NextResponse.json(
        { error: "Invalid subscription plan" },
        { status: 400 }
      );
    }

    const isYearly = plan === "yearly";

    const priceId = isYearly
      ? process.env.STRIPE_YEARLY_PRICE_ID
      : process.env.STRIPE_MONTHLY_PRICE_ID;

    const subscriptionRef = adminDb
      .collection("subscriptions")
      .doc(user.uid);

    const subscriptionDoc = await subscriptionRef.get();

    const existingSubscription = subscriptionDoc.data();

    const blockedStatuses = [
      "active",
      "trialing",
      "past_due",
      "unpaid",
      "incomplete",
      "paused",
    ];

    if (
      existingSubscription &&
      blockedStatuses.includes(existingSubscription.status)
    ) {
      return NextResponse.json(
        { error: "You already have a subscription." },
        { status: 409 }
      );
    }

    const eligibleForTrial =
      isYearly &&
      !existingSubscription?.stripeSubscriptionId;

    // Reserve one Checkout attempt per user
    let reservation = await reserveCheckout(user.uid, plan);

    // Handle an existing reservation
    if (!reservation.reserved) {
      const existingLock = reservation.lock;

      if (!existingLock.sessionId) {
  const reservationAge =
    Date.now() - existingLock.createdAt;

  const recoveryThreshold = 2 * 60 * 1000;

  if (reservationAge > recoveryThreshold) {
    console.error("Checkout reservation needs recovery:", {
      uid: user.uid,
      attemptId: existingLock.attemptId,
    });

    return NextResponse.json(
      {
        error:
          "Your previous checkout could not be confirmed. Please contact support before trying again.",
      },
      { status: 409 }
    );
  }

  return NextResponse.json(
    {
      error:
        "A checkout request is already being processed. Please try again shortly.",
    },
    { status: 409 }
  );
}

      const existingSession =
        await stripe.checkout.sessions.retrieve(
          existingLock.sessionId
        );

if (existingSession.status === "open") {
  if (existingLock.plan === plan) {
    return NextResponse.json({
      url: existingSession.url,
    });
  }

  // Expire the previous Checkout session
  try {
    const expiredSession =
      await stripe.checkout.sessions.expire(
        existingSession.id
      );

    if (expiredSession.status !== "expired") {
      throw new Error("Session was not expired.");
    }
    } catch (error) {
      console.error("Checkout expiration error:", error);

      return NextResponse.json(
        {
          error:
            "Unable to switch plans. Please check your previous checkout and try again.",
        },
        { status: 409 }
      );
    }
  }

      if (existingSession.status === "complete") {
        const latestDoc = await subscriptionRef.get();
        const latest = latestDoc.data();

        const sessionSubscriptionId =
          typeof existingSession.subscription === "string"
            ? existingSession.subscription
            : existingSession.subscription?.id;

        const previousSubscriptionEnded =
          !!sessionSubscriptionId &&
          latest?.stripeSubscriptionId ===
            sessionSubscriptionId &&
          ["canceled", "incomplete_expired"].includes(
            latest.status
          );

        if (!previousSubscriptionEnded) {
          return NextResponse.json(
            {
              error:
                "Your previous checkout has completed. Please check Settings.",
            },
            { status: 409 }
          );
        }
      } else if (
        existingSession.status !== "expired" &&
        existingSession.status !== "open") {
        return NextResponse.json(
          { error: "Checkout is currently unavailable." },
          { status: 409 }
        );
      }

      // Release an expired or ended attempt
      await releaseCheckout(
        user.uid,
        existingLock.attemptId
      );

      // Reserve a new attempt
      reservation = await reserveCheckout(user.uid, plan);

      if (!reservation.reserved) {
        return NextResponse.json(
          { error: "Another checkout is being processed." },
          { status: 409 }
        );
      }
    }

    const { attemptId } = reservation.lock;

    // Create Checkout with a Stripe idempotency key
    const session = await stripe.checkout.sessions.create(
      {
        mode: "subscription",

        allowed_payment_method_types: ["card"],

        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],

        client_reference_id: user.uid,

        ...(existingSubscription?.stripeCustomerId
          ? {
              customer: existingSubscription.stripeCustomerId,
            }
          : {
              customer_email: user.email,
            }),

        metadata: {
          firebaseUID: user.uid,
          plan,
          attemptId,
        },

        subscription_data: {
          metadata: {
            firebaseUID: user.uid,
            plan,
            attemptId,
          },

          ...(eligibleForTrial
            ? { trial_period_days: 7 }
            : {}),
        },

        success_url:
          `${process.env.APP_URL}/checkout-success` +
          "?session_id={CHECKOUT_SESSION_ID}",

        cancel_url:
          `${process.env.APP_URL}/choose-plan?canceled=true`,
      },
      {
        idempotencyKey: `checkout-${attemptId}`,
      }
    );

    const saved = await saveCheckoutSession(
      user.uid,
      attemptId,
      session.id
    );

    if (!saved) {
      throw new Error("Checkout reservation could not be saved.");
    }

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Checkout error:", error);

    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 500 }
    );
  }
}
