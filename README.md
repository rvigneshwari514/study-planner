# Smart Study Planner

A MERN Stack application that helps students organise study sessions, set in-app reminders and track daily learning progress.

## Live Application

- Frontend: https://study-planner-one-rose.vercel.app
- Backend API: https://study-planner-5sbv.vercel.app/api
- GitHub Repository: https://github.com/rvigneshwari514/study-planner

## Features

- Student registration, login and logout
- Create, view, edit and delete study sessions
- Mark sessions as Completed or Pending
- Due Now and Overdue reminder labels
- Dashboard showing today's sessions
- Daily progress summary
- Protected pages using JWT authentication
- Each user can access only their own sessions

## Technologies Used

- MongoDB Atlas
- Mongoose
- Express.js
- React.js (Vite)
- Node.js
- React Router
- bcrypt
- JSON Web Token (JWT)
- Fetch API

## Project Structure

- client – React frontend
- server – Express backend

## Local Setup

1. Clone this repository.
2. Run `cd server && npm install`.
3. Copy `.env.example` to `.env` inside the server folder.
4. Add the required server environment variables.
5. Run `npm run dev` inside the server folder.
6. Open another terminal and run `cd client && npm install`.
7. Copy `.env.example` to `.env` inside the client folder.
8. Set the frontend API URL.
9. Run `npm run dev` inside the client folder.
10. Open http://localhost:5173.

## Environment Variables

Server:
- PORT
- MONGO_URI
- JWT_SECRET
- CLIENT_URL

Client:
- VITE_API_URL

Do not upload real environment variable values or passwords.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/sessions | Get sessions |
| POST | /api/sessions | Create session |
| GET | /api/sessions/:id | Get one session |
| PUT | /api/sessions/:id | Update session |
| DELETE | /api/sessions/:id | Delete session |

Session endpoints require a valid JWT token.

## Test Login

Create a separate demo account using the Register page.

No shared demo credentials are provided. Create your own account using the Register page to test the application.

Do not publish your personal account password.

## Screenshots

Add these screenshots to a folder named `screenshots`:

1. Login page
2. Dashboard
3. Add Session page
4. Edit Session page
5. Reminder status
6. Daily Progress summary

## AI Tools and Prompts

AI tools used: ChatGPT and Google Gemini.

| Prompt | How the output was checked |
|---|---|
| Help me build a Smart Study Planner using the MERN Stack according to my project requirements. | Checked the generated features against the project requirements. |
| Help me debug the Failed to fetch error between my React frontend and Express backend. | Checked the deployment URLs and tested the live application. |
| Help me prepare a README for my MERN Stack Smart Study Planner project. | Reviewed the README and corrected the deployment links and environment variable names. |

AI-generated code and suggestions were reviewed and tested during development.

## Deployment

- Frontend deployed on Vercel.
- Backend deployed on Vercel.
- Database hosted on MongoDB Atlas.

## Author

Individual MERN Stack Mini Project.
