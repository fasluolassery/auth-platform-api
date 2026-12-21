# Auth Platform API

Authentication and user management REST API built with Express 5, TypeScript, Prisma ORM, and PostgreSQL.

## Tech Stack

- **Runtime & Framework:** Node.js, Express 5, TypeScript
- **Database & ORM:** PostgreSQL, Prisma ORM (`@prisma/client`)
- **Auth & Validation:** JWT (`ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`), HTTP-only cookies, `bcrypt`, Zod
- **Tooling:** ESLint, Prettier, `ts-node-dev`

## Project Structure

```text
prisma/
  schema.prisma        # User model with Role enum (USER, ADMIN) and block status
  migrations/          # Prisma SQL migrations
src/
  common/              # HTTP status constants, error classes, Express type extensions
  config/              # Env, DB, DI container, cookie configuration
  controllers/         # Auth, User, Admin controllers
  middlewares/         # Auth, role-based access, validation, error handler
  repositories/        # User data access
  routes/              # Express route definitions
  services/            # Business logic
  utils/               # bcrypt & JWT helpers
  validators/          # Zod schemas
  app.ts               # Express app and entry point
```

## API Route Groups

- `/api/auth` — Registration, login, token refresh, and logout
- `/api/users` — Authenticated user endpoints
- `/api/admin` — Admin user administration

## Environment Variables

Validated at startup via Zod (`src/validators/env.validator.ts`):

| Variable | Required | Default |
| --- | --- | --- |
| `DATABASE_URL` | Yes | — |
| `ACCESS_TOKEN_SECRET` | Yes | — |
| `REFRESH_TOKEN_SECRET` | Yes | — |
| `PORT` | No | `3000` |

## Getting Started

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

## Scripts

- `npm run dev` — Start development server (`src/app.ts`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled server (`dist/app.js`)
- `npm run lint` — Run ESLint
- `npm run format` — Format code with Prettier
