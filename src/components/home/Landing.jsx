"use client";

import { useDispatch } from "react-redux";
import { openModal } from "@/redux/slices/authSlice";

export default function Landing() {
  const dispatch = useDispatch();
  return (
    <section id="landing">
      <div className="container">
        <div className="row">
          <div className="landing__wrapper">
            <div className="landing__content">
              <div className="landing__content__title">
                Gain more knowledge
                <br className="remove--tablet" />
                in less time
              </div>

              <div className="landing__content__subtitle">
                Great summaries for busy people,
                <br className="remove--tablet" />
                individuals who barely have time to read,
                <br className="remove--tablet" />
                and even people who don’t like to read.
              </div>

              <button
                className="btn home__cta"
                onClick={() => dispatch(openModal("login"))}
              >
                Login
              </button>
            </div>

            <figure className="landing__image--mask">
              <img
                src="/assets/landing.png"
                alt="Summarist landing illustration"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}