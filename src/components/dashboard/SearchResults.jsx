import Link from "next/link";
import Skeleton from "@/components/ui/Skeleton";
import BookDuration from "@/components/books/BookDuration";

export default function SearchResults({
  results,
  loading,
  error,
  closeSearch,
}) {
  return (
    <div className="search-results">
      {loading ? (
        Array.from({ length: 4 }, (_, index) => (
          <div className="search-result" key={index}>
            <Skeleton width="70px" height="90px" />

            <div className="search-result__details">
              <Skeleton height="18px" />
              <Skeleton width="65%" height="14px" />
            </div>
          </div>
        ))
      ) : error ? (
        <div className="search-results__message" role="alert">
          {error}
        </div>
      ) : results.length === 0 ? (
        <div className="search-results__message">
          No books found.
        </div>
      ) : (
        results.map((book) => (
          <Link
            href={`/book/${book.id}`}
            className="search-result"
            key={book.id}
            onClick={closeSearch}
          >
            <figure className="search-result__image--wrapper">
              <img
                className="search-result__image"
                src={book.imageLink}
                alt={book.title}
              />
            </figure>

            <div className="search-result__details">
              <div className="search-result__title">
                {book.title}
              </div>

              <div className="search-result__author">
                {book.author}
                <BookDuration audioLink={book.audioLink} />
              </div>
            </div>
          </Link>
        ))
      )}
    </div>
  );
}