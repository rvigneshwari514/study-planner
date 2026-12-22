# Smart Study Planner
A MERN app where students plan study sessions, see reminders and track daily progress.

## Features
Register, login, logout; add, view, edit, delete sessions; Completed/Pending toggle; Due Now and Overdue labels; daily progress; protected pages; each user sees only their own data.

## Technologies
MongoDB Atlas, Mongoose, Express, React (Vite), React Router, Node.js, bcrypt, JWT.

## Setup (Node 18+)
1. `cd server && npm install`, copy `.env.example` to `.env`, fill it in, then `npm run dev`
2. In a second terminal: `cd client && npm install`, copy `.env.example` to `.env`, then `npm run dev`
3. Open http://localhost:5173

## Environment variables
Server: `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`. Client: `VITE_API_URL`.

## API endpoints
| Method | Path | Body / notes |
|---|---|---|
| POST | /api/auth/register | name, email, password |
| POST | /api/auth/login | email, password (returns token) |
| GET, POST | /api/sessions | list, create |
| GET, PUT, DELETE | /api/sessions/:id | view, update, delete |

Session routes need `Authorization: Bearer <token>`. Create body:
`{"subject":"Maths","topic":"Limits","studyDate":"2026-12-22","duration":45,"reminderTime":"18:30"}`

## Deployment
1. Atlas: create a free cluster and database user, allow network access, copy the connection string.
2. Render (Web Service): root `server`, build `npm install`, start `npm start`, add the server variables.
3. Vercel: root `client`, set `VITE_API_URL=https://<render-app>/api`.
4. Set Render's `CLIENT_URL` to the Vercel URL (no trailing slash).

Live link: _add here_

## Test login
_Register a demo account on the live app and write it here._

## Screenshots
_Add Login, Dashboard, Add Session and Progress summary._

## AI usage
| Prompt used | How I checked it / what I changed |
|---|---|
| "I want a mini project based on these requirements" (Claude, with the requirement PDF) | _your note_ |
| _your debugging prompt_ | _your note_ |
| _your README or testing prompt_ | _your note_ |
