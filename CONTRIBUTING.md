<div align="center">

**Developed by Syed Muhammad Tayyab**

# Contributing to Wanderframe

</div>

Thanks for wanting to improve Wanderframe. Small, focused pull requests are easiest to review.

## Set up

```bash
git clone https://github.com/Syed-Muhammad-Tayyab/wanderframe-v2.git
cd wanderframe-v2
npm install
npm run dev          # http://localhost:3000
```

Node.js 20.19+ or 22.12+ is required (`.nvmrc` pins 22).

## Before you open a pull request

1. `npm run lint` passes.
2. `npm run build` passes.
3. You checked your change at a phone width (about 390 px) and a desktop width.
4. You checked it with *reduce motion* turned on in your operating system.
5. New photos go through `scripts/optimize_images.py`; never commit originals into `public/`.
6. Destination facts must be verifiable. Add a source in the pull request description.

## Commit messages

Use short, present-tense summaries, for example `Add map to still waters page` or `Fix menu focus on Safari`.

## Content rules

- No invented destination facts, testimonials or reviews.
- Credit every photograph in `src/data/media.json` and `ASSETS.md`.
- Keep copy plain and specific: say what something is or does.

<div align="center"><sub>Developed by Syed Muhammad Tayyab</sub></div>
