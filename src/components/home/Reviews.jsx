"use client";

import { useDispatch } from "react-redux";
import { openModal } from "@/redux/slices/authSlice";
import { BsStarFill } from "react-icons/bs";

const reviews = [
  {
    name: "Hanna M.",
    body: (
      <>
        This app has been a <b>game-changer</b> for me! It's saved me so
        much time and effort in reading and comprehending books. Highly
        recommend it to all book lovers.
      </>
    ),
  },
  {
    name: "David B.",
    body: (
      <>
        I love this app! It provides{" "}
        <b>concise and accurate summaries</b> of books in a way that is
        easy to understand. It's also very user-friendly and intuitive.
      </>
    ),
  },
  {
    name: "Nathan S.",
    body: (
      <>
        This app is a great way to get the main takeaways from a book
        without having to read the entire thing.{" "}
        <b>The summaries are well-written and informative.</b>{" "}
        Definitely worth downloading.
      </>
    ),
  },
  {
    name: "Ryan R.",
    body: (
      <>
        If you're a busy person who{" "}
        <b>loves reading but doesn't have the time</b> to read every
        book in full, this app is for you! The summaries are thorough
        and provide a great overview of the book's content.
      </>
    ),
  },
];

function ReviewCard({ name, body }) {
  return (
    <div className="review">
      <div className="review__header">
        <div className="review__name">{name}</div>

        <div className="review__stars">
          {Array.from({ length: 5 }, (_, index) => (
            <BsStarFill key={index} />
          ))}
        </div>
      </div>

      <div className="review__body">{body}</div>
    </div>
  );
}

export default function Reviews() {
  const dispatch = useDispatch();
  return (
    <section id="reviews">
      <div className="row">
        <div className="container">
          <div className="section__title">
            What our members say
          </div>

          <div className="reviews__wrapper">
            {reviews.map((review) => (
              <ReviewCard
                key={review.name}
                name={review.name}
                body={review.body}
              />
            ))}
          </div>

          <div className="reviews__btn--wrapper">
            <button
              className="btn reviews__login--btn"
              onClick={() => dispatch(openModal("login"))}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}