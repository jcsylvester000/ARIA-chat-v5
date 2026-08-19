# Aria V5

A customized AI chat application for **Grid** — built with Next.js (App Router),
React, and TypeScript. Aria connects to a [getCody](https://meetcody.ai) bot and
saves every conversation, per user, to a Neon Postgres database.

It ships in two forms:

- **Fullscreen chat window** — `/chat`, with a conversation-history sidebar.
- **Floating chat widget** — a launcher bubble that expands into a compact chat
  panel. See it in context on the public demo page at `/demo`.

## What Aria talks about

Philippine retail market strategy and leasing/risk planning, Valenzuela City
labor-market and workforce intelligence, small-business e-commerce operations,
training foundations for digital roles, and Grid's strategic real-estate topics.

## Features

- Email + password sign up / sign in (bcrypt hashing, JWT httpOnly cookie session)
- Streaming replies (word-by-word) proxied from getCody's SSE stream
- Per-user conversation storage in Neon Postgres — conversations are private to
  each account and never shared
- getCody conversation memory: each saved conversation maps to a getCody
  `conversation_id`, so the bot keeps context within a session
- Light / dark theme

## Tech stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4
- `@neondatabase/serverless` (Postgres over HTTP — serverless friendly)
- `bcryptjs` (password hashing) · `jose` (JWT sessions)

## Getting started (local)

```bash
npm install
cp .env.example .env.local   # then fill in your values
npm run dev
```

Open http://localhost:3000 — you'll be sent to the sign-in page. Create an
account, and you'll land in the fullscreen chat. The database tables are created
automatically on first request.

### Environment variables

| Variable        | Description                                            |
| --------------- | ------------------------------------------------------ |
| `DATABASE_URL`  | Neon Postgres pooled connection string                 |
| `CODY_API_KEY`  | getCody API key (Bearer token)                         |
| `CODY_BOT_ID`   | getCody bot id                                         |
| `AUTH_SECRET`   | Random string used to sign session cookies (`openssl rand -hex 32`) |

## Deploying to Netlify

1. Push this repository to GitHub.
2. In Netlify, **Add new site → Import from GitHub** and pick the repo.
3. Netlify auto-detects Next.js (`netlify.toml` + `@netlify/plugin-nextjs`).
4. Add the four environment variables above under **Site settings → Environment
   variables**.
5. Deploy.

## Data model

- `users` — id, email (unique), password_hash, created_at
- `conversations` — id, user_id, cody_conversation_id, title, timestamps
- `messages` — id, conversation_id, role (`user` | `assistant`), content, created_at

## Project layout

```
app/
  api/
    auth/{register,login,logout,me}/route.ts   # auth endpoints
    conversations/route.ts                     # list / create
    conversations/[id]/route.ts                # messages / delete
    chat/route.ts                              # streaming send (SSE proxy)
  chat/page.tsx                                # fullscreen chat (protected)
  demo/page.tsx                                # public host page w/ widget
  login/ register/                             # auth pages
lib/
  db.ts        # Neon client + schema bootstrap
  auth.ts      # hashing, JWT, session cookie
  cody.ts      # getCody API wrapper + SSE parsing
  useAriaChat.ts  # shared client chat hook
components/    # UI (chat window, widget, sidebar, composer, …)
middleware.ts # route protection
```

> **Security note:** the development getCody key and Neon connection string were
> provided for building this first phase and should be **rotated** before going
> to production. Never commit real secrets — `.env.local` is gitignored.
