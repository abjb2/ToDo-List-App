import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import {
  fetchTasks,
  addTask,
  updateTask,
  removeTask,
  selectTasksError,
  clearError,
} from './features/tasks/tasksSlice';
import Layout from './components/Layout';
import TaskList from './features/tasks/TaskList';
import TaskDialog from './features/tasks/TaskDialog';
import { Fab, Snackbar, Alert, Box, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Task, CreateTaskData } from './types';

function App() {
  const dispatch = useAppDispatch();
  const error = useAppSelector(selectTasksError);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      setSnackbar({ open: true, message: error, severity: 'error' });
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleOpenDialog = (task?: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingTask(undefined);
  };

  const handleSubmitTask = async (data: CreateTaskData) => {
    try {
      if (editingTask) {
        await dispatch(updateTask({ id: editingTask.id, data })).unwrap();
        setSnackbar({
          open: true,
          message: 'Task updated successfully',
          severity: 'success',
        });
      } else {
        await dispatch(addTask(data)).unwrap();
        setSnackbar({
          open: true,
          message: 'Task created successfully',
          severity: 'success',
        });
      }
      handleCloseDialog();
      dispatch(fetchTasks());
    } catch (err: any) {
      setSnackbar({
        open: true,
        message: err || 'Failed to save task',
        severity: 'error',
      });
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await dispatch(removeTask(id)).unwrap();
        setSnackbar({
          open: true,
          message: 'Task deleted successfully',
          severity: 'success',
        });
        dispatch(fetchTasks());
      } catch (err: any) {
        setSnackbar({
          open: true,
          message: err || 'Failed to delete task',
          severity: 'error',
        });
      }
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          My Tasks
        </Typography>
      </Box>
      <TaskList onEdit={handleOpenDialog} onDelete={handleDeleteTask} />
      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
        onClick={() => handleOpenDialog()}
      >
        <AddIcon />
      </Fab>
      <TaskDialog
        open={dialogOpen}
        task={editingTask}
        onClose={handleCloseDialog}
        onSubmit={handleSubmitTask}
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Layout>
  );
}

export default App;

