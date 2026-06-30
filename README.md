# Task Manager App

Full-stack task management built with a React (Vite) frontend, a Node.js/Express
REST API, and a MySQL database. Supports full CRUD, status/priority filtering,
search, and sorting.

## Stack
- **Frontend:** React 18 + Vite, vanilla CSS (dark/violet theme)
- **Backend:** Node.js + Express, mysql2
- **Database:** MySQL

## Project structure
```
task-manager/
├── backend/
│   ├── server.js          # Express app entry point
│   ├── db.js               # MySQL connection pool
│   ├── schema.sql          # Database schema + seed data
│   ├── routes/tasks.js     # CRUD + filtering endpoints
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    ├── package.json
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js          # fetch wrapper for the backend
        ├── index.css
        └── components/
            ├── TaskForm.jsx
            ├── FilterBar.jsx
            ├── TaskList.jsx
            └── TaskItem.jsx
```

## 1. Database setup
Make sure MySQL is running locally, then:
```bash
mysql -u root -p < backend/schema.sql
```
This creates the `task_manager` database, the `tasks` table, and inserts a
few sample rows.

## 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env   # then edit DB_PASSWORD etc. to match your MySQL setup
npm run dev             # starts on http://localhost:5000 (nodemon)
# or: npm start
```

Health check: `GET http://localhost:5000/api/health`

## 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env   # VITE_API_URL defaults to http://localhost:5000/api
npm run dev              # starts on http://localhost:5173
```

Open `http://localhost:5173` in your browser.

## API reference

| Method | Endpoint           | Description                              |
|--------|---------------------|-------------------------------------------|
| GET    | `/api/tasks`         | List tasks. Query params: `status`, `priority`, `search`, `sortBy`, `order` |
| GET    | `/api/tasks/:id`     | Get a single task                          |
| POST   | `/api/tasks`         | Create a task (`title` required)           |
| PUT    | `/api/tasks/:id`     | Update a task (partial updates supported)  |
| DELETE | `/api/tasks/:id`     | Delete a task                              |

### Task fields
| Field         | Type   | Notes                                      |
|---------------|--------|---------------------------------------------|
| `title`       | string | required                                     |
| `description` | string | optional                                     |
| `priority`    | enum   | `low` \| `medium` \| `high`                  |
| `status`      | enum   | `pending` \| `in_progress` \| `completed`    |
| `due_date`    | date   | optional, `YYYY-MM-DD`                       |

## Notes
- The frontend debounces search input by 250ms before re-querying the API.
- Clicking a task's status tag (or the "Advance" button) cycles it through
  pending → in progress → completed.
- CORS is open (`cors()` with no options) for local development — restrict
  this to your frontend's origin before deploying.

---
Built by Alia Khan — COMSATS University Islamabad
