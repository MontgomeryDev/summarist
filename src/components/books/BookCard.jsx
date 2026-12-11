import Link from "next/link";
import { AiOutlineStar } from "react-icons/ai";
import BookDuration from "@/components/books/BookDuration";

export default function BookCard({ book }) {
  return (
    <Link
      href={`/book/${book.id}`}
      className="book-card"
    >
      {book.subscriptionRequired && (
        <div className="book-card__pill">
          Premium
        </div>
      )}

      <figure className="book-card__image--wrapper">
        <img
          className="book-card__image"
          src={book.imageLink}
          alt={book.title}
          loading="lazy"
        />
      </figure>

      <div className="book-card__title">
        {book.title}
      </div>

      <div className="book-card__author">
        {book.author}
      </div>

      <div className="book-card__subtitle">
        {book.subTitle}
      </div>

      <div className="book-card__details">
        <div className="book-card__rating">
          <AiOutlineStar />
          <span>{book.averageRating}</span>
          <BookDuration audioLink={book.audioLink} showIcon={false}/>
        </div>
      </div>
    </Link>
  );
}