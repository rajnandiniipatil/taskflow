# TaskFlow

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%26%20Mongoose%209-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=flat-square&logo=render&logoColor=000000)

TaskFlow is a full-stack MERN (MongoDB, Express, React, Node.js) task management web application built for calm, focused daily execution. It combines JWT-based authentication, user-isolated CRUD APIs, real-time workspace analytics, and a clean editorial interface deployed across Vercel, Render, and MongoDB Atlas.

---

## Live Demo

| Service | Link |
|---|---|
| **Frontend (Vercel)** | https://taskflow-seven-chi-59.vercel.app |
| **Backend API (Render)** | https://taskflow-6hkx.onrender.com |
| **Backend Health Check** | https://taskflow-6hkx.onrender.com/api/health |
| **GitHub Repository** | https://github.com/rajnandiniipatil/taskflow |

> **Note:** The backend runs on Render's free tier, so the first request after a period of inactivity may take 30–60 seconds while the server wakes up.

---

## Project Overview

TaskFlow gives users a personal workspace to organize daily priorities, track completion momentum, and filter work cleanly by status, priority, and title search.

- Every authenticated request carries a Bearer JWT validated on the server (`authMiddleware.js`), scoping all queries and mutations strictly to `req.user._id`.
- The dashboard aggregates live completion progress (`Total`, `Pending`, `In Progress`, `Completed`) alongside the 5 most recent tasks, while the **My Tasks** page supports debounced search, status/priority filtering, and modal-driven creation, editing, and deletion.

---

## Key Features

- **Secure JWT Authentication**
  - Account registration and login backed by `bcryptjs` password hashing (`pre('save')` hook) and signed JWTs (`jsonwebtoken`).
  - Passwords are excluded from queries by default (`select: false`) and never returned in API responses.
  - Persistent sessions verified on load via `GET /api/auth/me`, with automatic logout on `401` token expiration.
  - Show/Hide password toggles on Login and Create Account forms.
- **Workspace Dashboard**
  - Personalized welcome hero displaying real-time completion percentage and progress bar.
  - Live task status counts (**Total Tasks**, **Pending**, **In Progress**, **Completed**).
  - **Recent Tasks** summary (up to 5 latest items) and guided empty state when no tasks exist.
- **Task Management (`My Tasks`)**
  - Create and edit tasks via accessible modal dialogs (`TaskForm`) with validation on title, description, status, priority, and due date.
  - Safe deletion with confirmation dialog (`ConfirmModal`).
  - Automatic **Overdue** indicator for incomplete tasks past their due date.
  - Debounced search (`300ms`) paired with Status (`Pending`, `In Progress`, `Completed`) and Priority (`Low`, `Medium`, `High`) filters.
- **Defensive Backend & Error Handling**
  - Express `10kb` JSON body limit, ObjectId validation (`mongoose.isValidObjectId`), NoSQL query-injection type checks, and centralized `{ message }` error responses.
- **Responsive Interface**
  - Desktop top navigation bar, collapsible mobile drawer below `768px`, and responsive grid layouts for tablet and mobile screens.

---

## Screenshots

Screenshots will be added soon.

---

## Technology Stack

### Frontend
- **React 19** (`react`, `react-dom`)
- **Vite 8** (`@vitejs/plugin-react`, `vite`)
- **React Router DOM 7** (`BrowserRouter`, `Routes`, `NavLink`, `Outlet`)
- **Axios** (shared instance with request/response interceptors)
- **CSS3** (custom responsive design system using `Newsreader` & `DM Sans`)
- **Oxlint** (frontend linting)

### Backend
- **Node.js** & **Express 5**
- **MongoDB Atlas** & **Mongoose 9**
- **jsonwebtoken** (JWT signing and verification)
- **bcryptjs** (password salting & hashing)
- **cors** & **dotenv**

### Hosting & Deployment
- **Frontend:** Vercel (`client/vercel.json` SPA rewrites)
- **Backend:** Render Web Service
- **Database:** MongoDB Atlas

---

## Application Architecture

```text
┌───────────────────────────┐         HTTPS + JSON          ┌───────────────────────────────┐
│   React SPA (Vercel)      │ ────────────────────────────▶ │  Express 5 API (Render)       │
│                           │   Authorization: Bearer JWT   │                               │
│ - React Router 7          │ ◀──────────────────────────── │ - CORS (CLIENT_URL origin)    │
│ - AuthContext             │                               │ - authRoutes & taskRoutes     │
│ - Axios Interceptors      │                               │ - protect JWT Middleware      │
└───────────────────────────┘                               │ - Centralized errorMiddleware │
                                                            └───────────────┬───────────────┘
                                                                            │ Mongoose 9 ODM
                                                                            ▼
                                                            ┌───────────────────────────────┐
                                                            │        MongoDB Atlas          │
                                                            │  - users (unique email index) │
                                                            │  - tasks (user index)         │
                                                            └───────────────────────────────┘
```

