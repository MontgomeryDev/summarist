
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import AudioPlayer from "@/components/player/AudioPlayer";
import { getBook } from "@/services/books";
import { openModal } from "@/redux/slices/authSlice";
import Skeleton from "@/components/ui/Skeleton";

export default function PlayerPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const {
    user,
    loading: authLoading,
    subscription,
    subscriptionLoading,
  } = useSelector((state) => state.auth);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const hasSubscription =
    subscription === "premium" ||
    subscription === "premium-plus";

  useEffect(() => {
    if (authLoading || !user || !id) return;

    let cancelled = false;

    async function fetchBook() {
      try {
        setLoading(true);
        setError("");
        setBook(null);

        const data = await getBook(id);

        if (cancelled) return;

        const currentBook = Array.isArray(data)
          ? data[0]
          : data;

        if (!currentBook) {
          setError("Book not found.");
          return;
        }

        setBook(currentBook);
      } catch (err) {
        if (!cancelled) {
          setError("Unable to load this book.");
          console.error(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => {
      cancelled = true;
    };
  }, [id, user, authLoading]);

  useEffect(() => {
    if (authLoading || subscriptionLoading) return;

    if (!user) {
      dispatch(openModal("login"));
      router.replace("/for-you");
      return;
    }

    if (book?.subscriptionRequired && !hasSubscription) {
      router.replace("/choose-plan");
    }
  }, [
    user,
    authLoading,
    subscriptionLoading,
    book,
    hasSubscription,
    router,
    dispatch,
  ]);

  if (
    authLoading ||
    subscriptionLoading ||
    !user ||
    loading
  ) {
    return (
      <div className="player__skeleton">
        <Skeleton width="60%" height="32px" />

        {Array.from({ length: 15 }).map((_, index) => (
          <Skeleton
            key={index}
            width={index % 4 === 0 ? "80%" : "100%"}
            height="16px"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="player__error">{error}</div>;
  }

  if (!book) return null;

  if (book.subscriptionRequired && !hasSubscription) {
    return null;
  }

  return (
    <section className="player">
      <div className="player__content">
        <h1 className="player__title">
          {book.title}
        </h1>

        <div className="player__summary">
          {book.summary}
        </div>
      </div>

      <AudioPlayer key={book.id} book={book} />
    </section>
  );
}
