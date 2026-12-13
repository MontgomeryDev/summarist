"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getBook } from "@/services/books";
import BookDetailsSkeleton from "@/components/books/BookDetailsSkeleton";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { openModal } from "@/redux/slices/authSlice";
import BookDuration from "@/components/books/BookDuration";

import {
  AiOutlineStar,
  AiOutlineClockCircle,
  AiOutlineBulb,
  AiOutlineBook,
} from "react-icons/ai";

import { BsHeadphones, BsMic } from "react-icons/bs";

export default function BookPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();

  const {
  user,
  loading: authLoading,
  subscription,
  subscriptionLoading,
  } = useSelector((state) => state.auth);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchBook() {
      try {
        setLoading(true);
        setError("");

        const data = await getBook(id);

        console.log("Book API response:", data);

        if (!cancelled) {
          setBook(Array.isArray(data) ? data[0] : data);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to fetch book:", err);
          setError("Unable to load this book.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (id) {
      fetchBook();
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return <BookDetailsSkeleton />;
  }

  if (error) {
    return <div role="alert">{error}</div>;
  }

  if (!book) {
    return <div>Book not found.</div>;
  }

function handleBookAccess() {
  if (authLoading || subscriptionLoading || !book) {
    return;
  }

  if (!user) {
    dispatch(openModal("login"));
    return;
  }

  const hasSubscription =
    subscription === "premium" ||
    subscription === "premium-plus";

  if (book.subscriptionRequired && !hasSubscription) {
    router.push("/choose-plan");
    return;
  }

  router.push(`/player/${book.id}`);
}

  return (
    <div className="book-page">
      <div className="book-page__top">
        <div className="book-page__content">
          <h1 className="book-page__title">
            {book.title}
          </h1>

          <div className="book-page__author">
            {book.author}
          </div>

          <div className="book-page__subtitle">
            {book.subTitle}
          </div>

          <div className="book-page__details">
            <div className="book-page__detail">
              <AiOutlineStar />
              <span>
                {book.averageRating} ({book.totalRating})
              </span>
            </div>

            <div className="book-page__detail">
              <AiOutlineClockCircle />
              <BookDuration audioLink={book.audioLink} />
            </div>

            <div className="book-page__detail">
              <BsMic />
              <span>{book.type}</span>
            </div>

            <div className="book-page__detail">
              <AiOutlineBulb />
              <span>{book.keyIdeas} Key ideas</span>
            </div>
          </div>

          <div className="book-page__buttons">
            <button className="book-page__btn"
              onClick={handleBookAccess}
              disabled={authLoading || subscriptionLoading}>
              <AiOutlineBook />
              <span>Read</span>
            </button>

            <button className="book-page__btn"
              onClick={handleBookAccess}
              disabled={authLoading || subscriptionLoading}>
              <BsHeadphones />
              <span>Listen</span>
            </button>
          </div>

          <h2 className="book-page__heading">
            What's it about?
          </h2>

          <div className="book-page__tags">
            {book.tags?.map((tag, index) => (
              <div
                className="book-page__tag"
                key={index}
              >
                {tag}
              </div>
            ))}
          </div>

          <p className="book-page__description">
            {book.bookDescription}
          </p>

          <h2 className="book-page__heading">
            About the author
          </h2>

          <p className="book-page__description">
            {book.authorDescription}
          </p>
        </div>

        <figure className="book-page__image--wrapper">
          <img
            className="book-page__image"
            src={book.imageLink}
            alt={book.title}
          />
        </figure>
      </div>
    </div>
  );
}