# CadetDrill

CadetDrill is an AFCAT and CDS practice app built with Next.js App Router, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and NextAuth.

## Features

- 328 AFCAT Numerical Ability questions organized by topic.
- 18 complete AFCAT source tests with 100 questions per paper, including English, General Awareness, Numerical Ability, and reasoning questions.
- AFCAT full tests have a two-hour countdown and submit automatically when time expires; topic drills remain untimed.
- Original AFCAT question-paper and practice PDFs are available from the full-test question view for figure-based items.
- Question palette, review marks, saved answers, and session review.
- Guest practice saved in browser localStorage.
- Optional Google and GitHub sign-in; signed-in attempts are saved to PostgreSQL.
- AFCAT practice tracks answers without scoring because that bank has no complete answer key.
- 1,667 CDS Elementary Mathematics questions across 28 chapters, with timed chapter tests and answer explanations.

## Run locally

Requires Node.js 18.18 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), choose guest mode, and open either AFCAT practice or CDS maths. Guest practice does not need a database or OAuth credentials.

The public home page showcases the available tracks. Use `/practice` to choose an exam.

## Signed-in progress

Copy `.env.example` to `.env`, then set `DATABASE_URL`, `DIRECT_URL`, and `NEXTAUTH_SECRET`. Run:

```bash
npm run db:push
npm run dev
```

Configure either Google or GitHub OAuth variables in `.env` to enable those sign-in buttons. Callback URLs are:

```text
http://localhost:3000/api/auth/callback/google
http://localhost:3000/api/auth/callback/github
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run typecheck` | Check TypeScript |
| `npm run build` | Generate Prisma client and build for production |
| `npm start` | Start the production build |
| `npm run db:push` | Apply the Prisma schema to PostgreSQL |
| `npm run db:migrate` | Create and apply a development migration |
| `npm run db:studio` | Open Prisma Studio |

The original static version is kept under `legacy-static/` as a reference. The Stitch exports remain under `screens/`.
