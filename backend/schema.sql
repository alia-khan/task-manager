-- Task Manager — MySQL Schema
-- Run this once to create the database and table.

CREATE DATABASE IF NOT EXISTS task_manager;
USE task_manager;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
    status ENUM('pending', 'in_progress', 'completed') NOT NULL DEFAULT 'pending',
    due_date DATE NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample seed data (optional)
INSERT INTO tasks (title, description, priority, status, due_date) VALUES
('Finish CSC-421 assignment', 'Complete the A* search practice problems', 'high', 'in_progress', CURDATE() + INTERVAL 2 DAY),
('Apply to CodeAlpha internship', 'Submit updated resume and portfolio link', 'medium', 'pending', CURDATE() + INTERVAL 5 DAY),
('Push DSA Visualizer to GitHub', 'Clean up commit history before sharing', 'low', 'completed', NULL);
