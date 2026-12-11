import Link from "next/link";
import { BsFillPlayCircleFill } from "react-icons/bs";
import BookDuration from "@/components/books/BookDuration";

export default function SelectedBook({ book }) {
  if (!book) return null;

  return (
    <section className="selected">
      <h2 className="for-you__title">
        Selected just for you
      </h2>

      <Link
        href={`/book/${book.id}`}
        className="selected__book"
      >
        <div className="selected__description">
          {book.subTitle}
        </div>

        <div className="selected__line" />

        <div className="selected__content">
          <figure className="selected__image--wrapper">
            <img
              className="selected__image"
              src={book.imageLink}
              alt={book.title}
            />
          </figure>

          <div className="selected__details">
            <div className="selected__title">
              {book.title}
            </div>

            <div className="selected__author">
              {book.author}
            </div>

            <div className="selected__duration">
              <BsFillPlayCircleFill />
              <span>Listen</span>
              <BookDuration
                audioLink={book.audioLink}
                showIcon={false}
              />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}