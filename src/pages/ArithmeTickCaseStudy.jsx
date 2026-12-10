import { Phone, PhoneLoop } from "../components/soft.jsx";
import CaseStudy from "./CaseStudy.jsx";

const m = (file) => `/media/arithmetick/${file}`;

const study = {
  name: "ArithmeTick",
  navKey: "arithmetick",
  tone: "green",
  theme: "arithmetick",
  status: "In closed testing on Google Play",
  lede: "A maths app for Kenyan children aged 6 to 10. Children count real bottle caps and fingers with a grown-up, and the app checks what they understood. It uses no camera and works fully offline on low-cost phones.",
  heroArt: (
    <div className="devices">
      <Phone
        className="phone--tablet devices__tablet"
        src={m("grade3-tablet.webp")}
        alt="ArithmeTick on a tablet: a Grade 3 subtraction with a place-value grid and bottle caps"
      />
      <PhoneLoop
        className="devices__phone"
        screens={[
          { src: m("profiles.webp"), alt: "ArithmeTick's welcome screen, where each child picks their own profile" },
          { src: m("map.webp"), alt: "The level map a child moves along" },
          { src: m("level.webp"), alt: "Brijo the owl reading out a take-away word problem" },
        ]}
      />
    </div>
  ),
  heroLinks: [
    { label: "Visit the ArithmeTick site", href: "https://arithmetick.rachelkenyani.com/", primary: true },
    { label: "See how it works", href: "https://arithmetick.rachelkenyani.com/how-it-works" },
  ],
  facts: [
    ["Role", "Sole designer and mobile developer"],
    ["Timeline", "Sep 2026 – present"],
    ["Built with", "Figma, React Native, Expo"],
    ["Status", "14-day closed test, 12 testers"],
  ],
  delivered:
    "The product strategy, brand, the owl mascot Brijo and its cast, a child-friendly design system, and the working Android app, now in Google Play's closed test.",
  galleryIntro: "Real screens from the build in testing.",
  gallery: [
    { src: m("profiles.webp"), alt: "Two child profiles, Jabali in grade 1 and Tessa in grade 2", caption: "Each child has their own profile and grade." },
    { src: m("map.webp"), alt: "The level map", caption: "A map shows the child how far they've come." },
    { src: m("level.webp"), alt: "Brijo reading a word problem aloud", caption: "Brijo reads every problem aloud, with a button to hear it again." },
    { src: m("badges.webp"), alt: "Badges a child has earned", caption: "Badges reward steady practice, not speed." },
    { src: m("report.webp"), alt: "A weekly email report for parents", caption: "Parents get a weekly email with an idea to try at home." },
  ],
  problem: (
    <>
      <p>
        Many Kenyan children fall behind in early maths, and the Usawa FLANA assessments show
        how wide that gap is. Maths builds on itself. A child who misses counting and place value
        struggles with every topic that comes after, and the anxiety that follows makes them stop
        trying.
      </p>
      <p>
        The families I designed for have low-cost phones that are often offline. The app had to
        work on that hardware, follow the CBC curriculum, and keep each child's data private.
      </p>
    </>
  ),
  deliveredItems: [
    "Product strategy",
    "Brand",
    "Brijo the owl and its cast",
    "A child-friendly design system",
    "The working Android app, now in Google Play's closed test",
  ],
  problemParts: [
    {
      icon: "gap",
      title: "The gap",
      lead: "Maths builds on itself.",
      text: "Many Kenyan children fall behind in early maths, and the Usawa FLANA assessments show how wide that gap is. A child who misses counting and place value struggles with every topic that comes after, and the anxiety that follows makes them stop trying.",
    },
    {
      icon: "phone",
      title: "The constraints",
      lead: "The families I designed for have low-cost phones that are often offline.",
      tags: [
        { icon: "phone", label: "Low-cost phones" },
        { icon: "wifiOff", label: "Often offline" },
        { icon: "book", label: "Follows the CBC curriculum" },
        { icon: "lock", label: "Each child's data stays private" },
      ],
    },
  ],
  minorIcons: ["camera", "palette"],
  builtSteps: [
    { icon: "pen", label: "Design", text: "Designed in Figma, from flows and a design system to the final screens." },
    { icon: "code", label: "Build", text: "Built in React Native with Expo, with all data stored on the phone and no account needed to play." },
    { icon: "test", label: "Test", text: "Tested on the oldest phones I could find, because those are what the families have." },
    { icon: "ear", label: "Listen", text: "Every problem can be heard as well as read, for children still learning to read." },
  ],
  testing: {
    intro: "ArithmeTick is in Google Play's required 14-day closed test with 12 testers: parents of children aged 6 to 10.",
    stages: [
      { label: "Closed test", detail: "14 days · 12 testers", state: "now" },
      { label: "Google review", detail: "After the test", state: "next" },
      { label: "Public launch", detail: "On Google Play", state: "later" },
    ],
    watching: [
      "whether children finish a session, and where they stop",
      "which tasks trigger hints, and whether the hints help",
      "how parents describe playing together, and what gets in the way",
      "how the app runs on the oldest phones in the group",
    ],
    pending: "I'll add findings and numbers here when the closed test ends. I won't publish anything before there's real data.",
  },
  decisionsIntro: "Each choice protects a child's confidence or privacy, and each one gave something up.",
  decisions: [
    {
      title: "Learning happens on the table, not only on the screen",
      what: "Children count bottle caps and fingers on the table with an adult. The app sets the task and checks understanding through taps, without using the camera.",
      usual: "Most maths apps leave the child alone with the screen. This one puts the learning on the table and makes the adult part of it.",
      cost: "It works best with an adult nearby, and since the app can't see the counting, it checks understanding afterwards.",
      shot: { src: m("grade3-tablet.webp"), alt: "A subtraction task with a place-value grid and bottle caps", frame: "tablet" },
    },
    {
      title: "Hints instead of error messages",
      what: "A wrong answer gets a hint instead of a red cross. The child tries again with the quantity in front of them, on drag-and-drop ten-frames or bottle caps.",
      usual: "Most apps mark a wrong answer and move on, which teaches children that maths is about being caught out.",
      cost: "Reaching the answer can take longer, and every hint has to guide the child without giving the answer away.",
      shot: { src: m("level.webp"), alt: "Brijo reading a word problem aloud", frame: "phone" },
    },
    {
      title: "Fully offline on low-cost phones",
      what: "Everything runs on the phone, including a log of the child's answers that will power adaptive learning later.",
      cost: "There's no cloud sync or live analytics yet. Adaptive learning will have to be built from what each phone records on its own.",
      shot: { src: m("profiles.webp"), alt: "Child profiles stored on the phone", frame: "phone" },
    },
    {
      title: "Parents see progress without opening the app",
      what: "A weekly email tells each parent how their child did, what's strong, what's still growing, and one thing to try at home with bottle tops.",
      cost: "It needs the parent's email, the only personal data the app asks for, and the copy has to stay warm and useful.",
      shot: { src: m("report.webp"), alt: "The weekly parent email", frame: "phone" },
    },
  ],
  minor: [
    {
      title: "Taps, not photos",
      what: "I turned down photo-based rewards to stay within Kenya's Data Protection Act 2019.",
      cost: "a less showy reward moment.",
    },
    {
      title: "Brijo and the cast",
      what: "I drew the brand, Brijo and the supporting animals, and built design tokens and a child-friendly UI to WCAG guidelines.",
      cost: "one more system to keep consistent as the app grows.",
    },
  ],
  built: [
    "Designed in Figma, from flows and a design system to the final screens.",
    "Built in React Native with Expo, with all data stored on the phone and no account needed to play.",
    "Tested on the oldest phones I could find, because those are what the families have.",
    "Every problem can be heard as well as read, for children still learning to read.",
  ],
  resultsTitle: "Testing, and what's next",
  results: (
    <>
      <p>
        ArithmeTick is in Google Play's required 14-day closed test with 12 testers: parents of
        children aged 6 to 10. Google reviews the app after the test, before the public launch.
      </p>
      <p>During the test, I'm watching for:</p>
      <ul>
        <li>whether children finish a session, and where they stop</li>
        <li>which tasks trigger hints, and whether the hints help</li>
        <li>how parents describe playing together, and what gets in the way</li>
        <li>how the app runs on the oldest phones in the group</li>
      </ul>
      <p className="pending">
        <b>Results pending</b>
        I'll add findings and numbers here when the closed test ends. I won't publish anything
        before there's real data.
      </p>
    </>
  ),
  next: { name: "Quiz Night Drama", href: "/projects/quiz-night-drama" },
};

export default function ArithmeTickCaseStudy() {
  return <CaseStudy study={study} />;
}
