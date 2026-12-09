"use client";

import { useState, useEffect } from "react";
import { getBooks } from "@/services/books";
import SelectedBook from "@/components/books/SelectedBook";
import BookSection from "@/components/books/BookSection";
import ForYouSkeleton from "@/components/books/ForYouSkeleton";

export default function ForYou() {
  const [selected, setSelected] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [suggested, setSuggested] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBooks() {
      try {
        const [
          selectedData,
          recommendedData,
          suggestedData,
        ] = await Promise.all([
          getBooks("selected"),
          getBooks("recommended"),
          getBooks("suggested"),
        ]);

        setSelected(
          Array.isArray(selectedData)
            ? selectedData[0]
            : selectedData
        );
        setRecommended(recommendedData);
        setSuggested(suggestedData);
      } catch (err) {
        console.error("Failed to fetch books:", err);
        setError("Unable to load books. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  if (loading) {
  return <ForYouSkeleton />;
}

  if (error) {
    return <div role="alert">{error}</div>;
  }

  return (
    <div className="for-you">
      <SelectedBook book={selected} />

      <BookSection
        title="Recommended for you"
        subtitle="We think you'll like these"
        books={recommended}
      />

      <BookSection
        title="Suggested Books"
        subtitle="Browse those books"
        books={suggested}
      />
    </div>
  );
}