import { Phone } from "../components/soft.jsx";
import CaseStudy from "./CaseStudy.jsx";

const m = (file) => `/media/quiz-night-drama/${file}`;

const study = {
  name: "Quiz Night Drama",
  navKey: "quiz",
  tone: "pink",
  theme: "quiz",
  heroLink: {
    label: "Visit the live site",
    href: "https://quiz-night-drama.vercel.app",
    note: "This is the club's own tool, so only their hosts can sign in. The screens on this page show how a night runs.",
  },
  tagline: "Quiz nights, minus the",
  accent: "chaos",
  status: "Live with a Kenyan quiz club",
  lede: "A quiz night system for Quiz Night Drama, a quiz club in Kenya. The host plans each night with help from AI and runs it from a phone. Teams answer on their own phones, and the venue screen shows the questions and scores.",
  heroArt: (
    <>
      <img
        className="case-top__venue"
        src={m("screen-question-timer.webp")}
        alt="The venue screen showing a question, four answers and a countdown"
      />
      <img
        className="case-top__host"
        src={m("host-nights.webp")}
        alt="The host's list of quiz nights"
      />
      <Phone
        eager
        src={m("phone-question.webp")}
        alt="A team's phone showing the same question"
      />
    </>
  ),
  facts: [
    ["Client", "Quiz Night Drama, Kenya"],
    ["Role", "Sole designer and developer"],
    ["Timeline", "7 weeks, from Oct 2026"],
    ["Built with", "Next.js, TypeScript, Supabase, Anthropic AI"],
  ],
  delivered:
    "Three connected apps in one live system: a host dashboard, a team app for phones, and a venue screen. It's built so many quiz clubs can share it without seeing each other's data.",
  deliveredItems: [
    "A host dashboard",
    "A team app for phones",
    "A venue screen",
    "One live system that many quiz clubs can share without seeing each other's data",
  ],
  problemParts: [
    {
      icon: "gap",
      title: "Where the host started",
      lead: "The host ran their nights on quiz.com and kept hitting its limits.",
      text: "They wanted to own their data, generate questions with AI, and build new nights from questions they'd already asked.",
    },
    {
      icon: "pen",
      title: "My job",
      lead: "The client told me how they ran a night and where it hurt. Turning that into a product was my job.",
      tags: [
        { icon: "list", label: "Host dashboard" },
        { icon: "phone", label: "Team app for phones" },
        { icon: "screen", label: "Venue screen" },
        { icon: "lock", label: "Clubs can't see each other's data" },
      ],
    },
  ],
  minorIcons: ["swap", "sparkle", "clock", "gap", "list"],
  builtSteps: [
    {
      icon: "pen",
      label: "Design and build",
      text: "Designed the flows and screens for all three apps, then built them in Next.js and TypeScript.",
    },
    {
      icon: "pulse",
      label: "Real time",
      text: "Supabase keeps every phone and the venue screen in sync in real time.",
    },
    {
      icon: "shield",
      label: "Security",
      text: "Row-level security on every table, so one club can never see another club's data.",
    },
    {
      icon: "test",
      label: "Care",
      text: "A club's results are deleted only when its owner deletes the organization, and automated accessibility checks run at phone width before anything ships.",
    },
  ],
  testing: {
    intro:
      "Quiz Night Drama is live, and the host is testing it now. No full quiz nights have been run on it yet, so there are no usage numbers to share.",
    roadLabel: "Path to other clubs",
    stages: [
      { label: "Live", detail: "The host is testing it", state: "now" },
      {
        label: "First real nights",
        detail: "Watch, then change what they show",
        state: "next",
      },
      {
        label: "Other clubs",
        detail: "The host offers it to them",
        state: "later",
      },
    ],
    watchingTitle: "Next, I'll watch the first real nights for",
    watching: [
      "the changes they show are needed",
      "simpler ways for teams to join",
      "anything to fix before the host offers it to other clubs",
    ],
  },
  galleryIntro:
    "Real screens from a test night: the host's tools, the venue screen and a team's phone.",
  gallery: [
    {
      src: m("host-nights.webp"),
      alt: "The host's list of quiz nights",
      caption: "The host plans every night in one place.",
      frame: "browser",
    },
    {
      src: m("screen-question.webp"),
      alt: "The venue screen showing a multiple-choice question with the answer revealed",
      caption:
        "The venue screen is designed to be read from across a noisy room.",
      frame: "browser",
    },
    {
      src: m("phone-join.webp"),
      alt: "The join screen on a team's phone",
      caption:
        "Teams join with a PIN and a team name. No app or account needed.",
    },
    {
      src: m("phone-waiting-catniss.webp"),
      alt: "A team's card while waiting for the host",
      caption:
        "Every team gets a character and a code, so they can switch phones.",
    },
    {
      src: m("phone-question.webp"),
      alt: "A question on a team's phone",
      caption: "Teams can change their answer until they lock it in.",
    },
    {
      src: m("phone-round-marked.webp"),
      alt: "A check-in question shown while the host marks a round",
      caption: "While the host marks a round, teams answer a quick check-in.",
    },
  ],
  problem: (
    <>
      <p>
        The host ran their nights on quiz.com and kept hitting its limits. They
        wanted to own their data, generate questions with AI, and build new
        nights from questions they'd already asked.
      </p>
      <p>
        The client told me how they ran a night and where it hurt. Turning that
        into a product was my job: three screens in one live system, built from
        the start so many clubs could share it without seeing each other's data.
      </p>
    </>
  ),
  personasIntro:
    "A quiz night has two sides: the host running the room, and the teams playing in it.",
  personas: [
    {
      tag: "The host",
      name: "Diya, 29",
      role: "Quiz host",
      img: m("persona-diya.webp"),
      about:
        "Runs weekly quiz nights at bars and venues, writes or sources every question, and runs the night from a phone in a loud room.",
      frustrations: [
        "Limits of off-the-shelf quiz tools",
        "Rewriting questions every week",
        "Scoring by hand between rounds",
      ],
      solution:
        "AI drafts questions she reviews, a question bank that remembers each venue, and one phone to run the whole night, with marking done for her.",
    },
    {
      tag: "The player",
      name: "Kevo, 27",
      role: "Team captain",
      img: m("persona-kevo.webp"),
      about:
        "Comes with friends for a fun night out, answers for the team on his own phone, and wants to know where they stand.",
      frustrations: [
        "Small text on a far-away screen",
        "Lost answers when the signal drops",
        "Disputes over scoring",
      ],
      solution:
        "Join with a PIN and a team name, no app download. Answers can change until he locks them in, a big venue screen, and a way to flag a mark he disagrees with.",
    },
  ],
  interviews: {
    intro:
      "I started with the host, who knew where the nights hurt, then spoke with team captains about what makes a night fun or frustrating.",
    groups: [
      {
        who: "The quiz host (Diya)",
        img: m("persona-diya.webp"),
        questions: [
          {
            q: "Walk me through a quiz week, from planning a night to packing up after it.",
            heard:
              "Most of the week goes into writing and checking questions. The night itself is fun. It's the prep and the marking that wear me out.",
          },
          {
            q: "What happens to your questions after a night is over?",
            heard:
              "They sit in old files. I'd love to reuse the good ones, but I can't remember which venue has already heard what.",
          },
          {
            q: "What have you used to run a quiz night, and how did it go?",
            heard:
              "quiz.com was quick to start, but the data wasn't mine and I couldn't rebuild a night from past questions. I'd also like to offer this to other hosts.",
          },
        ],
      },
      {
        who: "The team captain (Kevo)",
        img: m("persona-kevo.webp"),
        questions: [
          {
            q: "How does your team get started when you arrive at a quiz night?",
            heard:
              "If joining takes more than a minute, we lose interest. Scan, name the team, play. No app downloads.",
          },
          {
            q: "Where do you look during a round, and what do you need to see?",
            heard:
              "Up at the big screen for the question and the timer, then down at the phone to answer. If the text is small, the back tables can't read it.",
          },
          {
            q: "What makes you come back next week, and what puts you off?",
            heard:
              "Seeing the scoreboard after every round keeps it tense. Unfair marking with no way to argue it is what puts us off.",
          },
        ],
      },
    ],
  },
  journey: {
    label: "User journey",
    title: "From a PIN to",
    accent: "the final scores",
    intro:
      "A team's night is short and loud: join, wait, answer, argue a mark if they must, and see where they finished. Every step works on a phone with one hand while holding a drink.",
    steps: [
      {
        title: "Join the night",
        short: "A PIN and a team name. No app.",
        screen: m("phone-join.webp"),
        alt: "The join screen on a team's phone",
        detail:
          "Kevo types the PIN from the venue screen and names his team. There's no download or account, so the team is in before the first round starts.",
      },
      {
        title: "Get a character",
        short: "A card and a code for switching phones.",
        screen: m("phone-waiting-catniss.webp"),
        alt: "A team's card while waiting for the host",
        detail:
          "Each team gets a character and a code, so if Kevo's battery dies, a teammate can carry on from their phone.",
      },
      {
        title: "Read it on the big screen",
        short: "The question and timer for the whole room.",
        screen: m("screen-question-timer.webp"),
        alt: "The venue screen showing a question with a timer",
        frame: "browser",
        detail:
          "Diya starts the round from her phone. The venue screen shows the question and timer, sized to be read from the back of a noisy room.",
      },
      {
        title: "Answer and lock in",
        short: "Change the answer until it's locked.",
        screen: m("phone-question.webp"),
        alt: "A question on a team's phone",
        wide: true,
        detail:
          "The team talks it through and Kevo answers on his phone. They can change their minds until they lock it in, and answers are saved if the signal drops.",
      },
      {
        title: "Wait for the marks",
        short: "A quick check-in while the host marks.",
        screen: m("phone-round-marked.webp"),
        alt: "A check-in question shown while the host marks a round",
        detail:
          "While Diya marks the round, teams answer a quick check-in about how it went. If Kevo disagrees with a mark, he flags it with a note for her to settle.",
      },
      {
        title: "See the final scores",
        short: "Standings once every flag is settled.",
        screen: m("phone-ended.webp"),
        alt: "The end-of-night screen on a team's phone",
        detail:
          "Final standings lock only after every flag is settled, so the winners are clear and the argument at the bar is already over.",
      },
    ],
  },
  insights: [
    {
      title: "Preparation is the real bottleneck",
      text: "The night itself runs fine; the hours of question writing before it don't.",
      ledTo:
        "added AI help for drafting questions, which the host reviews and edits.",
    },
    {
      title: "Questions are an asset, not a one-off",
      text: "Every night produces questions the host wants to reuse and build on.",
      ledTo:
        "built a question bank so new nights can be assembled from past ones.",
    },
    {
      title: "The room runs on one screen",
      text: "Teams look up together for the question, the timer and the scores.",
      ledTo:
        "designed a venue screen in sync with the host and every team's phone.",
    },
    {
      title: "Each club's data has to stay its own",
      text: "The host wants to offer the tool to other clubs, who mustn't see each other's questions or teams.",
      ledTo:
        "built it so many clubs can share one system with their data kept apart.",
    },
  ],
  competitors: {
    product: "Quiz Night Drama",
    intro:
      "I benchmarked Quiz Night Drama against three live-quiz tools on how a weekly quiz night is planned, played and kept.",
    matrix: {
      products: ["quiz.com", "Kahoot!", "Mentimeter", "Quiz Night Drama"],
      rows: [
        {
          dimension: "Built for",
          values: [
            "Quick live quizzes",
            "Classrooms and events",
            "Meetings and talks",
            "Weekly quiz nights",
          ],
        },
        {
          dimension: "Question writing",
          values: [
            "Manual, some AI",
            "Manual, some AI",
            "Manual",
            "AI drafts the host approves",
          ],
        },
        {
          dimension: "Reusing past nights",
          values: [
            "Limited",
            "Copy a quiz",
            "Copy a deck",
            "Question bank that remembers each venue",
          ],
        },
        {
          dimension: "Scoring disputes",
          values: ["None", "None", "None", "Teams flag, host settles"],
        },
        {
          dimension: "Data ownership",
          values: [
            "On their platform",
            "On their platform",
            "On their platform",
            "The club's own, kept apart",
          ],
        },
      ],
    },
    swot: [
      {
        title: "Strengths",
        items: [
          [
            "Made for the format",
            "multi-round team play, a venue screen and a host phone in one system",
          ],
          ["Less prep", "AI drafts questions and a bank reuses past ones"],
          ["Fair play", "visible marking rules and a dispute flow"],
          ["Own data", "each club's questions and teams stay separate"],
        ],
      },
      {
        title: "Weaknesses",
        items: [
          ["Unproven", "no full quiz nights run on it yet"],
          ["Signal dependent", "teams need mobile data or venue Wi-Fi"],
          ["One host so far", "built around one club's routine"],
        ],
      },
      {
        title: "Opportunities",
        items: [
          ["Other clubs", "the host plans to offer it to other quiz hosts"],
          ["Easy switching", "imports from quiz.com and spreadsheets"],
          ["Venue partnerships", "bars that want a regular quiz night"],
        ],
      },
      {
        title: "Threats",
        items: [
          [
            "Big players",
            "Kahoot! and quiz.com are well known and free to start",
          ],
          ["AI costs", "question drafting and checks cost money per night"],
          ["Habit", "hosts used to their current tools may not switch"],
        ],
      },
    ],
    fit: "Quiz Night Drama is built for the host's weekly routine: AI-assisted question writing, a reusable question bank, team play on phones and a venue screen, with each club's data kept separate.",
  },
  decisionsIntro:
    "A quiz night is a room full of people who remember questions, argue about marks and want results right away. These decisions came from designing for that room.",
  decisions: [
    {
      title: "Each venue remembers what it has been asked",
      what: "Every question is logged against the venue where it was asked. AI suggestions and the question library leave those out, and the editor warns the host before a repeat.",
      usual:
        "Other quiz apps treat each quiz as a standalone file. This one treats a venue's regulars as an audience that remembers.",
      cost: "Venues became real data that needs tidying and bulk tools, and long histories have to load in pages.",
      shot: {
        src: m("host-nights.webp"),
        alt: "The host's list of nights, each tied to a venue",
        frame: "browser",
      },
    },
    {
      title: "Disputes are part of the game",
      what: "A team can flag a mark from their phone with a note. The host accepts or rejects it, and the reply is saved. Final standings stay locked until every flag is settled.",
      usual:
        "Other quiz apps treat marking as final. This one is designed for the argument at the bar.",
      cost: "The finale can be delayed, and the host has one more job at the busiest moment of the night.",
      shot: {
        src: m("phone-flag.webp"),
        alt: "A team flagging a mark on their phone, with a note for the host",
        frame: "phone",
      },
    },
    {
      title: "Marking rules the whole room can see",
      what: 'Number answers accept "three", "3 counties" and "about 47". Typed text is marked strictly, so a misspelling is wrong, and ties go to the fastest answer. I dropped an earlier rule that forgave typos: a rule everyone can see is fairer, and the dispute flow catches the real edge cases.',
      cost: "Some marks feel harsh. That's on purpose: they go to the dispute flow instead of hiding inside fuzzy matching.",
      shot: {
        src: m("screen-drumroll.webp"),
        alt: "The venue screen asking teams to type their answer on their phones",
        frame: "browser",
      },
    },
  ],
  minor: [
    {
      title: "Switching is easy both ways",
      what: "Hosts can import their quiz.com exports and spreadsheets as past nights, and results export in quiz.com's report layout.",
      cost: "maintaining parsers for another product's format.",
    },
    {
      title: "AI never has the last word",
      what: "The host approves every question, and the reasons they reject one shape the next batch.",
      cost: "filling a night is slower than letting AI do all of it.",
    },
    {
      title: "Questions that go out of date",
      what: "AI flags past questions whose answers may have changed and suggests wording that won't go out of date.",
      cost: "AI costs on old questions, and one more thing for the host to review.",
    },
    {
      title: "Difficulty is measured, not guessed",
      what: "A question's difficulty comes from how teams actually did across nights.",
      cost: "a new question has no difficulty rating until it has been played.",
    },
    {
      title: "Setup that gets a host running fast",
      what: "A four-step checklist walks a new host through venues, imports, teammates and their first night.",
      cost: "one more thing on screen until the host hides it.",
    },
  ],
  built: [
    "Designed the flows and screens for all three apps, then built them in Next.js and TypeScript.",
    "Supabase keeps every phone and the venue screen in sync in real time.",
    "Row-level security on every table, so one club can never see another club's data.",
    "A club's results are deleted only when its owner deletes the organization, and automated accessibility checks run at phone width before anything ships.",
  ],
  resultsTitle: "Where it stands",
  results: (
    <>
      <p>
        Quiz Night Drama is live, and the host is testing it now. No full quiz
        nights have been run on it yet, so there are no usage numbers to share.
      </p>
      <p>
        Next, I'll watch the first real nights, then make the changes they show
        are needed, like simplifying how teams join, before the host offers it
        to other clubs.
      </p>
    </>
  ),
  next: { name: "ArithmeTick", href: "/projects/arithmetick" },
};

export default function QuizNightDramaCaseStudy() {
  return <CaseStudy study={study} />;
}
