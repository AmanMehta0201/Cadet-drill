# CadetDrill

CadetDrill is a standalone AFCAT Numerical Ability practice app built with the same core stack as the Kaiseki project: Next.js App Router, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and NextAuth.

## Features

- 190 structured questions across 17 topics, with PYQ and practice-set labels.
- Topic-wise drills and a mixed 50-question Numerical Ability mock.
- Question palette, review marks, saved answers, and session review.
- Guest practice saved in browser localStorage.
- Optional Google and GitHub sign-in; signed-in attempts are saved to PostgreSQL.
- No answer scoring until the question bank has a complete answer key.

## Run locally

Requires Node.js 18.18 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), choose **Use guest mode**, and open AFCAT practice. Guest practice does not need a database or OAuth credentials.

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
