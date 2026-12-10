"use client";

import { useDispatch } from "react-redux";
import { openModal } from "@/redux/slices/authSlice";
import { BiCrown } from "react-icons/bi";
import { BsStarFill, BsStarHalf } from "react-icons/bs";
import { RiLeafLine } from "react-icons/ri";

const numbers = [
  {
    icon: <BiCrown />,
    title: "3 Million",
    description: "Downloads on all platforms",
  },
  {
    icon: (
      <>
        <BsStarFill />
        <BsStarFill />
        <BsStarFill />
        <BsStarFill />
        <BsStarHalf />
      </>
    ),
    title: "4.5 Stars",
    description: "Average ratings on iOS and Google Play",
    starIcon: true,
  },
  {
    icon: <RiLeafLine />,
    title: "97%",
    description:
      "Of Summarist members create a better reading habit",
  },
];

export default function Numbers() {
  return (
    <section id="numbers">
      <div className="container">
        <div className="row">
          <div className="section__title">
            Start growing with Summarist now
          </div>

          <div className="numbers__wrapper">
            {numbers.map((item) => (
              <div className="numbers" key={item.title}>
                <div
                  className={`numbers__icon ${
                    item.starIcon ? "numbers__star--icon" : ""
                  }`}
                >
                  {item.icon}
                </div>

                <div className="numbers__title">
                  {item.title}
                </div>

                <div className="numbers__sub--title">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}