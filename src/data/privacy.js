export const privacy = {
  title: "Privacy",
  description:
    "What rachelkenyani.com collects when you visit or use the contact form, which services handle it, how long it is kept and how to have it deleted.",
  updated: "28 December 2026",
  lede: "This is my personal portfolio. I collect very little: what you send me through the contact form, basic visit statistics if you allow them, and a short report if a page breaks.",
  tagline: "Privacy, in",
  accent: "plain words",
  glance: [
    { icon: "lock", title: "Nothing sold", text: "No ads, and your data is never for sale." },
    { icon: "eye", title: "You choose", text: "Google Analytics stays off until you allow it." },
    { icon: "pen", title: "Just ask", text: "I'll delete your messages if you want me to." },
  ],
  sections: [
    {
      title: "When you send me a message",
      icon: "pen",
      tone: "pink",
      paragraphs: [
        "The contact form asks for your name, email address, subject and message. A phone number is optional. I use these only to read your message and reply.",
        "Your message is delivered by a service called Resend and arrives in my Gmail inbox.",
        "I keep messages in my inbox so I can look back at our conversation. I don't delete them after a set time, but I'll delete yours if you ask.",
      ],
    },
    {
      title: "When you open the contact form",
      icon: "person",
      tone: "green",
      paragraphs: [
        "Cloudflare Turnstile checks that you're a person and not a bot. It loads only when you open the form, and it looks at your IP address and technical details about your browser. Sometimes it asks you to tick a box.",
      ],
    },
    {
      title: "When you browse the site",
      icon: "eye",
      tone: "lilac",
      paragraphs: [
        "If you allow it, I use Google Analytics to see which pages people visit and what they click, such as opening a case study or my CV. It also records your type of device and browser, your approximate location, and the site you came from. Until you choose Allow, Google Analytics doesn't load and sets no cookies.",
        "Google Analytics sets cookies whose names start with _ga. They last up to two years and let it recognise a returning browser. Google keeps the details of each visit for 2 months, and the data tied to your browser's cookie for 14 months after your last visit.",
        "You can change your mind here at any time. Turning it off stops the tracking and removes the cookies. Everything on the site still works.",
      ],
      analyticsChoice: true,
    },
    {
      title: "When something breaks",
      icon: "tools",
      tone: "sand",
      paragraphs: [
        "If part of the site stops working while you're using it, your browser sends a report to a service called Sentry so I can fix it. The report has the error, the address of the page, the time, and your type of browser and device. It doesn't include your name, what you typed or what you clicked.",
        "Nothing is sent while the site is working, and Sentry sets no cookies. It receives your IP address when the report arrives, as any website does. It uses that to add your approximate location (city and country) to the report, but I've told it not to save the address itself. Reports are stored in Germany and deleted within 90 days.",
      ],
    },
    {
      title: "Hosting and security",
      icon: "shield",
      paragraphs: [
        "The site is hosted by Vercel. Like any web host, it receives your IP address and browser details in order to show you the page. I also use it to limit how many messages one address can send in a short time.",
      ],
    },
    {
      title: "Settings saved in your browser",
      icon: "palette",
      paragraphs: [
        "If you change the display settings, such as text size, contrast or animations, or answer the question about analytics, your choice is saved in your own browser so it's there next time. It isn't sent to me. Clearing your browser's data for this site removes it.",
      ],
    },
    {
      title: "Who else sees your data",
      icon: "swap",
      paragraphs: [
        "Only the services named on this page, and only to do the jobs described. I don't sell your data or use it for advertising. These companies may process it outside Kenya, including in the United States.",
      ],
      links: [
        ["Vercel's privacy policy", "https://vercel.com/legal/privacy-notice"],
        ["Resend's privacy policy", "https://resend.com/legal/privacy-policy"],
        ["Cloudflare's privacy policy", "https://www.cloudflare.com/privacypolicy/"],
        ["Sentry's privacy policy", "https://sentry.io/privacy/"],
        ["Google's privacy policy", "https://policies.google.com/privacy"],
      ],
    },
    {
      title: "Your rights",
      icon: "scale",
      paragraphs: [
        "Under Kenya's Data Protection Act, 2019, you can ask what I hold about you, get a copy, correct it, object to how I use it, or have it deleted. You can ask wherever you live. Email me and I'll take care of it.",
        "If you're not happy with how I handle it, you can complain to Kenya's Office of the Data Protection Commissioner.",
      ],
      links: [["Office of the Data Protection Commissioner", "https://www.odpc.go.ke/"]],
    },
    {
      title: "Changes to this page",
      icon: "calendar",
      paragraphs: ["If I change what the site collects, I'll update this page and the date at the top."],
    },
  ],
};
