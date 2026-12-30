# TaskFlow

![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat-square&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas%20%26%20Mongoose%209-47A248?style=flat-square&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)

TaskFlow is a full-stack MERN (MongoDB, Express, React, Node.js) task management web application with JWT authentication, per-user task isolation, live progress statistics, and search/filtering.

- **Live Frontend (Vercel):** https://taskflow-seven-chi-59.vercel.app
- **Live Backend (Render):** https://taskflow-6hkx.onrender.com (Health check: [`/api/health`](https://taskflow-6hkx.onrender.com/api/health))

> **Note:** Render's free tier sleeps after inactivity, so the first API request may take 30–60 seconds to wake up.

---

## Features and Functionality

- **User Authentication:** Register and log in securely with `bcryptjs` password hashing and JWT tokens, persistent session restoration (`/api/auth/me`), protected routes, and Show/Hide password toggles.
- **Dashboard Overview:** Personalized greeting, completion progress bar, live counts (**Total Tasks**, **Pending**, **In Progress**, **Completed**), and the 5 most recent tasks.
- **Task CRUD Operations:** Create, edit, and delete tasks via modals with **Title**, **Description**, **Status** (`Pending`, `In Progress`, `Completed`), **Priority** (`Low`, `Medium`, `High`), and **Due Date** (with automatic overdue indicator).
- **Search & Filtering:** Debounced title search combined with status and priority filters on the **My Tasks** page.
- **Access Control & Validation:** Every task query and mutation is scoped to the authenticated user (`req.user._id`), with ObjectId validation and centralized JSON error handling.
- **Responsive UI:** Top navigation bar on desktop and collapsible menu drawer on mobile (`<= 768px`).

---

## Technologies Used

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, React Router DOM 7, Axios, Custom CSS (`Newsreader` & `DM Sans`) |
| **Backend** | Node.js, Express 5, Mongoose 9, `jsonwebtoken`, `bcryptjs`, `cors`, `dotenv` |
| **Database** | MongoDB Atlas |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## Application Architecture

```text
React SPA (Vercel) ──[ HTTPS + Bearer JWT ]──▶ Express 5 API (Render) ──[ Mongoose 9 ]──▶ MongoDB Atlas
```

- **`client/`**: React + Vite SPA using `AuthContext` for session state and `api/axios.js` interceptors to attach JWT tokens and handle `401` redirects.
- **`server/`**: Express REST API with `authRoutes` (`/api/auth/*`), `taskRoutes` (`/api/tasks/*`), `protect` JWT middleware, input/ObjectId validation, and `errorMiddleware`.

---

## Setup and Installation

### Prerequisites
- Node.js (v18+) and npm
- MongoDB Atlas cluster (or local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/rajnandiniipatil/taskflow.git
cd taskflow
```

### 2. Install dependencies
```bash
cd server && npm install
cd ../client && npm install
```

### 3. Configure environment variables
Create `.env` files in `server/` and `client/` using `.env.example` as a guide (never commit `.env` files):

**`server/.env`**
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string_here
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**`client/.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

---

## How to Run the Application

Run the backend and frontend in two separate terminals:

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd server
npm run dev
```

```bash
# Terminal 2 — Frontend (http://localhost:5173)
cd client
npm run dev
```

Optional frontend checks:
```bash
cd client
npm run lint
npm run build
```

---

## Screenshots

### Dashboard Overview

| Upper Hero & Progress | Statistics & Recent Tasks |
| :---: | :---: |
| ![TaskFlow Dashboard Hero](screenshots/dashboard.jpg) | ![TaskFlow Dashboard Statistics](screenshots/dashboard-stats.png) |
| **Dashboard Hero** — Welcome banner, quick actions & progress bar | **Dashboard Stats** — Live status counts & recent tasks list |

### Task Management & Modal

| My Tasks & Filters | Task Cards List |
| :---: | :---: |
| ![TaskFlow My Tasks](screenshots/tasks.png) | ![TaskFlow Task Cards](screenshots/tasks-list.png) |
| **My Tasks** — Task collection header, search & status/priority filters | **Task List** — Priority/status badges, due dates, Edit & Delete actions |

### Authentication & Add Task Modal

| Login Page | Create Account Page |
| :---: | :---: |
| ![TaskFlow Login](screenshots/login.jpg) | ![TaskFlow Register](screenshots/register.jpg) |
| **Login** — Email, password visibility toggle & validation | **Register** — Account creation with password confirmation |

| Add Task Modal |
| :---: |
| <img src="screenshots/add-task.jpg" alt="TaskFlow Add Task Modal" width="600" /> |
| **Add Task Form** — Create tasks with title, description, status, priority & due date |

---

## Test Cases

Manual API and UI verification results are documented in [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md), along with live endpoint verification on Render:

| # | Test Case | Expected Result | Status |
|---|---|---|---|
| 1 | Register new user (`POST /api/auth/register`) | `201` + user object (no password) & JWT | Pass |
| 2 | Login valid credentials (`POST /api/auth/login`) | `200` + JWT token | Pass |
| 3 | Reject invalid credentials | `401` Unauthorized | Pass |
| 4 | Session restore (`GET /api/auth/me`) | `200` with valid Bearer token; `401` without token | Pass |
| 5 | Create task (`POST /api/tasks`) | `201` + created task saved in MongoDB | Pass |
| 6 | Get user tasks & stats (`GET /api/tasks`, `/stats`) | `200` + user-scoped tasks & matching counts | Pass |
| 7 | Update & delete task (`PUT`, `DELETE /api/tasks/:id`) | `200` on owned task; `400` on invalid ID; `404` on repeat delete | Pass |
| 8 | Cross-user ownership check | User B gets `404` on User A's task | Pass |
| 9 | Search & status/priority filters | Returns matching task subsets | Pass |
| 10 | Frontend routes & responsive layout | Protected routes redirect to `/login`; mobile layout adapts under `768px` | Pass |
