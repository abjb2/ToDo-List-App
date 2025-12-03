import React from 'react';
import { List, Typography, Box, CircularProgress, Alert } from '@mui/material';
import { useAppSelector } from '../../app/hooks';
import { selectTasks, selectTasksLoading, selectTasksError } from './tasksSlice';
import TaskItem from './TaskItem';
import { Task } from '../../types';

interface TaskListProps {
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TaskList: React.FC<TaskListProps> = ({ onEdit, onDelete }) => {
  const tasks = useAppSelector(selectTasks);
  const loading = useAppSelector(selectTasksLoading);
  const error = useAppSelector(selectTasksError);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  }

  if (tasks.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No tasks yet. Add one to get started!
        </Typography>
      </Box>
    );
  }

  return (
    <List>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </List>
  );
};

export default TaskList;

