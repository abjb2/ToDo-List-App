# ToDo Frontend

React + TypeScript + Redux Toolkit + Material-UI frontend application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. (Optional) Create `.env` file to configure API URL:
```env
VITE_API_URL=http://localhost:3001
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Features

- ✅ View all tasks in a list
- ✅ Create new tasks with title, description, due date, priority
- ✅ Edit existing tasks
- ✅ Delete tasks with confirmation
- ✅ Toggle task completion status
- ✅ Loading states during API calls
- ✅ Error handling with user-friendly messages
- ✅ Material-UI components for modern UI

## Project Structure

```
src/
  /api          # API client functions
  /app          # Redux store configuration
  /components   # Shared components (Layout)
  /features     # Feature modules
    /tasks      # Task-related components and Redux slice
  types.ts      # TypeScript type definitions
  App.tsx       # Main application component
  main.tsx      # Application entry point
```

## State Management

The application uses Redux Toolkit for state management:

- **tasksSlice**: Manages tasks state, loading, and errors
- **Async thunks**: Handle API calls (fetchTasks, addTask, updateTask, removeTask)
- **Selectors**: Access tasks, loading, and error states

## Components

- **Layout**: App bar and container layout
- **TaskList**: Displays list of tasks with loading/error states
- **TaskItem**: Individual task item with edit/delete actions
- **TaskForm**: Form for creating/editing tasks
- **TaskDialog**: Modal dialog for task creation/editing

## API Integration

The frontend communicates with the backend API through:
- `src/api/api.ts`: Axios-based API client
- All API calls are handled through Redux async thunks
- Error handling with user-friendly snackbar notifications

## Build

```bash
npm run build
```

Production build will be in the `dist` directory.

