# ToDo Backend API

NestJS backend application for the ToDo list application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your MySQL database credentials:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=your_password
DB_NAME=todo_db
PORT=3001
```

4. Ensure MySQL is running and the database exists (or let TypeORM create it).

5. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3001`
Swagger documentation: `http://localhost:3001/api-docs`

## API Endpoints

### Tasks

- `GET /tasks` - Get all tasks (ordered by creation date, newest first)
- `GET /tasks/:id` - Get a task by ID
- `POST /tasks` - Create a new task
- `PUT /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

## Request/Response Examples

### Create Task

**Request:**
```json
POST /tasks
Content-Type: application/json

{
  "title": "Buy groceries",
  "description": "Milk, bread, eggs",
  "dueDate": "2025-12-31",
  "priority": "medium",
  "completed": false
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, bread, eggs",
  "dueDate": "2025-12-31",
  "priority": "medium",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Update Task

**Request:**
```json
PUT /tasks/1
Content-Type: application/json

{
  "completed": true
}
```

### Delete Task

**Response:**
```json
{
  "deleted": true
}
```

## Validation

All endpoints use class-validator for request validation:

- `title`: Required, string, minimum 1 character
- `description`: Optional, string
- `dueDate`: Optional, ISO date string (YYYY-MM-DD)
- `priority`: Optional, enum: 'low', 'medium', 'high'
- `completed`: Optional, boolean

## Database

The application uses TypeORM with MySQL. In development mode, `synchronize: true` automatically creates/updates the database schema.

For production, disable `synchronize` and use migrations instead.

## Swagger Documentation

Visit `http://localhost:3001/api-docs` to view interactive API documentation with:
- All endpoints
- Request/response schemas
- Example values
- Try-it-out functionality

