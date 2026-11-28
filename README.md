# CIS 3339 Homework 1: Student Management System (Vue 3 + Express + MongoDB)

Manage students, courses, and enrollments. Frontend: Vue 3 (Composition API), Vue Router, Pinia, built with Vite.
Backend: Express 5 + Mongoose. Data is stored in a local MongoDB database.

## Required software

- Node.js 20.19+ (or 22+) and npm
- MongoDB Community Edition running locally (no authentication, no Atlas)
- A modern web browser

## Environment variables

The real `.env` file is committed at `backend/.env`:

```
MONGODB_URI=mongodb://127.0.0.1:27017/cis3339_homework1
PORT=3000
```

No manual database setup is needed. The database, collections, and unique indexes are created automatically
at startup, even if the database does not exist yet.

## Install, build, and run

1. Start MongoDB Community Edition locally, for example:
   - macOS (Homebrew): `brew services start mongodb-community`
   - Windows: start the "MongoDB Server" service (or run `mongod`)
   - Linux: `sudo systemctl start mongod`
2. From the project root:

```bash
npm install        # installs root, backend/, and frontend/ dependencies
npm run build      # builds the Vue app into frontend/dist
npm start          # starts Express, which serves the API and the built app
```

3. Open **http://localhost:3000**

Refreshing any routed page (`/students`, `/courses`, `/enrollments`) works because Express falls back to `index.html`.

## Development mode (optional)

Run `npm run dev:backend` and `npm run dev:frontend` in two terminals, then open http://localhost:5173
(Vite proxies `/api` to port 3000).

## REST API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/students?search=` | List / search students (name or ID) |
| POST | `/api/students` | Add student (`name, studentId, phone, zip`) |
| DELETE | `/api/students/:id` | Delete student and their enrollments |
| GET | `/api/courses` | List courses |
| POST | `/api/courses` | Add course (`courseId, name`) |
| DELETE | `/api/courses/:id` | Delete course and its enrollments |
| GET | `/api/enrollments?course=:id` | Roster for a course |
| POST | `/api/enrollments` | Enroll (`student, course` ids) |

Status codes: 201 created, 400 validation error, 404 not found, 409 duplicate, 500 server error.

## Data integrity

- Unique indexes: `Student.studentId`, `Course.courseId`, and `Enrollment (student, course)`.
- Enrollments are created only for an existing student and course.
- Deleting a student or course also deletes its enrollments.
