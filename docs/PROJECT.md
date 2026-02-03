# Project Overview

## Structure
- `src/app`: App Router routes, layouts, and `globals.css`.
- `src/features`: Feature-level modules (UI, state, domain logic).
- `src/shared`: Shared components and utilities.
- `prisma`: Prisma schema, migrations, and `dev.db`.
- `public`: Static assets served from the site root.

## Configuration
- Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
- Prisma uses SQLite locally (`prisma/dev.db` by default).
