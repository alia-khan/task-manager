import React, { useState } from "react";

const STATUS_LABEL = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [busy, setBusy] = useState(false);

  async function cycleStatus() {
    const order = ["pending", "in_progress", "completed"];
    const next = order[(order.indexOf(task.status) + 1) % order.length];
    setBusy(true);
    try {
      await onUpdate(task.id, { status: next });
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setBusy(true);
    try {
      await onDelete(task.id);
    } finally {
      setBusy(false);
    }
  }

  const dueLabel = formatDate(task.due_date);

  return (
    <div className={`task-card ${task.status === "completed" ? "completed" : ""}`}>
      <div className={`priority-bar ${task.priority}`} />
      <div className="task-body">
        <p className="task-title">{task.title}</p>
        {task.description && <p className="task-desc">{task.description}</p>}
        <div className="task-meta">
          <span className={`tag priority-${task.priority}`}>{task.priority}</span>
          <span className="tag status" style={{ cursor: "pointer" }} onClick={cycleStatus} title="Click to advance status">
            {STATUS_LABEL[task.status]}
          </span>
          {dueLabel && <span className="tag due">Due {dueLabel}</span>}
        </div>
      </div>
      <div className="task-actions">
        <button className="btn ghost sm" onClick={cycleStatus} disabled={busy}>
          Advance
        </button>
        <button className="btn danger sm" onClick={handleDelete} disabled={busy}>
          Delete
        </button>
      </div>
    </div>
  );
}
