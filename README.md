# Shakibul Islam — Portfolio

A modular Next.js portfolio with a CMS-ready content layer, mock contact handler, and an in-app integration guide.

## Getting Started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Backend / API integration docs

The full integration guide lives at **[/docs](http://localhost:3000/docs)** in the running app. It covers:

- Environment variables (`.env.local`)
- Content API contract (`GET /content`)
- Contact API contract (`POST /contact`)
- Local mock modes and fallbacks
- Debugging with `/api/health`, `/api/cms/[...path]`, and `DEBUG_API=true`

No backend is required to run the site. Without one, content comes from `lib/content/local.ts` and contact submissions are handled by the mock endpoint at `app/api/contact/route.ts`.

## Pages

- `/` — Home
- `/services` — Services
- `/skills` — Skills
- `/works` — Selected work
- `/experience` — Experience
- `/about` — About
- `/resume` — Resume
- `/contact` — Contact form
- `/docs` — Backend integration docs

## Scripts

```bash
pnpm dev        # Development server
pnpm build      # Production build
pnpm start      # Start production server
pnpm lint       # ESLint
pnpm typecheck  # TypeScript check
```
