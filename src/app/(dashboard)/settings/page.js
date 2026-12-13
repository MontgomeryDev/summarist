
"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import { openModal } from "@/redux/slices/authSlice";
import Skeleton from "@/components/ui/Skeleton";
import { auth } from "@/lib/firebase";

export default function SettingsPage() {
  const dispatch = useDispatch();

  const [portalLoading, setPortalLoading] = useState(false);
  const [portalError, setPortalError] = useState("");

  const {
  user,
  loading,
  subscription,
  subscriptionLoading,
  hasBillingAccount,
  subscriptionStatus,
  subscriptionError,
} = useSelector((state) => state.auth);

  const planNames = {
    basic: "Basic",
    premium: "Premium",
    "premium-plus": "Premium Plus",
  };

  const hasSubscription =
    subscription === "premium" ||
    subscription === "premium-plus";

    const isGuest =
  !!user?.email &&
  user.email.toLowerCase() ===
    process.env.NEXT_PUBLIC_GUEST_EMAIL?.toLowerCase();

const canManageBilling =
  !!user &&
  !isGuest &&
  hasBillingAccount &&
  !subscriptionError;

const needsBillingAttention = [
  "past_due",
  "unpaid",
  "incomplete",
  "paused",
].includes(subscriptionStatus);

  async function handleManageSubscription() {
    if (
  loading ||
  subscriptionLoading ||
  portalLoading ||
  !canManageBilling
) {
  return;
}

    try {
      setPortalLoading(true);
      setPortalError("");

      const token = await auth.currentUser.getIdToken();

      const response = await fetch("/api/portal", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      if (!data.url) {
        throw new Error("Billing portal URL not received.");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error(error);

      setPortalError(
        error.message || "Unable to open billing portal."
      );
    } finally {
      setPortalLoading(false);
    }
  }

  return (
    <section className="settings">
      <h1 className="settings__title">Settings</h1>

      {loading || subscriptionLoading ? (
        <div className="settings__skeleton">
          <Skeleton width="160px" height="24px" />
          <Skeleton width="100px" height="20px" />
          <Skeleton width="140px" height="40px" />
          <Skeleton width="100%" height="1px" />
          <Skeleton width="100px" height="24px" />
          <Skeleton width="220px" height="20px" />
        </div>
      ) : !user ? (
        <div className="settings__logged-out">
          <h2 className="settings__logged-out--title">
            Log in to your account to see your details.
          </h2>

          <button
            className="settings__btn"
            onClick={() => dispatch(openModal("login"))}
          >
            Login
          </button>
        </div>
      ) : (
        <>
          <div className="settings__section">
            <h2 className="settings__subtitle">
              Your Subscription plan
            </h2>

            <p className="settings__text">
              {planNames[subscription] || "Basic"}
            </p>

            {subscription === "basic" &&
              !needsBillingAttention &&
              !subscriptionError && (
                <Link
                  href="/choose-plan"
                  className="settings__btn"
                >
                  Upgrade to Premium
                </Link>
              )}

            {canManageBilling && (
              <button
                type="button"
                className={
                  hasSubscription || needsBillingAttention
                    ? "settings__manage--btn"
                    : "settings__manage--btn settings__manage--secondary"
                }
                onClick={handleManageSubscription}
                disabled={
                  portalLoading || subscriptionLoading
                }
              >
                {portalLoading
                  ? "Opening billing portal..."
                  : needsBillingAttention
                    ? "Resolve Billing Issue"
                    : hasSubscription
                      ? "Manage Subscription"
                      : "Manage Billing"}
              </button>
            )}
            {needsBillingAttention && (
              <p
                className="settings__billing--notice"
                role="alert"
              >
                Your subscription requires attention.
                Please review your billing account.
              </p>
            )}

            {subscriptionError && (
              <p
                className="settings__portal--error"
                role="alert"
              >
                Unable to verify your subscription details.
                Please refresh the page and try again.
              </p>
            )}

            {portalError && (
              <p
                className="settings__portal--error"
                role="alert"
              >
                {portalError}
              </p>
            )}
          </div>

          
<div className="settings__section">
  <h2 className="settings__subtitle">
    Your Subscription plan
  </h2>

  <p className="settings__text">
    {planNames[subscription] || "Basic"}
  </p>

  {subscription === "basic" &&
    !needsBillingAttention &&
    !subscriptionError && (
      <Link
        href="/choose-plan"
        className="settings__btn"
      >
        Upgrade to Premium
      </Link>
    )}

  {canManageBilling && (
    <button
      type="button"
      className={
        hasSubscription || needsBillingAttention
          ? "settings__manage--btn"
          : "settings__manage--btn settings__manage--secondary"
      }
      onClick={handleManageSubscription}
      disabled={
        portalLoading || subscriptionLoading
      }
    >
      {portalLoading
        ? "Opening billing portal..."
        : needsBillingAttention
          ? "Resolve Billing Issue"
          : hasSubscription
            ? "Manage Subscription"
            : "Manage Billing"}
    </button>
  )}

  {needsBillingAttention && (
    <p
      className="settings__billing--notice"
      role="alert"
    >
      Your subscription requires attention.
      Please review your billing account.
    </p>
  )}

  {subscriptionError && (
    <p
      className="settings__portal--error"
      role="alert"
    >
      Unable to verify your subscription details.
      Please refresh the page and try again.
    </p>
  )}

  {portalError && (
    <p
      className="settings__portal--error"
      role="alert"
    >
      {portalError}
    </p>
  )}
</div>

        </>
      )}
    </section>
  );
}
