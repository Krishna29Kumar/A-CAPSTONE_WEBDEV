# HabitHub

HabitHub is a responsive habit tracker with daily check-ins, streak summaries, analytics, account settings, and an administrator area. The app is split into a React/Vite client and an Express/Mongoose API.

## Requirements

- Node.js 20 or newer and npm
- MongoDB locally or a MongoDB Atlas connection string

## Quick start

1. Copy `server/.env.example` to `server/.env` and configure the database and JWT secrets.
2. Copy `client/.env.example` to `client/.env` (the default API URL works for local development).
3. From the project root run:

```sh
npm run install:all
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API is at [http://localhost:5000](http://localhost:5000); its health route is `/api/health`.

The server waits for MongoDB before starting. Set `MONGO_URI` to a reachable database. For local MongoDB, use `mongodb://127.0.0.1:27017/habithub`.

## Environment

Required server settings are shown in `server/.env.example`:

- `MONGO_URI`: MongoDB connection URI.
- `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`: use two distinct, long random values.
- `ACCESS_TOKEN_EXPIRES_IN`, `REFRESH_TOKEN_EXPIRES_IN`: JWT durations, for example `15m` and `7d`.
- `CLIENT_URL`: allowed browser origin.
- `NODE_ENV`: use `production` to enable secure cookies.
- `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: used only by the admin seed command.

The client uses `VITE_API_URL` from `client/.env.example`. Never put server secrets in the client environment.

## Useful commands

```sh
npm run dev       # client and API together
npm run client    # Vite only
npm run server    # API only
npm run build     # client production build
npm run seed      # create/update admin account (requires server env)
npm --prefix server test
```

Register normal user accounts in the app. To create an administrator, set `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD` in `server/.env`, then run `npm run seed`. Public registration always assigns the `user` role.

## Features

- Registration, login, logout, short-lived access JWTs, rotating refresh JWTs in HttpOnly cookies, and session restoration.
- Habit create, read, update, delete, archive, restore, category search/filter, target values, and completion notes.
- One check-in per habit per UTC date, enforced by a MongoDB compound unique index and upsert logic.
- Dashboard overview, 7-day and 30-day reports, per-habit progress, and responsive Recharts visualizations.
- Admin overview, paginated/searchable members, registration details, and member activity.
- Responsive landing, auth, dashboard, habit, analytics, settings, and admin pages.

## Architecture

`client/src` contains React pages, shared UI, Context API auth state, and the fetch service. `server/src` follows MVC: Mongoose models define records, controllers handle HTTP, routes map endpoints, middleware checks access/errors, and services calculate streak and analytics data.

### Collections

- `User`: display name, normalized unique email, bcrypt hash, role, and hashed refresh token.
- `Habit`: owner, habit details, category/frequency, target, appearance, and archive status.
- `CheckIn`: owner/habit references, UTC date string, completion, measured value, and optional note.

### Authentication flow

Login/registration returns a short-lived access token for in-memory client use and sets a refresh token in an HttpOnly, SameSite=Strict cookie. The server stores only a SHA-256 hash of the current refresh token. Refresh rotates it; logout removes the stored hash. Protected API routes validate access tokens, and admin routes also require the `admin` role.

## Main API routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create a standard user |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/refresh` | Rotate session token |
| POST | `/api/auth/logout` | Revoke refresh session |
| GET/PUT | `/api/auth/me`, `/api/auth/profile` | Read/update profile |
| GET/POST | `/api/habits` | List/create habits |
| GET/PUT/DELETE | `/api/habits/:id` | Read/update/delete a habit |
| PATCH | `/api/habits/:id/archive` or `/unarchive` | Archive/restore |
| GET | `/api/checkins/today` | Today's habits and progress |
| POST | `/api/checkins` | Create/update today's progress |
| GET/DELETE | `/api/checkins/habit/:habitId`, `/api/checkins/:id` | History / remove today's check-in |
| GET | `/api/analytics/overview`, `/weekly`, `/monthly` | User analytics |
| GET | `/api/admin/overview`, `/users`, `/users/:id/activity` | Admin reporting |

Protected routes use `Authorization: Bearer <accessToken>`. Responses use `{ success, message, data }`; errors include `errors` where useful.

## Verification and deployment

Run `npm run build` and `npm --prefix server test`. MongoDB-backed authentication and CRUD need a reachable MongoDB URI. For deployment, serve the built client over HTTPS, set production secrets and `NODE_ENV=production`, configure the exact client origin, and use a managed MongoDB deployment with network access restricted to the server.

## Troubleshooting

- **API exits on startup:** check `MONGO_URI`, network access, and database credentials.
- **Browser cannot reach API:** confirm the API is running and `CLIENT_URL` / `VITE_API_URL` match the local ports.
- **Refresh sign-in fails:** allow cookies for the client/API setup and use HTTPS in production.
- **Admin access denied:** run `npm run seed` after setting `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
