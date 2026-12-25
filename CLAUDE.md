@AGENTS.md

# Taxi Service

Next.js (App Router, TypeScript, `src/`), Tailwind, shadcn/ui, Prisma, Supabase, Redux Toolkit, Zod, MapLibre GL. Serwist is installed for a later PWA step and is not configured.

## Commands

- `npm run dev`: dev server
- `npm run build` and `npm run lint`: must both pass before committing
- `npx prisma generate`: regenerate the client into `src/generated/prisma` (git-ignored)

## Layout

- `src/app/(rider)`, `(driver)`, `(operator)`: one route group per audience
- `src/app/api`: route handlers
- `src/components/ui` (shadcn), `map`, `shared`
- `src/lib/supabase` (browser and server clients), `db` (Prisma singleton), `validators` (Zod)
- `src/store`: Redux store, provider, RTK Query API

## Rules

- Client data uses Redux Toolkit with RTK Query. Do not add TanStack Query. Add endpoints with `api.injectEndpoints`.
- Server components by default. Add `"use client"` only where needed.
- Validate every API input with Zod.
- Money is integer paise. No floats.
- Never trust prices or user ids from the client. Compute prices on the server and take the user from the session.
- Secret keys only on the server. Never give them a `NEXT_PUBLIC_` prefix.
- Permission checks go in server code, because Prisma bypasses RLS.
- Use `AbortController` for search and slot-style requests.
- Make small commits.
