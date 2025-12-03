import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import TaskItem from './TaskItem';
import tasksReducer from './tasksSlice';
import { Task } from '../../types';

// Mock store
const createMockStore = () => {
  return configureStore({
    reducer: {
      tasks: tasksReducer,
    },
  });
};

describe('TaskItem', () => {
  const mockTask: Task = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    dueDate: '2025-12-31',
    completed: false,
    priority: 'medium',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  };

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render task title', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
      </Provider>,
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('should call onEdit when edit button is clicked', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
      </Provider>,
    );

    const editButton = screen.getByLabelText('edit');
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockTask);
  });

  it('should call onDelete when delete button is clicked', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
      </Provider>,
    );

    const deleteButton = screen.getByLabelText('delete');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(mockTask.id);
  });

  it('should display priority chip', () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <TaskItem task={mockTask} onEdit={mockOnEdit} onDelete={mockOnDelete} />
      </Provider>,
    );

    expect(screen.getByText('medium')).toBeInTheDocument();
  });
});

