import { Phone } from "../components/soft.jsx";
import { deskResearch, numeracyGap } from "../data/arithmetickResearch.js";
import CaseStudy from "./CaseStudy.jsx";

const m = (file) => `/media/arithmetick/${file}`;

const study = {
  name: "ArithmeTick",
  navKey: "arithmetick",
  tone: "green",
  theme: "arithmetick",
  tagline: "Maths that starts on the",
  accent: "table",
  status: "In closed testing on Google Play",
  lede: "A maths app for Kenyan children aged 6 to 10. Children count real bottle caps and fingers with a grown-up, and the app checks what they understood. It uses no camera, and once installed the games play without a connection on low-cost phones.",
  heroArt: (
    <>
      <Phone
        eager
        src={m("profiles.webp")}
        alt="ArithmeTick's welcome screen, where each child picks their own profile"
      />
      <Phone
        eager
        className="phone--tablet"
        src={m("grade3-tablet.webp")}
        alt="ArithmeTick on a tablet: a Grade 3 subtraction with a place-value grid and bottle caps"
      />
      <Phone
        eager
        src={m("map.webp")}
        alt="The level map a child moves along"
      />
    </>
  ),
  heroLink: {
    label: "Visit the live site",
    href: "https://arithmetick.rachelkenyani.com/",
  },
  facts: [
    ["Role", "Sole designer and mobile developer"],
    ["Timeline", "Sep 2026 – Dec 2026"],
    ["Built with", "Figma, React Native, Expo"],
    ["Status", "14-day closed test, 12 testers"],
  ],
  delivered:
    "The product strategy, brand, the owl mascot Brijo and its cast, a child-friendly design system, and the working Android app, now in Google Play's closed test.",
  galleryIntro: "Real screens from the build in testing.",
  gallery: [
    {
      src: m("profiles.webp"),
      alt: "Two child profiles, Jabali in grade 1 and Tessa in grade 2",
      caption: "Each child has their own profile and grade.",
    },
    {
      src: m("map.webp"),
      alt: "The level map",
      caption: "A map shows the child how far they've come.",
    },
    {
      src: m("level.webp"),
      alt: "Brijo reading a word problem aloud",
      caption:
        "Brijo reads every problem aloud, with a button to hear it again.",
    },
    {
      src: m("badges.webp"),
      alt: "Badges a child has earned",
      caption: "Badges reward steady practice, not speed.",
    },
    {
      src: m("report.webp"),
      alt: "A weekly email report for parents",
      caption: "Parents get a weekly email with an idea to try at home.",
    },
  ],
  problem: (
    <>
      <p>
        Many Kenyan children fall behind in early maths, and the Usawa FLANA
        assessments show how wide that gap is. Maths builds on itself. A child
        who misses counting and place value struggles with every topic that
        comes after, and the anxiety that follows makes them stop trying.
      </p>
      <p>
        The families I designed for have low-cost phones that are often offline.
        The app had to work on that hardware, follow the CBC curriculum, and
        keep each child's data private.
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
      text: "A child who misses counting and place value struggles with every topic that comes after. In Kenya, most pupils are already behind by Grade 3, and many still haven't caught up by Grade 6.",
      figures: numeracyGap,
    },
    {
      icon: "phone",
      title: "The constraints",
      lead: "The families I designed for have low-cost phones that are often offline.",
      tags: [
        { icon: "phone", label: "Low-cost phones" },
        { icon: "wifiOff", label: "Often offline" },
        { icon: "book", label: "Follows the Kenyan CBC curriculum" },
        { icon: "lock", label: "Each child's data stays private" },
      ],
    },
  ],
  challenge:
    "How might we help children in Grades 1 to 3 practise maths without fear, with an adult beside them, on a phone the family already has?",
  deskResearch,
  minorIcons: ["camera", "palette"],
  builtSteps: [
    {
      icon: "pen",
      label: "Design",
      text: "Designed in Figma, from flows and a design system to the final screens.",
    },
    {
      icon: "code",
      label: "Build",
      text: "Built in React Native with Expo. Play and progress work on the phone without a connection, and Supabase syncs the parent account when one is available.",
    },
    {
      icon: "test",
      label: "Test",
      text: "Tested on the oldest phones I could find, because those are what the families have.",
    },
    {
      icon: "ear",
      label: "Listen",
      text: "Every problem can be heard as well as read, for children still learning to read.",
    },
  ],
  testing: {
    intro:
      "ArithmeTick is in Google Play's required 14-day closed test with 12 testers: parents of children aged 6 to 10.",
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
  },
  personasIntro:
    "Three people shape a child's maths after school: the learner, the parent who gets home late, and the house manager who's there at homework time.",
  personas: [
    {
      tag: "The learner",
      name: "Jonte, 8",
      img: m("persona-jonte.webp"),
      role: "Grade 2 pupil",
      about:
        "Loves playful challenges, high-fives and counting with things he can pick up and move, like bottle tops.",
      frustrations: [
        "Math anxiety when faced with abstract symbols like 8 + __ = 14",
        "Harsh buzzer sounds and rapid countdown clocks",
      ],
      solution:
        "He drags bottle caps onto a grid of ten, so he can see the number he's making. A wrong answer gets a gentle \"Not quite. Have another go\", and hints help when he's stuck.",
    },
    {
      tag: "The parent",
      name: "Fai, 35",
      role: "Working parent",
      img: m("persona-fai.webp"),
      about:
        "Gets home after 7 pm, tired from work and traffic. Cares deeply about her child's progress and wants screen-free conversations at the dinner table.",
      frustrations: [
        "Screen-time guilt",
        "Analytics dashboards with many tabs that need a login",
        "No time for 30-minute tutoring sessions every night",
      ],
      solution:
        "A weekly email with how her child did and one thing to try at home, so there's no dashboard to log in to.",
    },
    {
      tag: "The caregiver",
      name: "Aisha, 28",
      role: "House manager",
      img: m("persona-aisha.webp"),
      about:
        "Manages the household while supervising the after-school routine. Wants to guide the children well without feeling judged about her own maths background.",
      frustrations: [
        "Intimidated by modern CBC maths jargon",
        "Afraid of explaining a concept the wrong way",
        "Overwhelmed by complex menus and long English instructions",
      ],
      solution:
        "Short spoken instructions in plain English guide counting tasks with real objects, away from the screen. When the child finishes, she answers a quick times-table question to confirm.",
    },
  ],
  interviews: {
    intro: "I asked each person different questions.",
    groups: [
      {
        who: "The learner (Jonte)",
        img: m("persona-jonte.webp"),
        questions: [
          {
            q: "When you get stuck on a hard maths problem at school, what happens inside your head?",
            heard:
              "My head goes empty and I just guess. If my friend is next to me, I can try again.",
          },
          {
            q: "What do you like to use when you count things at home: fingers, toys, or drawing lines on paper?",
            heard:
              "Fingers first, but they run out after ten. Bottle tops and sweets are better because I can move them around.",
          },
          {
            q: 'Tell me about the last time you got something wrong in a game. What happened next?',
            heard:
              "Bad, like I'm stupid. I just want to stop playing or close the game.",
          },
        ],
      },
      {
        who: "The working parent (Fai)",
        img: m("persona-fai.webp"),
        questions: [
          {
            q: "Walk me through your evening, from the moment you get home from work until dinner.",
            heard:
              "I get in after seven, tired from traffic. There's supper, homework, and baths, then we watch a family TV show. Sometimes homework has already happened without me.",
          },
          {
            q: "How do you find out what your child struggled with in maths during the school week?",
            heard:
              "Mostly from the homework book or a note from the teacher, usually too late into the term to help.",
          },
        ],
      },
      {
        who: "The house manager (Auntie Aisha)",
        img: m("persona-aisha.webp"),
        questions: [
          {
            q: "When the children come home with maths homework, how do you usually help them?",
            heard:
              "I sit with them and check that they finish. If it's a new method, I tell them to ask their mother.",
          },
          {
            q: "How comfortable do you feel explaining new maths rules or methods to the children?",
            heard:
              "Not very. The CBC words are new to me, and I worry I'll teach it the wrong way and confuse them.",
          },
        ],
      },
    ],
  },
  insights: [
    {
      title: "The cumulative collapse",
      text: "Most Grade 3 pupils are already behind, and every gap makes the next topic harder.",
      ledTo:
        "focused on Grades 1 to 3, to close the gap before learners move to Upper Primary.",
    },
    {
      title: "The math anxiety paradox",
      text: 'On getting something wrong in a game, I heard: "I just want to stop playing or close the game." Anxiety uses up the thinking a child needs for the sum.',
      ledTo:
        "built on concrete, pictorial and abstract steps: spatial ten-frames, bottle caps, and hints instead of error pop-ups.",
    },
    {
      title: "Children try again when someone is beside them",
      text: 'On getting stuck at school, I heard: "If my friend is next to me, I can try again." UNESCO\'s advice points the same way: technology should support people, not replace them.',
      ledTo:
        "designed a human co-pilot, turning the device into a shared board-game workbench for a child and an adult.",
    },
    {
      title: "Every adult is short on time or confidence",
      text: "Parents get home late and are short on time; house managers are there, but worry about their own maths.",
      ledTo:
        "set a 15-minute daily limit that parents can change, wrote jargon-free voice prompts, and kept updates for adults short.",
    },
  ],
  journey: {
    label: "User journey",
    title: "From a hard sum to",
    accent: "a high-five",
    intro:
      "The core path is short on purpose: pick who's playing, hear the problem, solve it with real objects, celebrate, and let the parent see it later. An adult can follow every step without help.",
    steps: [
      {
        title: "Pick who's playing",
        short: "Each child taps their own profile.",
        screen: m("profiles.webp"),
        alt: "Welcome screen with two child profiles, Jabali in Grade 1 and Tessa in Grade 2",
        detail:
          "Aisha hands over the phone and Jonte taps his own animal. Profiles keep each child's grade and progress separate on a shared phone, with no password to remember.",
      },
      {
        title: "Choose a level",
        short: "A map shows how far they've come.",
        screen: m("map.webp"),
        alt: "The level map a child moves along",
        detail:
          "The map shows the next level and the ones already done, so the session starts with progress, not a test.",
      },
      {
        title: "Hear the problem",
        short: "Brijo reads it aloud.",
        screen: m("level.webp"),
        alt: "Brijo the owl reading a take-away word problem aloud",
        detail:
          "Brijo reads every problem out loud, with a button to hear it again, so children still learning to read aren't held back, and Aisha doesn't need to explain the wording.",
      },
      {
        title: "Solve it on the table",
        short: "Real caps, a ten-frame, a hint if stuck.",
        screen: m("grade3-tablet.webp"),
        alt: "A subtraction task with a place-value grid and bottle caps",
        wide: true,
        detail:
          "Jonte counts bottle caps on the table and moves them on screen. A wrong answer brings a hint, never a red cross, and he tries again with the quantity in front of him.",
      },
      {
        title: "Celebrate",
        short: "A badge for steady practice.",
        screen: m("badges.webp"),
        alt: "Badges a child has earned",
        detail:
          "Badges reward steady practice, not speed. Play stops at the daily limit, 15 minutes to start, while it still feels like a game.",
      },
      {
        title: "Parent catches up",
        short: "A short report with one idea for home.",
        screen: m("report.webp"),
        alt: "The parent report with progress and an idea to try at home",
        detail:
          "Fai gets a report of what Jonte practised, what's strong, what's still growing, and one thing to try at dinner with bottle tops.",
      },
    ],
  },
  competitors: {
    product: "ArithmeTick",
    intro:
      "I benchmarked ArithmeTick against two popular maths apps on how children play, how they learn, and where adults fit in.",
    matrix: {
      products: ["Khan Academy Kids", "Duolingo Math", "ArithmeTick"],
      rows: [
        {
          dimension: "Primary interaction",
          values: [
            "Solo cartoon quests",
            "Solo tapping drills",
            "Shared board-game co-play",
          ],
        },
        {
          dimension: "Cognitive approach",
          values: [
            "Animated story loops",
            "Streaks and gamification",
            "Visual concrete-pictorial-abstract grids",
          ],
        },
        {
          dimension: "Adult involvement",
          values: [
            "Passive parent corner",
            "None, solo play",
            "Shared play, and a weekly email for parents",
          ],
        },
        {
          dimension: "Hands-on learning",
          values: [
            "Printable worksheets",
            "None, fully digital",
            "Screen as a mat, with real objects",
          ],
        },
        {
          dimension: "Offline",
          values: [
            "Partial offline library",
            "Needs the internet",
            "Games play offline once installed",
          ],
        },
      ],
    },
    swot: [
      {
        title: "Strengths",
        items: [
          [
            "Effective learning",
            "hands-on, concrete-to-abstract activities reduce maths anxiety",
          ],
          [
            "Caregiver engagement",
            "encourages parent-child learning and limits passive screen time",
          ],
          [
            "Accessibility",
            "15-minute activities use affordable materials like vifuniko (bottle caps)",
          ],
          ["Convenience", "a weekly email keeps busy parents up to date"],
        ],
      },
      {
        title: "Weaknesses",
        items: [
          ["Adult dependency", "needs a caregiver to take part"],
          ["Device access", "needs a shared smartphone or tablet"],
          ["Behaviour change", "asks families to embrace hands-on methods"],
        ],
      },
      {
        title: "Opportunities",
        items: [
          ["CBC integration", "potential adoption in Kenyan primary schools"],
          ["Partnerships", "licensing with schools and NGOs"],
          ["Local languages", "content in Kiswahili, Kikuyu, Dholuo and more"],
        ],
      },
      {
        title: "Threats",
        items: [
          [
            "Competition",
            "solo-play apps like Prodigy and Duolingo appeal to independent screen learners",
          ],
          [
            "Device availability",
            "shared phones may be away with parents during after-school hours",
          ],
        ],
      },
    ],
    fit: "ArithmeTick is the only one of the three built around a child and an adult playing together with real objects, following the CBC for Grades 1 to 3.",
    note: "Benchmarked during Phase 1 research, 2026, from each product's public app and website.",
  },
  decisionsIntro:
    "Each choice protects a child's confidence or privacy, and each one gave something up.",
  decisions: [
    {
      title: "Learning happens on the table, not only on the screen",
      what: "Children count bottle caps and fingers on the table with an adult. The app sets the task and checks understanding through taps, without using the camera.",
      usual:
        "Most maths apps leave the child alone with the screen. This one puts the learning on the table and makes the adult part of it.",
      cost: "It works best with an adult nearby, and since the app can't see the counting, it checks understanding afterwards.",
      shot: {
        src: m("grade3-tablet.webp"),
        alt: "A subtraction task with a place-value grid and bottle caps",
        frame: "tablet",
      },
    },
    {
      title: "Hints instead of error messages",
      what: "A wrong answer gets a hint instead of a red cross. The child tries again with the quantity in front of them, on drag-and-drop ten-frames or bottle caps.",
      usual:
        "Most apps mark a wrong answer and move on, which teaches children that maths is about being caught out.",
      cost: "Reaching the answer can take longer, and every hint has to guide the child without giving the answer away.",
      shot: {
        src: m("level.webp"),
        alt: "Brijo reading a word problem aloud",
        frame: "phone",
      },
    },
    {
      title: "Offline-first on low-cost phones",
      what: "All the games, Brijo's recorded voice, sounds and pictures are bundled in the app, and each child's progress is saved on the phone first. Signing in, syncing progress to another phone, weekly reports, problem reports, deleting the account and app updates use the internet. When the connection drops, the child keeps playing and the next save catches up.",
      cost: "Parent features wait for a connection, and progress saved offline has to merge cleanly with the account later.",
      shot: {
        src: m("profiles.webp"),
        alt: "Child profiles stored on the phone",
        frame: "phone",
      },
    },
    {
      title: "Parents see progress without opening the app",
      what: "A weekly email tells each parent how their child did, what's strong, what's still growing, and one thing to try at home with bottle tops.",
      cost: "It needs the parent's email, the only personal data the app asks for, and the copy has to stay warm and useful.",
      shot: {
        src: m("report.webp"),
        alt: "The weekly parent email",
        frame: "phone",
      },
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
    "Built in React Native with Expo. Play and progress work on the phone without a connection, and Supabase syncs the parent account when one is available.",
    "Tested on the oldest phones I could find, because those are what the families have.",
    "Every problem can be heard as well as read, for children still learning to read.",
  ],
  resultsTitle: "Testing, and what's next",
  results: (
    <>
      <p>
        ArithmeTick is in Google Play's required 14-day closed test with 12
        testers: parents of children aged 6 to 10. Google reviews the app after
        the test, before the public launch.
      </p>
      <p>During the test, I'm watching for:</p>
      <ul>
        <li>whether children finish a session, and where they stop</li>
        <li>which tasks trigger hints, and whether the hints help</li>
        <li>how parents describe playing together, and what gets in the way</li>
        <li>how the app runs on the oldest phones in the group</li>
      </ul>
    </>
  ),
  next: { name: "Quiz Night Drama", href: "/projects/quiz-night-drama" },
};

export default function ArithmeTickCaseStudy() {
  return <CaseStudy study={study} />;
}
