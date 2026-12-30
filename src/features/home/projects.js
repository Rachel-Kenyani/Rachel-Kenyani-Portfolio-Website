import { caseStudies } from "../../data/caseStudies.js";

const SHOWN_FACTS = ["Role", "Built with"];

function fromCaseStudy(slug) {
  const { name, facts } = caseStudies.find((study) => study.slug === slug);
  return {
    key: slug,
    name,
    href: `/projects/${slug}`,
    facts: facts.filter(([label]) => SHOWN_FACTS.includes(label)),
  };
}

export const PROJECTS = [
  {
    ...fromCaseStudy("arithmetick"),
    category: "Mobile app, EdTech",
    summary:
      "A maths app for Kenyan children aged 6 to 10. It follows the Kenyan CBC curriculum, and the games play offline.",
    // cover: "/media/arithmetick/cover.webp",
    // video: "/media/arithmetick/reel.mp4",
    figures: [
      ["12+", "testers in Google Play's closed test"],
      ["1 in 3", "levels move off screen, played with a grown-up"],
    ],
    screens: [
      {
        src: "/media/arithmetick/profiles.webp",
        alt: "ArithmeTick's welcome screen, where each child picks their own profile",
      },
      {
        src: "/media/arithmetick/map.webp",
        alt: "The level map a child moves along",
      },
      {
        src: "/media/arithmetick/badges.webp",
        alt: "Badges a child has earned",
      },
    ],
  },
  {
    ...fromCaseStudy("quiz-night-drama"),
    category: "Web app, live events",
    summary:
      "A quiz night system for the host, the teams and the venue screen, now live with a Kenyan quiz club.",
    // cover: "/media/quiz-night-drama/cover.webp",
    // video: "/media/quiz-night-drama/reel.mp4",
    figures: [
      ["3", "connected apps in one live system"],
      ["0", "accounts or downloads needed to play"],
    ],
    screens: [
      {
        src: "/media/quiz-night-drama/screen-question-timer.webp",
        alt: "The venue screen showing a question, four answers and a countdown",
        wide: true,
      },
      {
        src: "/media/quiz-night-drama/host-nights.webp",
        alt: "The host's list of quiz nights",
        wide: true,
      },
      {
        src: "/media/quiz-night-drama/phone-question.webp",
        alt: "The same question on a team's phone",
      },
    ],
  },
];
