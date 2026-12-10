import { Browser, Phone } from "../components/soft.jsx";
import CaseStudy from "./CaseStudy.jsx";

const m = (file) => `/media/quiz-night-drama/${file}`;

const study = {
  name: "Quiz Night Drama",
  navKey: "quiz",
  tone: "pink",
  theme: "quiz",
  heroLinks: [
    { label: "Try It Out", href: "https://quiz-night-drama.vercel.app/login", primary: true },
  ],
  status: "Live with a Kenyan quiz club",
  lede: "A pub-quiz system for Quiznight Drama, a quiz club in Kenya. The host plans each night with help from AI and runs it from a phone. Teams answer on their own phones, and the venue screen shows the questions and scores.",
  heroArt: (
    <div className="devices devices--quiz">
      <Browser
        className="devices__browser"
        src={m("screen-question-timer.webp")}
        alt="The venue screen showing a question, four answers and a countdown"
      />
      <Phone className="devices__phone" src={m("phone-question.webp")} alt="A team's phone showing the same question" />
    </div>
  ),
  facts: [
    ["Client", "Quiznight Drama, Kenya"],
    ["Role", "Sole designer and developer"],
    ["Timeline", "7 weeks, from Oct 2026"],
    ["Built with", "Next.js, TypeScript, Supabase, OpenAI"],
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
      text: "They wanted to own their data, generate questions with AI, and build new nights from questions they'd already asked. Later, they want to sell the tool to other hosts.",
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
    { icon: "pen", label: "Design and build", text: "Designed the flows and screens for all three apps, then built them in Next.js and TypeScript." },
    { icon: "pulse", label: "Real time", text: "Supabase keeps every phone and the venue screen in sync in real time." },
    { icon: "shield", label: "Security", text: "Row-level security on every table, so one club can never see another club's data." },
    { icon: "test", label: "Care", text: "Team data is deleted 90 days after a night, and automated accessibility checks run at phone width before anything ships." },
  ],
  testing: {
    intro: "Quiz Night Drama is live, and the host is testing it now. No full quiz nights have been run on it yet, so there are no usage numbers to share.",
    roadLabel: "Path to other clubs",
    stages: [
      { label: "Live", detail: "The host is testing it", state: "now" },
      { label: "First real nights", detail: "Watch, then change what they show", state: "next" },
      { label: "Other clubs", detail: "The host offers it to them", state: "later" },
    ],
    watchingTitle: "Next, I'll watch the first real nights for",
    watching: [
      "the changes they show are needed",
      "simpler ways for teams to join",
      "anything to fix before the host offers it to other clubs",
    ],
    pendingTitle: "Quote from the Quiznight Drama host, pending",
    pending: "I'll add their words here once the first nights have run.",
  },
  galleryIntro: "Real screens from a test night: the host's tools, the venue screen and a team's phone.",
  gallery: [
    { src: m("host-nights.webp"), alt: "The host's list of quiz nights", caption: "The host plans every night in one place.", frame: "browser" },
    { src: m("screen-question.webp"), alt: "The venue screen showing a multiple-choice question", caption: "The venue screen is designed to be read from across a noisy room.", frame: "browser" },
    { src: m("phone-join.webp"), alt: "The join screen on a team's phone", caption: "Teams join with a PIN and a team name. No app or account needed." },
    { src: m("phone-waiting-catniss.webp"), alt: "A team's card while waiting for the host", caption: "Every team gets a character and a code, so they can switch phones." },
    { src: m("phone-question.webp"), alt: "A question on a team's phone", caption: "Teams can change their answer until they lock it in." },
    { src: m("phone-round-marked.webp"), alt: "A poll shown while the host marks a round", caption: "While the host marks a round, teams answer a quick poll." },
  ],
  problem: (
    <>
      <p>
        The host ran their nights on quiz.com and kept hitting its limits. They wanted to own
        their data, generate questions with AI, and build new nights from questions they'd
        already asked. Later, they want to sell the tool to other hosts.
      </p>
      <p>
        The client told me how they ran a night and where it hurt. Turning that into a product
        was my job: three screens in one live system, built from the start so many clubs could
        share it without seeing each other's data.
      </p>
    </>
  ),
  decisionsIntro:
    "A quiz night is a room full of people who remember questions, argue about marks and want results right away. These decisions came from designing for that room.",
  decisions: [
    {
      title: "Each venue remembers what it has been asked",
      what: "Every question is logged against the venue where it was asked. AI suggestions and the question library leave those out, and the editor warns the host before a repeat.",
      usual: "Other quiz apps treat each quiz as a standalone file. This one treats a venue's regulars as an audience that remembers.",
      cost: "Venues became real data that needs tidying and bulk tools, and long histories have to load in pages.",
      shot: { src: m("host-nights.webp"), alt: "The host's list of nights, each tied to a venue", frame: "browser" },
    },
    {
      title: "Disputes are part of the game",
      what: "A team can flag a mark from their phone with a note. The host accepts or rejects it, and the reply is saved. Final standings stay locked until every flag is settled.",
      usual: "Other quiz apps treat marking as final. This one is designed for the argument at the bar.",
      cost: "The finale can be delayed, and the host has one more job at the busiest moment of the night.",
      shot: { src: m("phone-waiting-octopus.webp"), alt: "A team's card on their phone", frame: "phone" },
    },
    {
      title: "Marking rules the whole room can see",
      what: "Number answers accept \"three\", \"3 counties\" and \"about 47\". Typed text is marked strictly, so a misspelling is wrong, and ties go to the fastest answer. I dropped an earlier rule that forgave typos: a rule everyone can see is fairer, and the dispute flow catches the real edge cases.",
      cost: "Some marks feel harsh. That's on purpose: they go to the dispute flow instead of hiding inside fuzzy matching.",
      shot: { src: m("screen-drumroll.webp"), alt: "The venue screen asking teams to type their answer on their phones", frame: "browser" },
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
    "Team data is deleted 90 days after a night, and automated accessibility checks run at phone width before anything ships.",
  ],
  resultsTitle: "Where it stands",
  results: (
    <>
      <p>
        Quiz Night Drama is live, and the host is testing it now. No full quiz nights have been
        run on it yet, so there are no usage numbers to share.
      </p>
      <p>
        Next, I'll watch the first real nights, then make the changes they show are needed, like
        simplifying how teams join, before the host offers it to other clubs.
      </p>
      <p className="pending">
        <b>Quote from the Quiznight Drama host, pending</b>
        I'll add their words here once the first nights have run.
      </p>
    </>
  ),
  next: { name: "ArithmeTick", href: "/projects/arithmetick" },
};

export default function QuizNightDramaCaseStudy() {
  return <CaseStudy study={study} />;
}
