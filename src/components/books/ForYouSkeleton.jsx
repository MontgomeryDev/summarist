import Skeleton from "@/components/ui/Skeleton";

function BookCardSkeleton() {
  return (
    <div className="book-card">
      <div className="book-card__image--wrapper">
        <Skeleton height="100%" />
      </div>

      <Skeleton height="18px" />
      <Skeleton width="70%" height="14px" />
      <Skeleton height="14px" />
      <Skeleton width="80%" height="14px" />
      <Skeleton width="40%" height="16px" />
    </div>
  );
}

function BookSectionSkeleton({ title, subtitle }) {
  return (
    <section className="book-section">
      <h2 className="for-you__title">{title}</h2>

      <div className="for-you__subtitle">
        {subtitle}
      </div>

      <div className="book-section__wrapper">
        {Array.from({ length: 5 }, (_, index) => (
          <BookCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}

export default function ForYouSkeleton() {
  return (
    <div className="for-you" aria-busy="true">
      <section className="selected">
        <h2 className="for-you__title">
          Selected just for you
        </h2>

        <div className="selected__book">
          <div className="selected__description">
            <Skeleton height="14px" />
            <Skeleton height="14px" />
            <Skeleton width="70%" height="14px" />
          </div>

          <div className="selected__line" />

          <div className="selected__content">
            <div className="selected__image--wrapper">
              <Skeleton height="100%" />
            </div>

            <div className="selected__details">
              <Skeleton height="18px" />
              <Skeleton width="70%" height="14px" />
              <Skeleton
                width="36px"
                height="36px"
                borderRadius="50%"
              />
            </div>
          </div>
        </div>
      </section>

      <BookSectionSkeleton
        title="Recommended for you"
        subtitle="We think you'll like these"
      />

      <BookSectionSkeleton
        title="Suggested Books"
        subtitle="Browse those books"
      />
    </div>
  );
}