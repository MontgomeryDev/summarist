
import { NextResponse } from "next/server";

import stripe from "@/lib/stripe";
import { verifyAuth } from "@/lib/verifyAuth";
import { adminDb } from "@/lib/firebaseAdmin";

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
      {
        error: "Billing portal is currently unavailable.",
      },
      { status: 500 }
    );
  }

  if (
    user.email?.toLowerCase() ===
    guestEmail.toLowerCase()
  ) {
    return NextResponse.json(
      {
        error: "Guest accounts cannot access billing.",
      },
      { status: 403 }
    );
  }

  try {
    const subscriptionDoc = await adminDb
      .collection("subscriptions")
      .doc(user.uid)
      .get();

    const subscription = subscriptionDoc.data();

    if (!subscription?.stripeCustomerId) {
      return NextResponse.json(
        {
          error: "No billing account found.",
        },
        { status: 404 }
      );
    }

    const session =
      await stripe.billingPortal.sessions.create({
        customer: subscription.stripeCustomerId,

        return_url:
          `${process.env.APP_URL}/settings`,
      });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error("Customer Portal error:", error);

    return NextResponse.json(
      {
        error: "Unable to open the billing portal.",
      },
      { status: 500 }
    );
  }
}
