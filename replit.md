# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### company-website (/)
- **Type**: react-vite
- **Purpose**: Corporate logistics and contracting company website for Al-Majd Transport & Contracting Co.
- **Stack**: React, Vite, Tailwind CSS, framer-motion, react-hook-form, zod, lucide-react
- **Theme**: Dark navy (#0a1628) + lime-green (#7bc242) accent — modeled after AFCO Contracting Co. style
- **Sections**: Navbar, Hero (photo grid), Stats, About, Services (6), Why Choose Us, Projects (3), Industries, Clients, Contact Form, Footer
- **No backend required** — contact form uses client-side validation with toast feedback
