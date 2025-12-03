# ToDo List Application

A full-stack To-Do application with React frontend and NestJS backend.

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **TypeORM** - ORM for database operations
- **MySQL** - Relational database
- **Swagger/OpenAPI** - API documentation

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Redux Toolkit** - State management
- **Material-UI (MUI v5)** - UI component library
- **Vite** - Build tool and dev server

## Project Structure

```
/todo-app
  /backend          # NestJS backend application
  /frontend         # React frontend application
```

## Prerequisites

- Node.js 18+ and npm
- MySQL 8.0+ (or compatible database)
- Git

## Quick Start

### 1. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE todo_db;
```

Or let TypeORM create it automatically (if you have permissions).

### 2. Backend Setup

```bash
cd backend

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASS=your_password
# DB_NAME=todo_db
# PORT=3001

# Install dependencies
npm install

# Start development server
npm run start:dev
```

The backend will be available at `http://localhost:3001`
Swagger documentation: `http://localhost:3001/api-docs`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Environment Variables

### Backend (.env)

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=password
DB_NAME=todo_db
PORT=3001
FRONTEND_URL=http://localhost:3000
```

### Frontend

Create a `.env` file in the frontend directory (optional):

```env
VITE_API_URL=http://localhost:3001
```

## API Endpoints

All endpoints are documented in Swagger at `http://localhost:3001/api-docs`

### Tasks

- `GET /tasks` - Get all tasks
- `GET /tasks/:id` - Get a task by ID
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

### Example API Calls

#### Get all tasks
```bash
curl http://localhost:3001/tasks
```

#### Create a task
```bash
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "dueDate": "2025-12-31",
    "priority": "medium",
    "completed": false
  }'
```

#### Update a task
```bash
curl -X PUT http://localhost:3001/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated task",
    "completed": true
  }'
```

#### Delete a task
```bash
curl -X DELETE http://localhost:3001/tasks/1
```

## Database Schema

The `tasks` table has the following structure:

```sql
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NULL,
  dueDate DATE NULL,
  completed TINYINT(1) DEFAULT 0,
  priority VARCHAR(10) DEFAULT 'medium',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

TypeORM will automatically create this table when `synchronize: true` is enabled (development mode).

## Features

- ✅ Create, read, update, and delete tasks
- ✅ Task properties: title, description, due date, priority, completion status
- ✅ Material-UI components for a modern interface
- ✅ Redux Toolkit for state management
- ✅ Loading and error states
- ✅ Swagger API documentation
- ✅ Input validation on both frontend and backend
- ✅ CORS enabled for frontend-backend communication

## Development

### Backend Scripts

- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start:prod` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

### Frontend Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Production Notes

⚠️ **Important**: Before deploying to production:

1. Set `NODE_ENV=production` in your backend `.env`
2. Disable TypeORM `synchronize` option (use migrations instead)
3. Set up proper database credentials
4. Configure CORS to allow only your frontend domain
5. Use environment variables for all sensitive data

## License

MIT

