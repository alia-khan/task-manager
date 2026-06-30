import React from "react";

export default function FilterBar({ filters, onChange, count }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => update("search", e.target.value)}
      />
      <select value={filters.status} onChange={(e) => update("status", e.target.value)}>
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <select value={filters.priority} onChange={(e) => update("priority", e.target.value)}>
        <option value="">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <select value={filters.sortBy} onChange={(e) => update("sortBy", e.target.value)}>
        <option value="created_at">Sort: Newest</option>
        <option value="due_date">Sort: Due date</option>
        <option value="priority">Sort: Priority</option>
        <option value="title">Sort: Title</option>
      </select>
      <span className="filter-count">{count} task{count === 1 ? "" : "s"}</span>
    </div>
  );
}
