# Rachel Kenyani Portfolio

A personal portfolio website built with React and Vite to showcase experience, selected projects, and contact channels.

## Tech Stack

- React 19
- Vite 7
- Sass
- Bootstrap + React Bootstrap
- Framer Motion

## Features

- Single-page portfolio with smooth section navigation
- Animated hero, experience timeline, projects grid, and contact section
- Project filtering and sorting
- Project action buttons: `View Research Doc` and `View on Behance`
- Resume preview via PDF link

## Getting Started

### Prerequisites

- Node.js 18+ (recommended LTS)
- npm or yarn

### Install

```bash
npm install
```

or

```bash
yarn
```

### Run in Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  components/
    Hero/
    TopNav/
    Experience/
      data/experience.js
    Projects/
      data/projects.js
      ui/ProjectCard.jsx
    Contact/
  assets/
  App.jsx
  main.jsx
```

## Content Updates

Common places to edit content:

- Projects data: `src/components/Projects/data/projects.js`
- Experience entries: `src/components/Experience/data/experience.js`
- Hero intro and resume link: `src/components/Hero/Hero.jsx`
- Contact links/email: `src/components/Contact/Contact.jsx`

### Project Link Fields

Each project supports these optional fields:

- `researchDoc`: Link to PDF/drive docs for research/case study details
- `href`: Main project link (used for Behance in current entries)
- `behance`: Optional explicit Behance URL (recommended for clarity)

If a project has either `researchDoc` or a PDF `href`, the UI shows `View Research Doc`.
If a project has a Behance URL (`behance` or Behance `href`), the UI shows `View on Behance`.

## Assets

Place images and PDFs in `src/assets/` and reference them in component/data files using `/src/assets/...`.

## Deployment

This app is static and can be deployed to platforms like:

- Vercel
- Netlify
- GitHub Pages (with Vite-compatible config)

Build output is generated in `dist/`.
