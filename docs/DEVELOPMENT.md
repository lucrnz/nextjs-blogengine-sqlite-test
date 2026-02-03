# Development Commands

## App
- `pnpm dev`: Run the dev server at `http://localhost:3000`.
- `pnpm build`: Create a production build (Turbopack enabled).
- `pnpm start`: Serve the production build.

## Quality
- `pnpm lint`: Run ESLint with Next.js rules.
- `pnpm format`: Format `src/` with Prettier.

## Database (Prisma)
- `pnpm db:generate`: Generate Prisma client.
- `pnpm db:migrate`: Create/apply dev migrations.
- `pnpm db:push`: Push schema changes without migrations.
- `pnpm db:studio`: Open Prisma Studio.
