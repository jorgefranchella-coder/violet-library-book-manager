# Violet Library

A student-friendly digital library prototype for searching, discovering, and reserving physical books.

## Features

- Search by title, author, or genre
- Reserve available books and join waitlists
- Personalized recommendations based on mock reading history
- Genre-aware AI-style book guide
- First-visit onboarding saved with `localStorage`
- Responsive light-mode interface for desktop, tablet, and mobile

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## Production builds

```bash
npm run build
```

The `docs/` directory contains the framework-free GitHub Pages edition. To regenerate it after UI changes, run the production server and then:

```bash
npm run build:pages
```

All book data and AI responses are mocked for demonstration purposes.
