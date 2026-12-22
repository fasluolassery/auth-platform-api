# Auth Platform API

Authentication and user management REST API with short-lived access tokens, cookie-based refresh, role-based access control and account blocking. Built with Express 5, TypeScript, Prisma and PostgreSQL.

![TypeScript](https://img.shields.io/badge/TypeScript-18181B?style=flat-square&logo=typescript&logoColor=white)
![Express 5](https://img.shields.io/badge/Express%205-18181B?style=flat-square&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18181B?style=flat-square&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-18181B?style=flat-square&logo=prisma&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-18181B?style=flat-square&logo=zod&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-18181B?style=flat-square&logo=jsonwebtokens&logoColor=white)

---

## Highlights

- **Two-token auth.** A 15-minute access token is sent as a Bearer header. A 7-day refresh token lives in an HTTP-only cookie and is exchanged for new access tokens.
- **Role-based access.** `USER` and `ADMIN` roles, enforced per route by a composable `requireRole([...])` middleware.
- **Account blocking.** Admins can block and unblock users. Every authenticated request, login and refresh rechecks the block, so a block takes effect immediately rather than when a token expires.
- **Validation at the edge.** Zod schemas validate every request body, with strict objects that reject unknown fields. The environment is also validated with Zod at startup, so a missing secret fails fast.
- **Layered architecture.** Routes, controllers, services and repositories each have one job. Dependencies are wired by constructor injection in a single composition root.
- **Typed error model.** Domain errors (`ConflictError`, `UnauthorizedError`, `NotFoundError` and others) map to a consistent JSON error response in one central handler.

## Architecture

```text
request
  -> route          validate(schema), authMiddleware, requireRole([...])
  -> controller     HTTP in and out: status codes, cookies, response shape
  -> service        business rules: hashing, token issue, block checks
  -> repository     data access through Prisma
  -> PostgreSQL
errors from any layer -> errorHandlerMiddleware -> { success, message, code, details }
```

```text
prisma/
  schema.prisma          User model, Role enum (USER, ADMIN), isBlocked flag
  migrations/            SQL migrations
src/
  app.ts                 Express app, CORS, routers, error handler
  config/                env, Prisma client, composition root, cookie options
  controllers/           auth, user, admin
  services/              business logic
  repositories/          user data access
  middlewares/           auth, requireRole, validate, error handler
  validators/            Zod schemas for requests and env
  common/                error classes, HTTP status constants, Express type extensions
  utils/                 bcrypt and JWT helpers
```

## API

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/signup` | Public | Register a user |
| `POST` | `/api/auth/login` | Public | Log in, returns an access token and sets the refresh cookie |
| `POST` | `/api/auth/refresh-token` | Refresh cookie | Issue a new access token |
| `POST` | `/api/auth/logout` | Public | Clear the refresh cookie |
| `GET` | `/api/users/me` | User | Get the current profile |
| `PUT` | `/api/users/me` | User | Update the current profile |
| `DELETE` | `/api/users/me` | User | Delete the current account |
| `GET` | `/api/admin/users` | Admin | List users |
| `GET` | `/api/admin/users/:id` | Admin | Get a user |
| `PATCH` | `/api/admin/users/:id` | Admin | Toggle a user's blocked status |

All errors share one shape:

```json
{ "success": false, "message": "Invalid credentials", "code": "UNAUTHORIZED" }
```

## Getting started

Requires Node.js 18 or later and PostgreSQL.

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

Create a `.env` file in the project root:

| Variable | Required | Default |
| --- | --- | --- |
| `DATABASE_URL` | Yes | |
| `ACCESS_TOKEN_SECRET` | Yes | |
| `REFRESH_TOKEN_SECRET` | Yes | |
| `PORT` | No | `3000` |

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server |
| `npm run lint` | Lint with ESLint |
| `npm run format` | Format with Prettier |
