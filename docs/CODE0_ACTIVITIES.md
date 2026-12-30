# Code0 Development Activities

This document records the Code0 activities I perform in VS Code. Outcome fields are filled only after verification.

---

## Activity 1: Understand and review the project structure

**Task:** Ask Code0 to explain how `server/` and `client/src/` fit together.

**Prompt to use:**
> Review this MERN project. Explain the folder structure of `server/` and `client/src/`, how a request flows from `client/src/api/axios.js` through `server/routes`, `server/middleware/authMiddleware.js` and `server/controllers` to MongoDB, and list any structural problems you notice.

**Expected assistance:** A summary of the layers (routes, controllers, middleware, models, React pages, components, context) and the auth/request flow.

**I must verify independently:**
- [ ] Open each file Code0 mentions and confirm it exists and does what was claimed
- [ ] Trace one request (e.g. `GET /api/tasks`) myself in the code
- [ ] Check any "problem" it lists is real, not invented

**Outcome (fill after running):**
- Date:
- Prompt actually used:
- What Code0 suggested:
- What I accepted / rejected and why:
- What I verified:
- Result:
- Screenshot filename:

---

## Activity 2: Review and improve a React component

**Task:** Review `client/src/components/TaskForm.jsx` and `client/src/pages/Tasks.jsx`.

**Prompt to use:**
> Review `TaskForm.jsx` and `Tasks.jsx` for bugs, accessibility problems, unnecessary re-renders and missing edge cases. Do not add new libraries. Suggest small, safe changes only and explain each.

**Expected assistance:** A list of suggestions (for example accessibility labels, keyboard handling, state handling) with small code changes.

**I must verify independently:**
- [ ] Read the diff line by line before accepting anything
- [ ] Add, edit and cancel a task in the browser after the change
- [ ] Run `npm run lint` and `npm run build` in `client/`
- [ ] Reject any change I can't explain

**Outcome (fill after running):** (same template as Activity 1)

---

## Activity 3: Develop and review the Express task APIs

**Task:** Review `server/controllers/taskController.js` and `server/routes/taskRoutes.js`.

**Prompt to use:**
> Review the task controller and routes for security and correctness. Check that every query is scoped to `req.user._id`, that route order is correct, that input is validated, and that status codes are right. List issues by severity. Do not rewrite the file.

**Expected assistance:** Confirmation of ownership checks and route order, plus possible findings (such as missing pagination).

**I must verify independently:**
- [ ] Re-run the ownership tests in Postman (User B gets 404 on User A's task)
- [ ] Confirm `/tasks/stats` still works after any change
- [ ] Check each finding against the real code

**Outcome (fill after running):** (same template)

---

## Activity 4: Debug MongoDB integration

**Task:** Verify the Mongoose models and the database connection.

**Prompt to use:**
> Review `server/config/db.js`, `server/models/User.js` and `server/models/Task.js`. Check the connection error handling, schema validation, indexes, and whether passwords can ever be returned in a response. Do not print or request the contents of `.env`.

**Expected assistance:** Notes on the connection handling, the `select: false` password field, the `unique` email index and the `user` index on tasks.

**I must verify independently:**
- [ ] In Atlas, confirm the stored password starts with $2a$10$.
- [ ] Confirm `taskflow` is the database being used
- [ ] Confirm no API response contains a `password` field

**Outcome (fill after running):** (same template)

---

## Activity 5: Review validation and error handling

**Task:** Review `server/middleware/errorMiddleware.js` and the validation in both controllers.

**Prompt to use:**
> Review the error handling and input validation across `authController.js`, `taskController.js` and `errorMiddleware.js`. Find inputs that could cause a 500 instead of a 4xx, or leak internal details. Suggest minimal fixes.

**Expected assistance:** A list of edge cases (odd types, huge payloads, bad IDs) and small fixes.

**I must verify independently:**
- [ ] Re-test: invalid ObjectId, malformed JSON, missing fields, oversized body
- [ ] Confirm error responses contain only `{ message }`
- [ ] Re-run the whole Phase 8 test table after any change

**Outcome (fill after running):** (same template)