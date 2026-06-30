const express = require("express");
const router = express.Router();
const pool = require("../db");

const VALID_PRIORITIES = ["low", "medium", "high"];
const VALID_STATUSES = ["pending", "in_progress", "completed"];

// GET /api/tasks — list tasks, with optional filtering & sorting
// Query params: status, priority, search, sortBy (created_at|due_date|priority), order (asc|desc)
router.get("/", async (req, res) => {
  try {
    const { status, priority, search, sortBy = "created_at", order = "desc" } = req.query;

    const whereClauses = [];
    const params = [];

    if (status && VALID_STATUSES.includes(status)) {
      whereClauses.push("status = ?");
      params.push(status);
    }
    if (priority && VALID_PRIORITIES.includes(priority)) {
      whereClauses.push("priority = ?");
      params.push(priority);
    }
    if (search) {
      whereClauses.push("(title LIKE ? OR description LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    const allowedSort = ["created_at", "due_date", "priority", "title"];
    const sortColumn = allowedSort.includes(sortBy) ? sortBy : "created_at";
    const sortOrder = order.toLowerCase() === "asc" ? "ASC" : "DESC";

    const whereSql = whereClauses.length ? `WHERE ${whereClauses.join(" AND ")}` : "";
    const sql = `SELECT * FROM tasks ${whereSql} ORDER BY ${sortColumn} ${sortOrder}`;

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// GET /api/tasks/:id — single task
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Task not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch task" });
  }
});

// POST /api/tasks — create
router.post("/", async (req, res) => {
  try {
    const { title, description = "", priority = "medium", status = "pending", due_date = null } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }
    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `Priority must be one of: ${VALID_PRIORITIES.join(", ")}` });
    }
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(", ")}` });
    }

    const [result] = await pool.query(
      "INSERT INTO tasks (title, description, priority, status, due_date) VALUES (?, ?, ?, ?, ?)",
      [title.trim(), description, priority, status, due_date]
    );
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create task" });
  }
});

// PUT /api/tasks/:id — update (full or partial)
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const [existingRows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
    if (existingRows.length === 0) return res.status(404).json({ error: "Task not found" });

    const existing = existingRows[0];
    const title = req.body.title !== undefined ? req.body.title : existing.title;
    const description = req.body.description !== undefined ? req.body.description : existing.description;
    const priority = req.body.priority !== undefined ? req.body.priority : existing.priority;
    const status = req.body.status !== undefined ? req.body.status : existing.status;
    const due_date = req.body.due_date !== undefined ? req.body.due_date : existing.due_date;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: "Title cannot be empty" });
    }
    if (!VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `Priority must be one of: ${VALID_PRIORITIES.join(", ")}` });
    }
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ error: `Status must be one of: ${VALID_STATUSES.join(", ")}` });
    }

    await pool.query(
      "UPDATE tasks SET title = ?, description = ?, priority = ?, status = ?, due_date = ? WHERE id = ?",
      [title.trim(), description, priority, status, due_date, id]
    );
    const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// DELETE /api/tasks/:id
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await pool.query("DELETE FROM tasks WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task deleted", id: Number(req.params.id) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

module.exports = router;
