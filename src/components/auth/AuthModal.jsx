"use client";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import {
  AiOutlineClose,
  AiOutlineUser,
  AiOutlineLoading3Quarters,
} from "react-icons/ai";

import {
  closeModal,
  setModalMode,
} from "@/redux/slices/authSlice";

import {
  loginUser,
  registerUser,
} from "@/services/auth";

import { getAuthErrorMessage } from "@/utils/authErrors";

export default function AuthModal() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { modalOpen, modalMode } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [guestLoading, setGuestLoading] = useState(false);

  const isRegister = modalMode === "register";

  function resetForm() {
    setEmail("");
    setPassword("");
    setError("");
  }

  function handleClose() {
    if (loading) return;

    resetForm();
    dispatch(closeModal());
  }

  function switchMode() {
    resetForm();

    dispatch(
      setModalMode(isRegister ? "login" : "register")
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (isRegister && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      if (isRegister) {
        await registerUser(email.trim(), password);
      } else {
        await loginUser(email.trim(), password);
      }

      resetForm();
      dispatch(closeModal());
      router.push("/for-you");

    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

async function handleGuestLogin() {
  if (loading) return;

  try {
    setLoading(true);
    setGuestLoading(true);
    setError("");

    await loginUser(
      process.env.NEXT_PUBLIC_GUEST_EMAIL,
      process.env.NEXT_PUBLIC_GUEST_PASSWORD
    );

    resetForm();
    dispatch(closeModal());
    router.push("/for-you");

  } catch (err) {
    console.error("Guest login failed:", err.code);
    setError(getAuthErrorMessage(err));

  } finally {
    setLoading(false);
    setGuestLoading(false);
  }
}

  useEffect(() => {
    if (!modalOpen) return;

    function handleEscape(e) {
      if (e.key === "Escape" && !loading) {
        setEmail("");
        setPassword("");
        setError("");
        dispatch(closeModal());
      }
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [modalOpen, loading, dispatch]);

  if (!modalOpen) return null;

  return (
    <div
      className="auth-modal__overlay"
      onClick={handleClose}
    >
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="auth-modal__close"
          onClick={handleClose}
          disabled={loading}
          aria-label="Close authentication modal"
        >
          <AiOutlineClose />
        </button>

        <h2
          className="auth-modal__title"
          id="auth-modal-title"
        >
          {isRegister
            ? "Sign up to Summarist"
            : "Log in to Summarist"}
        </h2>

        <button
            className="auth-modal__guest"
            onClick={handleGuestLogin}
            disabled={loading}
          >
            {guestLoading ? (
              <AiOutlineLoading3Quarters
                className="auth-modal__spinner"
                aria-label="Logging in as guest"
              />
            ) : (
              <>
                <AiOutlineUser />
                Login as a Guest
              </>
            )}
          </button>

        <div className="auth-modal__separator">
          <span />
          or
          <span />
        </div>

        <form
          className="auth-modal__form"
          onSubmit={handleSubmit}
          noValidate
        >
          <input
            className="auth-modal__input"
            type="email"
            placeholder="Email Address"
            aria-label="Email address"
            autoComplete="email"
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="auth-modal__input"
            type="password"
            placeholder="Password"
            aria-label="Password"
            autoComplete={
              isRegister
                ? "new-password"
                : "current-password"
            }
            value={password}
            disabled={loading}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div
              className="auth-modal__error"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            className="auth-modal__submit"
            type="submit"
            disabled={loading}
          >
            {loading && !guestLoading ? (
              <AiOutlineLoading3Quarters
                className="auth-modal__spinner"
                aria-label="Authenticating"
              />
            ) : isRegister ? (
              "Sign up"
            ) : (
              "Login"
            )}
          </button>
        </form>

        <button
          className="auth-modal__switch"
          onClick={switchMode}
          disabled={loading}
        >
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}
        </button>
      </div>
    </div>
  );
}