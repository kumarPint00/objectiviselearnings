# Objective Learning

A practical, browser-first 60-day learning journey across:

- Mind & Life
- Psychology
- Money
- Business
- Content & Attention
- Indian Business History

## Features

- 60 detailed lessons with real-world examples and practical exercises
- Daily learning workspace with reflection notes
- Six knowledge checks with immediate explanations
- Browser-based progress, bookmarks, notes, quiz history, and activity streaks
- Search, filters, responsive navigation, dark/light themes, and reduced-motion support
- Offline-ready service worker and exportable progress data

## Run locally

No build step or package installation is required.

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Storage and privacy

All learning data is stored in the visitor's browser using `localStorage`. There is no account, database, analytics SDK, or external data collection. Clearing browser data resets progress unless the learner exports a backup first.

## Deployment

The repository is configured for Vercel as a static site. Pushes to the connected production branch deploy automatically.

## Original visual

`assets/learning-hero.png` was generated specifically for this project.
