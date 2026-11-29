<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# WedPlan — agent memory

## User's standing commands (must follow every time)

Original Bangla text (verbatim):

1. jetuku command ami tomke dibo thik tototuku implement korba...kino prokarer extra kisu korba na amar command chara...

2. beginer friendly code implement korba kono complex code or intermediate code use korba na..code korba akdom simple and fresh..extra kono kisu implement korba na...

3. shadcn use korba as a component..ar ami je je part er upor kaj korte bolbo shudhu oigulate kaaj korba...

4. all component only components folder e rakhba..dorkar hole components folder e alada alada folder banaya tarpor shajaya rakhba jate bujhte easy hoy..

Meaning:

1. Implement exactly the command given — nothing extra without permission.
2. Beginner-friendly, simple, fresh code. No complex or intermediate patterns.
3. Use shadcn components. Work only on the parts the user points to.
4. Put all components under `src/components`; create subfolders there when it improves readability.

## Current folder state

- Client-only Next.js 16 App Router scaffold. No WedPlan pages/auth/API routes yet.
- `src/app` — only `layout.tsx`, `page.tsx` (default template), `globals.css`, `favicon.ico`.
- `src/components/ui` — 63 installed shadcn/ui primitives. `src/components` has no other subfolders yet.
- `src/hooks` — `use-mobile.ts`, `use-highlighted-code.ts`.
- `src/lib` — `utils.ts`, `highlighter.tsx`.
- Backend (Express + MongoDB + Better Auth + Stripe) is a **separate repo**. Do not add server code here unless told.
- `.env*` is gitignored; never commit secrets.

## Commands

```bash
npm run dev      # next dev (Turbopack)
npm run build    # next build
npm run start    # next start
npm run lint     # eslint (no args)
npx tsc --noEmit # typecheck — no dedicated script
```

No test script/suite. Windows/PowerShell shell.

## Architecture facts

- Path alias `@/*` → `./src/*`.
- Tailwind **v4 CSS-first**: config lives in `src/app/globals.css`; no `tailwind.config.*`.
- `components.json`: shadcn style `base-nova`, RSC on, neutral base, lucide icons, `ui` alias `@/components/ui`. Add components with `npx shadcn@latest add <name>`.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, `reactCompiler`, and Turbopack CSS loading — use newer conventions (e.g. `LayoutProps<"/">` in `layout.tsx`), not older Next patterns.

## Build scope (assignment brief, high level)

Role-based wedding planning platform: public home and browse-services pages, sign in/up, customer/vendor/admin dashboards, service CRUD with admin approval, booking requests, Stripe premium gated by webhook. Collections: `users`, `services`, `bookings`, `transactions`. Responsive, wedding-themed UI.
