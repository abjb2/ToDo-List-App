import React, { useRef } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import { Task, CreateTaskData } from '../../types';
import TaskForm from './TaskForm';

interface TaskDialogProps {
  open: boolean;
  task?: Task;
  onClose: () => void;
  onSubmit: (data: CreateTaskData) => void;
  loading?: boolean;
}

const TaskDialog: React.FC<TaskDialogProps> = ({
  open,
  task,
  onClose,
  onSubmit,
  loading = false,
}) => {
  const formRef = useRef<{ submit: () => void }>(null);

  const handleSubmit = (data: CreateTaskData) => {
    onSubmit(data);
  };

  const handleFormSubmit = () => {
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{task ? 'Edit Task' : 'Create New Task'}</DialogTitle>
      <DialogContent>
        <TaskForm
          ref={formRef}
          task={task}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleFormSubmit}
          variant="contained"
          disabled={loading}
        >
          {task ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskDialog;

