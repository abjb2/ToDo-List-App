# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- MySQL 8.0+ running locally
- npm or yarn package manager

## Step-by-Step Setup

### 1. Database Setup

Start MySQL and create the database:

```sql
CREATE DATABASE todo_db;
```

Or let TypeORM create it automatically (requires appropriate permissions).

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Edit .env with your MySQL credentials:
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASS=your_password
# DB_NAME=todo_db
# PORT=3001

# Start the backend server
npm run start:dev
```

Backend will start at `http://localhost:3001`
Swagger docs available at `http://localhost:3001/api-docs`

### 3. Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# (Optional) Create .env file for custom API URL
# VITE_API_URL=http://localhost:3001

# Start the frontend development server
npm run dev
```

Frontend will start at `http://localhost:3000`

### 4. Verify Installation

1. Open `http://localhost:3000` in your browser
2. You should see the ToDo App interface
3. Click the "+" button to create a task
4. Fill in the form and submit
5. The task should appear in the list

### 5. Test API (Optional)

You can test the API directly using curl:

```bash
# Get all tasks
curl http://localhost:3001/tasks

# Create a task
curl -X POST http://localhost:3001/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","priority":"high"}'

# Get a specific task (replace 1 with actual ID)
curl http://localhost:3001/tasks/1

# Update a task
curl -X PUT http://localhost:3001/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a task
curl -X DELETE http://localhost:3001/tasks/1
```

## Troubleshooting

### Backend won't start

- Check MySQL is running: `mysql -u root -p`
- Verify database exists: `SHOW DATABASES;`
- Check .env file has correct credentials
- Ensure port 3001 is not in use

### Frontend can't connect to backend

- Verify backend is running on port 3001
- Check CORS settings in backend main.ts
- Verify VITE_API_URL in frontend .env matches backend URL

### Database connection errors

- Verify MySQL is running
- Check database credentials in .env
- Ensure database exists
- Check user has proper permissions

## Next Steps

- Explore the Swagger documentation at `http://localhost:3001/api-docs`
- Review the code structure in `PROJECT_STRUCTURE.md`
- Check individual README files in `backend/` and `frontend/` directories

