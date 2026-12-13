
"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "@/lib/firebase";

import {
  listenToSubscription,
} from "@/services/subscriptions";

import {
  setUser,
  setLoading,
  setSubscriptionDetails,
  setSubscriptionLoading,
  setSubscriptionError,
} from "@/redux/slices/authSlice";

const basicSubscription = {
  plan: "basic",
  status: null,
  hasPreviousSubscription: false,
  hasBillingAccount: false,
};

export default function AuthListener() {
  const dispatch = useDispatch();

  useEffect(() => {
    let unsubscribeSubscription = null;
    let generation = 0;

    const unsubscribeAuth = onAuthStateChanged(
      auth,

      (user) => {
        const currentGeneration = ++generation;

        if (unsubscribeSubscription) {
          unsubscribeSubscription();
          unsubscribeSubscription = null;
        }

        if (user) {
          dispatch(
            setUser({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
            })
          );

          dispatch(setSubscriptionLoading(true));
          dispatch(setSubscriptionError(false));

          unsubscribeSubscription =
            listenToSubscription(
              user.uid,

              (details) => {
                if (
                  currentGeneration !== generation
                ) {
                  return;
                }

                dispatch(
                  setSubscriptionDetails(details)
                );

                dispatch(
                  setSubscriptionLoading(false)
                );
              },

              (error) => {
                if (
                  currentGeneration !== generation
                ) {
                  return;
                }

                console.error(
                  "Subscription listener error:",
                  error
                );

                dispatch(
                  setSubscriptionDetails(
                    basicSubscription
                  )
                );

                dispatch(setSubscriptionError(true));

                dispatch(
                  setSubscriptionLoading(false)
                );
              }
            );
        } else {
          dispatch(setUser(null));

          dispatch(
            setSubscriptionDetails(
              basicSubscription
            )
          );

          dispatch(
            setSubscriptionLoading(false)
          );
        }

        dispatch(setLoading(false));
      },

      (error) => {
        generation++;

        if (unsubscribeSubscription) {
          unsubscribeSubscription();
          unsubscribeSubscription = null;
        }

        console.error("Auth listener error:", error);

        dispatch(setUser(null));

        dispatch(
          setSubscriptionDetails(
            basicSubscription
          )
        );

        dispatch(setSubscriptionError(true));
        dispatch(setSubscriptionLoading(false));
        dispatch(setLoading(false));
      }
    );

    return () => {
      generation++;

      unsubscribeAuth();

      if (unsubscribeSubscription) {
        unsubscribeSubscription();
      }
    };
  }, [dispatch]);

  return null;
}
