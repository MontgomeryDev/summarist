import {
  AiFillFileText,
  AiFillBulb,
  AiFillAudio,
} from "react-icons/ai";
import Statistics from "./Statistics";

const features = [
  {
    icon: AiFillFileText,
    title: "Read or listen",
    description: "Save time by getting the core ideas from the best books.",
  },
  {
    icon: AiFillBulb,
    title: "Find your next read",
    description: "Explore book lists and personalized recommendations.",
  },
  {
    icon: AiFillAudio,
    title: "Briefcasts",
    description: "Gain valuable insights from briefcasts",
  },
];

export default function Features() {
  return (
    <section id="features">
      <div className="container">
        <div className="row">
          <div className="section__title">
            Understand books in a few minutes
          </div>

          <div className="features__wrapper">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div className="features" key={feature.title}>
                  <div className="features__icon">
                    <Icon />
                  </div>

                  <div className="features__title">
                    {feature.title}
                  </div>

                  <div className="features__sub--title">
                    {feature.description}
                  </div>
                </div>
              );
            })}
          </div>
          <Statistics />
        </div>
      </div>
    </section>
  );
}