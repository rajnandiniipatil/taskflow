# Test Results

Tested on: <date>  |  Environment: local (Node <version>, MongoDB Atlas M0)  |  Tools: Postman

| # | Workflow | Expected | Actual result | Status |
|---|----------|----------|---------------|--------|
| 1 | Register new user | 201 | <what you saw> | Pass / Fail |
| 2 | Login valid | 200 + JWT | | |
| 3 | Reject invalid credentials | 401 | | |
| 4 | Add task | 201 | | |
| 5 | Display tasks from MongoDB | 200, 3 tasks | | |
| 6 | Edit task | 200 | | |
| 7 | Delete task | 200, then 404 | | |
| 8 | Search and filter | correct subsets | | |
| 9 | Dashboard stats | matches data | | |
| 10 | Unauthorized access blocked | 401 / 404 | | |

## Frontend Testing Results

| Test Case | Actual Result |
|---|---|
| Register Page | |
| Login Page | |
| Dashboard | |
| Add Task | |
| Edit Task | |
| Delete Confirmation | |
| Search and Filters | |
| Protected Route | |
| Responsive Layout | |

## Bugs found and fixed
- <Describe any real bug, its cause, and the fix. If none, write "None found".>

## Not tested
- Automated unit/integration tests (manual testing only)
- Load and performance testing