const headingsOne = [
  "Enhance your knowledge",
  "Achieve greater success",
  "Improve your health",
  "Develop better parenting skills",
  "Increase happiness",
  "Be the best version of yourself!",
];

const headingsTwo = [
  "Expand your learning",
  "Accomplish your goals",
  "Strengthen your vitality",
  "Become a better caregiver",
  "Improve your mood",
  "Maximize your abilities",
];

const statisticsOne = [
  {
    percentage: "93%",
    description: (
      <>
        of Summarist members <b>significantly increase</b> reading
        frequency.
      </>
    ),
  },
  {
    percentage: "96%",
    description: (
      <>
        of Summarist members <b>establish better</b> habits.
      </>
    ),
  },
  {
    percentage: "90%",
    description: (
      <>
        have made <b>significant positive</b> change to their lives.
      </>
    ),
  },
];

const statisticsTwo = [
  {
    percentage: "91%",
    description: (
      <>
        of Summarist members <b>report feeling more productive</b>{" "}
        after incorporating the service into their daily routine.
      </>
    ),
  },
  {
    percentage: "94%",
    description: (
      <>
        of Summarist members have <b>noticed an improvement</b> in
        their overall comprehension and retention of information.
      </>
    ),
  },
  {
    percentage: "88%",
    description: (
      <>
        of Summarist members <b>feel more informed</b> about current
        events and industry trends since using the platform.
      </>
    ),
  },
];

function StatisticsHeadings({ headings, reverse = false }) {
  return (
    <div
      className={`statistics__content--header ${
        reverse ? "statistics__content--header-second" : ""
      }`}
    >
      {headings.map((heading) => (
        <div className="statistics__heading" key={heading}>
          {heading}
        </div>
      ))}
    </div>
  );
}

function StatisticsDetails({ statistics, reverse = false }) {
  return (
    <div
      className={`statistics__content--details ${
        reverse ? "statistics__content--details-second" : ""
      }`}
    >
      {statistics.map((stat) => (
        <div className="statistics__data" key={stat.percentage}>
          <div className="statistics__data--number">
            {stat.percentage}
          </div>

          <div className="statistics__data--title">
            {stat.description}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Statistics() {
  return (
    <>
      <div className="statistics__wrapper">
        <StatisticsHeadings headings={headingsOne} />
        <StatisticsDetails statistics={statisticsOne} />
      </div>

      <div className="statistics__wrapper">
        <StatisticsDetails
          statistics={statisticsTwo}
          reverse={true}
        />

        <StatisticsHeadings
          headings={headingsTwo}
          reverse={true}
        />
      </div>
    </>
  );
}