1. **Client Layer (`client/src`):** `AuthContext` manages login, registration, logout, and initial session restoration via `/api/auth/me`. `api/axios.js` reads `VITE_API_URL` (falling back to `http://localhost:5000/api` locally) and attaches the stored JWT on every request.
2. **Routing & Protection (`server/routes`, `server/middleware`):** Public routes handle `/api/health`, `/api/auth/register`, and `/api/auth/login`. Every `/api/tasks` route passes through `protect`, which verifies the JWT and attaches `req.user`.
3. **Data & Ownership (`server/controllers`, `server/models`):** Task queries and mutations always filter by `{ user: req.user._id }`, validate inputs explicitly, and check `mongoose.isValidObjectId` before querying. Note that `/api/tasks/stats` is registered before `/api/tasks/:id` so `"stats"` is not matched as an `:id` parameter.

---

## Project Folder Structure

```text
taskflow-mern-task-management/
├── client/                         # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js            # Axios instance, JWT interceptor & error helper
│   │   ├── components/
│   │   │   ├── Alert.jsx
│   │   │   ├── AppLayout.jsx
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskItem.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Tasks.jsx
│   │   ├── utils/
│   │   │   └── format.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/                         # Express + Mongoose backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── docs/
│   ├── CODE0_ACTIVITIES.md
│   └── TEST_RESULTS.md
├── .gitignore
└── README.md
```

---

## Installation and Setup

### Prerequisites
- **Node.js** (v18+ recommended; tested on v24.x)
- **npm**
- A **MongoDB Atlas** cluster (or local MongoDB instance)

### 1. Clone the Repository

```bash
git clone https://github.com/rajnandiniipatil/taskflow.git
cd taskflow
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

---

## Environment Variables

Create `.env` files inside `server/` and `client/` using the provided `.env.example` templates. Do not commit `.env` files to Git.

### Backend (`server/.env`)

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string_here
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

| Variable | Description |
|---|---|
| `PORT` | Port the Express server listens on (`5000` locally) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign and verify JWT tokens |
| `JWT_EXPIRES_IN` | JWT expiration window (e.g., `7d`) |
| `CLIENT_URL` | Allowed frontend origin(s) for CORS (comma-separated supported) |

### Frontend (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL for backend API requests (defaults to `http://localhost:5000/api` if omitted) |

---

## Running the Application Locally

Start the backend and frontend in separate terminals:

### Terminal 1 — Backend (`server/`)

```bash
cd server
npm run dev
```

Runs with `nodemon` at `http://localhost:5000` (`npm start` runs `node server.js` for production).

### Terminal 2 — Frontend (`client/`)

```bash
cd client
npm run dev
```

Runs Vite dev server at `http://localhost:5173`.

### Additional Frontend Scripts

```bash
cd client
npm run lint     # Run oxlint checks
npm run build    # Build production bundle to client/dist
npm run preview  # Preview the production build locally
```

---

## API Overview

Base path: `/api` (local: `http://localhost:5000/api`, production: `https://taskflow-6hkx.onrender.com/api`)

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/api/health` | No | Service health check |
| `POST` | `/api/auth/register` | No | Register a new user and return `{ user, token }` |
| `POST` | `/api/auth/login` | No | Authenticate user and return `{ user, token }` |
| `GET` | `/api/auth/me` | Yes (Bearer JWT) | Return the authenticated user's profile |
| `GET` | `/api/tasks/stats` | Yes (Bearer JWT) | Return `{ total, pending, inProgress, completed, recentTasks }` |
| `GET` | `/api/tasks` | Yes (Bearer JWT) | List user's tasks (`?search=`, `?status=`, `?priority=`) |
| `POST` | `/api/tasks` | Yes (Bearer JWT) | Create a new task |
| `PUT` | `/api/tasks/:id` | Yes (Bearer JWT) | Update an owned task (validates ObjectId & ownership) |
| `DELETE` | `/api/tasks/:id` | Yes (Bearer JWT) | Delete an owned task (validates ObjectId & ownership) |

---

## Future Improvements

- Add pagination and custom sorting options (due date, priority, created date) on **My Tasks**.
- Add task categories/tags and subtasks for finer organization.
- Add automated unit/integration tests (Jest + Supertest) and end-to-end UI tests (Playwright).
- Add email-based password reset and user profile settings.
