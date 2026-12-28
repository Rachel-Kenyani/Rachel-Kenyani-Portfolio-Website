# Rachel Kenyani portfolio

The source for [rachelkenyani.com](https://rachelkenyani.com): a home page, two case studies (ArithmeTick and Quiz Night Drama) and a privacy page.

## Built with

- React 19 and React Router, bundled with Vite 7
- Framer Motion for animation
- One stylesheet, `src/index.css`
- A Vercel function for the contact form, using Resend for email and Cloudflare Turnstile to block bots
- Google Analytics, loaded only after a visitor allows it
- Sentry for error reports, loaded only when something breaks

## Run it

You need Node.js 20.19 or newer (or 22.12 or newer) and Yarn 1.

```bash
yarn install
yarn dev
```

| Command | What it does |
|---|---|
| `yarn dev` | Starts the site locally. The contact form's API doesn't run here. |
| `yarn test` | Runs the tests with Node's built-in test runner. |
| `yarn lint` | Checks the code with ESLint. |
| `yarn build` | Builds the site into `dist/`, then writes a static page for each route. |

## Environment variables

Set these in Vercel. For local work, put them in `.env`, which Git ignores.

| Name | Used for |
|---|---|
| `RESEND_API_KEY` | Sending contact form messages. Secret. |
| `TURNSTILE_SECRET_KEY` | Checking the bot test on the server. Secret. |
| `CONTACT_TO`, `CONTACT_FROM` | Who contact messages go to and come from. |
| `VITE_TURNSTILE_SITE_KEY` | Showing the bot test in the form. |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics. Without it, the consent prompt doesn't show. |
| `VITE_SENTRY_DSN` | Sending error reports to Sentry. Set it for Production only. Without it, nothing is reported. |

## Where things are

| To change | Edit |
|---|---|
| Home page | `src/App.jsx` |
| Case studies | `src/pages/ArithmeTickCaseStudy.jsx`, `src/pages/QuizNightDramaCaseStudy.jsx` |
| Case study layout | `src/pages/CaseStudy.jsx`, `src/components/CaseResearch.jsx` |
| What error reports contain | `src/lib/errorReport.js` |
| Search descriptions and static text for case studies | `src/data/caseStudies.js` |
| Experience, testimonials and social links | `src/data/` |
| Privacy policy | `src/data/privacy.js` |
| CV file and pop-up | `public/Rachel Kenyani CV.pdf`, `src/components/CvModal.jsx` |
| Contact form | `src/components/ContactModal.jsx`, `api/contact.js` |
| Redirects and security headers | `vercel.json` |

## Adding a page

1. Add the route in `src/Root.jsx`.
2. Write its static version in `scripts/prerender.mjs`. Without this, the live site answers "Page not found".
3. Add it to `public/sitemap.xml`.

If the site starts using a new outside service, add it to the privacy policy too. The tests check this for services listed in `vercel.json`.

## Checks

GitHub runs the tests, lint, build and a security check of the packages on every push (`.github/workflows/checks.yml`).

## Deploying

Vercel publishes `main` to the live site and builds a preview for other branches.
