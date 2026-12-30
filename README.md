# Pathshala — Full BPSC Learning Platform

A mobile-first BPSC preparation app built with MongoDB, Express, React and Node.js, featuring a complete BPSC content library and an admin content dashboard.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas database

## Setup
1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
   Optional: `ADMIN_EMAIL` and `ADMIN_PASSWORD` customise the seeded admin account.
2. Install dependencies from the project root:
   ```bash
   npm run install:all
   ```
3. Seed the full BPSC content library and admin account:
   ```bash
   npm run seed --prefix server
   ```
   This resets subjects, topics, lessons, quizzes and progress, then inserts the full library.
4. Start both applications:
   ```bash
   npm run dev
   ```
5. Open http://localhost:5173

The API runs at http://localhost:5000/api. The Vite development server proxies `/api` to Express.

## Demo access
- **Student:** register a new account in the app.
- **Admin:** `admin@pathshala.in` / `Admin@12345` (created by `npm run seed --prefix server`).
  Admin users get an **Admin** tab in the navigation and access to `/admin`.

## Full BPSC Content Library
Seeded curriculum covering BPSC Prelims and Mains:

| Area | Subjects |
| --- | --- |
| Polity & Governance | Indian Polity & Governance |
| History | Modern History of India, Ancient & Medieval India, Bihar Special |
| Geography & Environment | Geography of India & Bihar, Environment & Ecology |
| Economy & Science | Indian Economy, General Science |
| Mains & Aptitude | Ethics, Integrity & Aptitude (GS-IV), Essay, Report Writing & Hindi, Mental Ability & Reasoning |
| Current Affairs | Current Affairs & International Relations |

Library features:
- **Library hub (`/library`)** — syllabus statistics, keyword search, Prelims/Mains filters, subject explorer and paginated lesson list.
- **Subject guide (`/subjects/:slug`)** — topics with lesson reading times and topic/lesson filtering.
- **Lesson reader (`/lesson/:id`)** — structured sections, key facts, check-your-understanding question and completion tracking.
- **Practice room (`/practice`)** — 16 subject-wise sets and full BPSC Prelims mocks with 130 explained questions, filterable by subject and stage.

## Admin Content Dashboard (`/admin`)
Role-protected (`requireAdmin`) content management with tabs for:
- **Overview:** content KPIs, per-subject breakdown, publish status and quick actions.
- **Subjects / Topics / Lessons / Quizzes:** search, create, edit, publish/unpublish and delete (with cascade cleanup).
- **Users:** view accounts and promote/demote admins (protects the last admin).

## Main API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/library`, `GET /api/search?q=`
- `GET /api/subjects`, `GET /api/subjects/:slug/topics`
- `GET /api/lessons?q=&subject=&stage=&page=&limit=`, `GET /api/lessons/:id`
- `GET /api/quizzes?subject=&stage=`, `GET /api/quizzes/:id`, `POST /api/quizzes/:id/submit`
- `POST /api/progress/lessons/:lessonId/complete`, `GET /api/progress/me`
- Admin (`Bearer` token with `role: admin`):
  - `GET /api/admin/overview`
  - `GET/POST /api/admin/subjects`, `PUT/DELETE /api/admin/subjects/:id`
  - `GET/POST /api/admin/topics`, `PUT/DELETE /api/admin/topics/:id`
  - `GET/POST /api/admin/lessons`, `PUT/DELETE /api/admin/lessons/:id`
  - `GET/POST /api/admin/quizzes`, `PUT/DELETE /api/admin/quizzes/:id`
  - `GET /api/admin/users`, `PATCH /api/admin/users/:id/role`

## Deploying to Vercel
The repo is configured for full-stack Vercel deployment (`vercel.json`, `api/index.js`, npm workspaces):
- Frontend: Vite build from `client`, SPA rewrites to `index.html`.
- API: `/api/(.*)` rewrites to the serverless Node function `api/index.js`.
- Set `MONGO_URI` (hosted MongoDB, e.g. MongoDB Atlas) and `JWT_SECRET` in Vercel → Project → Settings → Environment Variables.
- In MongoDB Atlas → **Network Access**, allow Vercel's serverless egress IPs (or `0.0.0.0/0` for testing) — otherwise API requests fail with `Database unavailable`.
- Seed the hosted database once with `MONGO_URI="<atlas-uri>" npm run seed --prefix server`.
- Optionally set `CLIENT_ORIGIN` to your production URL; when unset, CORS allows any origin.

## Notes before production
- Content is a study-oriented BPSC curriculum compilation; verify current affairs and exam notifications against official BPSC sources.
- Configure HTTPS, secure cookie/token strategy, rate limiting, request validation, logging and backups before public launch.
- JWT is stored in localStorage in this starter for simplicity; consider httpOnly cookies for production.
