import React, { useState } from "react";

const initialState = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
  due_date: "",
};

export default function TaskForm({ onCreate }) {
  const [form, setForm] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSubmitting(true);
    try {
      await onCreate({
        ...form,
        due_date: form.due_date || null,
      });
      setForm(initialState);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Finish CSC-421 assignment"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="priority">Priority</label>
        <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="due_date">Due date</label>
        <input id="due_date" name="due_date" type="date" value={form.due_date} onChange={handleChange} />
      </div>

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? "Adding..." : "Add Task"}
      </button>

      <div className="field desc-row">
        <label htmlFor="description">Description (optional)</label>
        <textarea
          id="description"
          name="description"
          placeholder="Add details..."
          value={form.description}
          onChange={handleChange}
        />
      </div>
    </form>
  );
}
