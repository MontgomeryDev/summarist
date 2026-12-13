
"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";

import {
  AiOutlineBook,
  AiOutlineBulb,
  AiOutlineCustomerService,
  AiOutlineArrowLeft,
} from "react-icons/ai";

import { plans } from "@/constants/plans";
import { openModal } from "@/redux/slices/authSlice";
import { auth } from "@/lib/firebase";

import PlanCard from "@/components/subscription/PlanCard";
import PlanFAQ from "@/components/subscription/PlanFAQ";

export default function ChoosePlanPage() {
  const dispatch = useDispatch();

 const {
  user,
  loading,
  subscription,
  subscriptionLoading,
  hasPreviousSubscription,
  subscriptionError,
} = useSelector((state) => state.auth);

  const subscriptionDetails = useSelector(
  (state) => state.auth
);

console.log("Subscription details:", {
  subscription: subscriptionDetails.subscription,
  status: subscriptionDetails.subscriptionStatus,
  hasPreviousSubscription:
    subscriptionDetails.hasPreviousSubscription,
  hasBillingAccount:
    subscriptionDetails.hasBillingAccount,
  subscriptionError:
    subscriptionDetails.subscriptionError,
  });

  const [selectedPlan, setSelectedPlan] =
    useState("yearly");

  const [message, setMessage] = useState("");
  const [testing, setTesting] = useState(false);

  const isYearly = selectedPlan === "yearly";

  const hasSubscription =
    subscription === "premium" ||
    subscription === "premium-plus";

  const isGuest =
    !!user?.email &&
    user.email.toLowerCase() ===
      process.env.NEXT_PUBLIC_GUEST_EMAIL?.toLowerCase();

      const eligibleForTrial =
  !!user &&
  !isGuest &&
  !loading &&
  !subscriptionLoading &&
  !subscriptionError &&
  !hasSubscription &&
  !hasPreviousSubscription;

const showFreeTrial =
  isYearly && eligibleForTrial;

  async function handleCheckout() {
    setMessage("");

    if (
  loading ||
  subscriptionLoading ||
  testing ||
  subscriptionError
) {
  return;
}

    if (!user) {
      dispatch(openModal("login"));
      return;
    }

    if (isGuest) {
      setMessage(
        "Please log out of the guest account and create your own account to subscribe."
      );
      return;
    }

    if (hasSubscription) {
      setMessage("You already have a subscription.");
      return;
    }

    try {
      setTesting(true);

      const token =
        await auth.currentUser.getIdToken();

      const response = await fetch("/api/checkout", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          plan: selectedPlan,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      if (!data.url) {
        throw new Error("Checkout URL not received.");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error(error);

      setMessage(
        error.message || "Unable to start checkout."
      );
    } finally {
      setTesting(false);
    }
  }

  return (
    <main className="choose-plan">
      <section className="choose-plan__hero">
        <Link
          href="/for-you"
          className="choose-plan__back"
        >
          <AiOutlineArrowLeft />
          Back to For You
        </Link>

        <h1 className="choose-plan__title">
          Get unlimited access to all the amazing books
        </h1>

        <p className="choose-plan__subtitle">
          Read or listen to the key ideas from the
          world&apos;s best books.
        </p>

        <div className="choose-plan__features">
          <div className="choose-plan__feature">
            <AiOutlineBook />
            <h3>Unlimited books</h3>
            <p>Explore our collection of summaries</p>
          </div>

          <div className="choose-plan__feature">
            <AiOutlineBulb />
            <h3>Key insights</h3>
            <p>Learn something new every day</p>
          </div>

          <div className="choose-plan__feature">
            <AiOutlineCustomerService />
            <h3>Audio summaries</h3>
            <p>Listen anytime, anywhere</p>
          </div>
        </div>
      </section>

      <section className="choose-plan__content">
        <h2 className="choose-plan__heading">
          Choose the plan that fits you
        </h2>

        <div
          className="choose-plan__options"
          role="group"
          aria-label="Subscription plans"
        >
          {plans.map((plan) => (
  <PlanCard
    key={plan.id}
    plan={{
      ...plan,
      description:
        plan.id === "yearly"
          ? eligibleForTrial
            ? "7-day free trial included"
            : "Unlimited annual access"
          : plan.description,
    }}
    selected={selectedPlan === plan.id}
    onSelect={(id) => {
      setSelectedPlan(id);
      setMessage("");
    }}
  />
))}
        </div>

        <button
  type="button"
  className="choose-plan__button"
  onClick={handleCheckout}
  disabled={
    loading ||
    subscriptionLoading ||
    hasSubscription ||
    testing ||
    subscriptionError
  }
>
  {loading || subscriptionLoading
    ? "Loading..."
    : testing
      ? "Redirecting to checkout..."
      : subscriptionError
        ? "Checkout unavailable"
        : hasSubscription
          ? "Already subscribed"
          : isGuest
            ? "Create an account to subscribe"
            : showFreeTrial
              ? "Start your free 7-day trial"
              : "Subscribe now"}
</button>

        {message && (
          <p
            className="choose-plan__message"
            role="alert"
          >
            {message}
          </p>
        )}

        <p className="choose-plan__billing">
  {showFreeTrial
    ? "7 days free, then $59.99 per year unless canceled."
    : isYearly
      ? "$59.99 billed annually until canceled."
      : "$9.99 billed monthly until canceled."}
</p>

{!user && !loading && (
  <p className="choose-plan__billing">
    New subscribers may qualify for a 7-day
    free trial on the annual plan.
  </p>
)}

{subscriptionError && (
  <p
    className="choose-plan__message"
    role="alert"
  >
    Unable to verify your subscription details.
    Please refresh the page and try again.
  </p>
)}

        <PlanFAQ />
      </section>
    </main>
  );
}
