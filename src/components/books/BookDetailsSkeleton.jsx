import Skeleton from "@/components/ui/Skeleton";

export default function BookDetailsSkeleton() {
  return (
    <div className="book-page" aria-busy="true">
      <div className="book-page__top">
        <div className="book-page__content">
          <div className="book-details__skeleton--text">
            <Skeleton width="80%" height="32px" />
            <Skeleton width="40%" height="18px" />
            <Skeleton height="20px" />
            <Skeleton width="70%" height="20px" />
          </div>

          <div className="book-page__details">
            {Array.from({ length: 4 }, (_, index) => (
              <div className="book-page__detail" key={index}>
                <Skeleton width="24px" height="24px" />
                <Skeleton width="65%" height="16px" />
              </div>
            ))}
          </div>

          <div className="book-page__buttons">
            <Skeleton width="45%" height="48px" />
            <Skeleton width="45%" height="48px" />
          </div>

          <h2 className="book-page__heading">
            What's it about?
          </h2>

          <div className="book-page__tags">
            <Skeleton width="100px" height="40px" />
            <Skeleton width="120px" height="40px" />
          </div>

          <div className="book-details__skeleton--paragraph">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton
                key={index}
                width={index === 5 ? "65%" : "100%"}
                height="16px"
              />
            ))}
          </div>

          <h2 className="book-page__heading">
            About the author
          </h2>

          <div className="book-details__skeleton--paragraph">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton
                key={index}
                width={index === 3 ? "70%" : "100%"}
                height="16px"
              />
            ))}
          </div>
        </div>

        <div className="book-page__image--wrapper">
          <Skeleton height="100%" />
        </div>
      </div>
    </div>
  );
}