-- SQL schema for tasks table
-- This is provided for reference. TypeORM will create the table automatically
-- when synchronize: true is enabled in development mode.

CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  dueDate DATE NULL,
  completed TINYINT(1) DEFAULT 0,
  priority VARCHAR(10) DEFAULT 'medium',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_createdAt (createdAt),
  INDEX idx_completed (completed)
);

