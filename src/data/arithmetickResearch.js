export const numeracyGap = {
  title: "Pupils who can solve a Grade 3 maths problem",
  bars: [
    { label: "Grade 3", value: "1 in 5", percent: 20 },
    { label: "Grade 4", value: "1 in 3", percent: 33 },
    { label: "Grade 6", value: "57 in 100", percent: 57 },
  ],
  source: {
    label: "Usawa Agenda, FLANA Report 2026",
    href: "https://usawaagenda.org/learning-assessment-reports/",
  },
};

export const deskResearch = {
  intro: "Four questions shaped the idea. This is the published evidence behind each one.",
  items: [
    {
      question: "Why start as early as Grade 1?",
      finding:
        "Early gaps last. In a large US study, children who struggled with maths all through kindergarten made the slowest progress from first to fifth grade.",
      source: { label: "Morgan, Farkas and Wu, 2009", href: "https://doi.org/10.1177/0022219408331037" },
    },
    {
      question: "What makes a child freeze on a sum?",
      finding:
        "Maths anxiety gets in the way of working memory, which a child needs to hold the numbers in mind while working out the answer.",
      source: { label: "Ashcraft, 2002", href: "https://doi.org/10.1111/1467-8721.00196" },
    },
    {
      question: "Why use objects and pictures?",
      finding:
        "The brain uses visual pathways even for sums written in digits. The authors argue that pictures and models belong all through maths, not only at the start.",
      source: { label: "Seeing as Understanding, youcubed", href: "https://www.youcubed.org/downloadable/seeing-as-understanding/" },
    },
    {
      question: "Can an app teach maths on its own?",
      finding:
        "There's little good evidence that it can. UNESCO found that impartial evidence on education technology is in short supply, and advises using it to support face-to-face teaching, not replace it. That's why ArithmeTick is made for a child and an adult together.",
      source: { label: "UNESCO, GEM Report 2023", href: "https://gem-report-2023.unesco.org/recommendations" },
    },
  ],
};
