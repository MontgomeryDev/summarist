"use client";

import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";

import { openModal } from "@/redux/slices/authSlice";
import Skeleton from "@/components/ui/Skeleton";

export default function SettingsPage() {
  const dispatch = useDispatch();

  const { user, loading, subscription } = useSelector(
    (state) => state.auth
  );

  const planNames = {
    basic: "Basic",
    premium: "Premium",
    "premium-plus": "Premium Plus",
  };

  return (
    <section className="settings">
      <h1 className="settings__title">Settings</h1>

      {loading ? (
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

            {subscription === "basic" && (
              <Link
                href="/choose-plan"
                className="settings__btn"
              >
                Upgrade to Premium
              </Link>
            )}
          </div>

          <div className="settings__section">
            <h2 className="settings__subtitle">Email</h2>

            <p className="settings__text">
              {user.email}
            </p>
          </div>
        </>
      )}
    </section>
  );
}