
# TaskFlow - Test Results

## 1. Testing Environment

Tested on: 19 December 2026
Environment: Local
Database: MongoDB Atlas M0
Tools: Postman, Browser

Node version: [v24.20.0]

## 2. API Testing Results

| # | Workflow | Expected | Actual Result | Status |
|---|---|---|---|---|
| 1 | Register new user | 201 | User registered successfully | Pass |
| 2 | Login valid | 200 + JWT | Login successful and JWT token received | Pass |
| 3 | Reject invalid credentials | 401 | Invalid credentials rejected | Pass |
| 4 | Add task | 201 | Task created successfully | Pass |
| 5 | Display tasks from MongoDB | 200 | User's tasks retrieved successfully from MongoDB Atlas | Pass |
| 6 | Edit task | 200 | Task updated successfully | Pass |
| 7 | Delete task | 200, then 404 | Task deleted; repeated delete returned 404 | Pass |
| 8 | Search and filter | Correct subsets | Search and status/priority filters returned matching tasks | Pass |
| 9 | Dashboard stats | Matches data | Dashboard statistics matched the task data | Pass |
| 10 | Unauthorized access blocked | 401 / 404 | Requests without authentication and cross-user access were blocked | Pass |

## 3. Frontend Testing Results

| # | Test Case | Actual Result | Status |
|---|---|---|---|
| 1 | Register Page | Registration form tested | Pass |
| 2 | Login Page | Login functionality tested | Pass |
| 3 | Dashboard | Dashboard and task statistics tested | Pass |
| 4 | Add Task | New task creation tested | Pass |
| 5 | Edit Task | Existing task update tested | Pass |
| 6 | Delete Confirmation | Delete confirmation tested | Pass |
| 7 | Search and Filters | Task search and filters tested | Pass |
| 8 | Protected Route | Authentication-based route protection tested | Pass |
| 9 | Responsive Layout | Responsive UI tested | Pass |

## 4. Bugs Found and Fixed

Document any actual bugs found during testing, their causes, and the fixes applied.

If no bugs were found during this test run, write:
None found.

## 5. Not Tested

- Automated unit and integration tests.
- Load and performance testing.
- Production deployment testing.

## 6. Final Summary

Manual API and frontend testing was performed.

Core authentication, task CRUD operations, search and filtering, dashboard statistics, and access-control workflows were tested.

Automated testing and load testing remain outside the scope of this test run.
