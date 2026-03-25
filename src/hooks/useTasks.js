/**
 * @file useTasks.js
 * @description Hook for managing task operations.
 */

import { useStudy } from '../context/StudyContext';
import { isOverdue, generateId } from '../utils/helpers';

export const useTasks = () => {
  const { tasks, setTasks } = useStudy();

  const addTask = (taskData) => {
    const newTask = {
      id: generateId(),
      status: 'Pending',
      ...taskData
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const completeTask = (id) => {
    updateTask(id, { status: 'Completed' });
  };

  const getOverdueTasks = () => {
    return tasks.filter(t => t.status === 'Pending' && isOverdue(t.deadline));
  };

  return { tasks, addTask, updateTask, deleteTask, completeTask, getOverdueTasks };
};
