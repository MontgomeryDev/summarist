"use client";

import { useState } from "react";
import { AiOutlineDown } from "react-icons/ai";

const faqs = [
  {
    question: "How does the free trial work?",
    answer:
      "First-time subscribers who choose Premium Plus are eligible for a 7-day free trial. Returning subscribers are billed immediately when starting a new subscription.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes. You can cancel your subscription to prevent future renewals.",
  },
  {
    question: "What is included in my subscription?",
    answer:
      "Both Premium and Premium Plus give you unlimited access to our available book summaries and audio recordings.",
  },
  {
    question: "What is the difference between the plans?",
    answer:
      "Premium is billed monthly. Premium Plus is billed annually at a discounted rate and includes a seven-day free trial for eligible users.",
  },
  {
    question: "Can I listen to books on my phone?",
    answer:
      "Yes. Summarist works on desktop, tablet, and mobile devices.",
  },
];

export default function PlanFAQ() {
  const [activeIndex, setActiveIndex] =
    useState(null);

  function toggleFAQ(index) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section className="plan-faq">
      <h2 className="plan-faq__heading">
        Frequently asked questions
      </h2>

      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;

        return (
          <div
            className="plan-faq__item"
            key={faq.question}
          >
            <button
              type="button"
              className="plan-faq__question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${index}`}
            >
              {faq.question}

              <AiOutlineDown
                className={`plan-faq__icon ${
                  isOpen
                    ? "plan-faq__icon--open"
                    : ""
                }`}
              />
            </button>

            <div
              id={`faq-answer-${index}`}
              className="plan-faq__answer"
              hidden={!isOpen}
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </section>
  );
}