import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { TaskItem } from '../TaskItem';
import { ThemeProvider } from '../../context/ThemeContext';

// Mock the useTheme hook
jest.mock('../../context/ThemeContext', () => ({
  useTheme: () => ({
    colors: {
      surface: '#ffffff',
      secondary: '#4CAF50',
      text: '#333333',
      textSecondary: '#666666',
      textTertiary: '#999999',
      warning: '#FF9800',
      error: '#f44336',
    },
    isDark: false,
  }),
}));

describe('TaskItem Component', () => {
  const mockTask = {
    id: '1',
    title: 'Test Task',
    description: 'Test Description',
    completed: false,
    createdAt: Date.now(),
  };

  const mockOnToggleComplete = jest.fn();
  const mockOnDelete = jest.fn();

  it('renders task title and description', () => {
    const { getByText } = render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDelete={mockOnDelete}
      />
    );

    expect(getByText('Test Task')).toBeTruthy();
    expect(getByText('Test Description')).toBeTruthy();
  });

  it('calls onToggleComplete when pressed', () => {
    const { getByText } = render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDelete={mockOnDelete}
      />
    );

    fireEvent.press(getByText('Test Task'));
    expect(mockOnToggleComplete).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when delete button is pressed', () => {
    const { getByText } = render(
      <TaskItem
        task={mockTask}
        onToggleComplete={mockOnToggleComplete}
        onDelete={mockOnDelete}
      />
    );

    fireEvent.press(getByText('Delete'));
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  it('shows due date if present', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const taskWithDate = {
      ...mockTask,
      dueDate: tomorrow.getTime(),
    };

    const { getByText } = render(
      <TaskItem
        task={taskWithDate}
        onToggleComplete={mockOnToggleComplete}
        onDelete={mockOnDelete}
      />
    );

    const dateString = tomorrow.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    expect(getByText(`Due: ${dateString}`)).toBeTruthy();
  });
});

