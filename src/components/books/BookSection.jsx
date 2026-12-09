import BookCard from "./BookCard";

export default function BookSection({
  title,
  subtitle,
  books,
}) {
  return (
    <section className="book-section">
      <h2 className="for-you__title">
        {title}
      </h2>

      <div className="for-you__subtitle">
        {subtitle}
      </div>

      <div className="book-section__wrapper">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
          />
        ))}
      </div>
    </section>
  );
}