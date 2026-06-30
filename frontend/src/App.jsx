import React, { useEffect, useState, useCallback } from "react";
import TaskForm from "./components/TaskForm.jsx";
import FilterBar from "./components/FilterBar.jsx";
import TaskList from "./components/TaskList.jsx";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    search: "",
    sortBy: "created_at",
    order: "desc",
  });

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTasks(filters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(loadTasks, 250); // debounce search typing
    return () => clearTimeout(timeout);
  }, [loadTasks]);

  async function handleCreate(task) {
    setError(null);
    try {
      await createTask(task);
      loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdate(id, updates) {
    setError(null);
    try {
      const updated = await updateTask(id, updates);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError(null);
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="eyebrow">React · Node.js · MySQL</div>
        <h1>Task Manager</h1>
        <p>Full-stack CRUD with priority tagging, filtering, and live status tracking.</p>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <div className="panel">
        <TaskForm onCreate={handleCreate} />
      </div>

      <div className="panel">
        <FilterBar filters={filters} onChange={setFilters} count={tasks.length} />
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}
