# Project Structure

## File Tree

```
ToDoList/
├── README.md                    # Root README with setup instructions
├── .gitignore                   # Git ignore rules
├── PROJECT_STRUCTURE.md         # This file
│
├── backend/                      # NestJS Backend
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── .eslintrc.js
│   ├── .prettierrc
│   ├── .env.example             # Environment variables template
│   ├── README.md                # Backend-specific README
│   │
│   └── src/
│       ├── main.ts              # Application entry point
│       ├── app.module.ts        # Root module
│       │
│       └── tasks/               # Tasks feature module
│           ├── tasks.module.ts
│           ├── tasks.controller.ts
│           ├── tasks.service.ts
│           ├── tasks.service.spec.ts  # Unit test example
│           │
│           ├── entities/
│           │   └── task.entity.ts     # TypeORM entity
│           │
│           ├── dto/
│           │   ├── create-task.dto.ts
│           │   └── update-task.dto.ts
│           │
│           └── database.sql      # SQL schema reference
│
└── frontend/                     # React Frontend
    ├── package.json
    ├── tsconfig.json
    ├── tsconfig.node.json
    ├── vite.config.ts
    ├── .eslintrc.cjs
    ├── index.html
    ├── README.md                # Frontend-specific README
    │
    └── src/
        ├── main.tsx             # Application entry point
        ├── App.tsx              # Main app component
        ├── index.css            # Global styles
        ├── types.ts             # TypeScript type definitions
        │
        ├── api/
        │   └── api.ts           # Axios API client
        │
        ├── app/
        │   ├── store.ts         # Redux store configuration
        │   └── hooks.ts         # Typed Redux hooks
        │
        ├── components/
        │   └── Layout.tsx       # App layout component
        │
        └── features/
            └── tasks/
                ├── tasksSlice.ts        # Redux slice
                ├── TaskList.tsx         # Task list component
                ├── TaskItem.tsx         # Individual task item
                ├── TaskForm.tsx         # Task form component
                ├── TaskDialog.tsx       # Modal dialog
                └── TaskItem.test.tsx    # Component test example
```

## Key Files Description

### Backend

- **main.ts**: Bootstraps NestJS app, configures CORS, Swagger, and validation
- **app.module.ts**: Root module with TypeORM configuration
- **task.entity.ts**: TypeORM entity defining the Task model
- **tasks.controller.ts**: REST API endpoints with Swagger documentation
- **tasks.service.ts**: Business logic for CRUD operations
- **create-task.dto.ts / update-task.dto.ts**: Data transfer objects with validation

### Frontend

- **main.tsx**: React app entry point with Redux Provider
- **App.tsx**: Main component orchestrating tasks and UI
- **api.ts**: Axios-based API client functions
- **store.ts**: Redux store configuration
- **tasksSlice.ts**: Redux slice with async thunks for API calls
- **TaskList.tsx**: Displays list of tasks with loading/error states
- **TaskItem.tsx**: Individual task display with edit/delete actions
- **TaskForm.tsx**: Reusable form for creating/editing tasks
- **TaskDialog.tsx**: Modal dialog wrapper for TaskForm

## Database Schema

The `tasks` table structure:

- `id`: Primary key (auto-increment)
- `title`: VARCHAR(255), required
- `description`: TEXT, optional
- `dueDate`: DATE, optional
- `completed`: BOOLEAN, default false
- `priority`: VARCHAR(10), enum: 'low', 'medium', 'high', default 'medium'
- `createdAt`: TIMESTAMP, auto-generated
- `updatedAt`: TIMESTAMP, auto-updated

## API Endpoints

All endpoints are documented in Swagger at `/api-docs`:

- `GET /tasks` - List all tasks
- `GET /tasks/:id` - Get task by ID
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task

