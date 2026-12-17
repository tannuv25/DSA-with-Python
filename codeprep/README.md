# CodePrep

CodePrep is a frontend-only DSA question discovery and organization demo built with Next.js, TypeScript, Tailwind CSS, and Lucide.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — overview, featured topics, sample questions, difficulty levels, companies, and platforms
- `/questions` — searchable, filterable, sortable, paginated question library
- `/topics` and `/topics/[slug]` — topic collections and related questions
- `/companies` and `/companies/[slug]` — company-tagged practice collections

## Demo catalog

Question records are maintained in `data/questions.ts`; topic and company metadata are in `data/topics.ts` and `data/companies.ts`. Company tags are illustrative sample associations only and are not verified interview claims. Questions link to their original coding-platform pages. No solutions, descriptions, authentication, persistence, or code execution are included.

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
