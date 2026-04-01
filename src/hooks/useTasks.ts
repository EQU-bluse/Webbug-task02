import { useState, useEffect } from 'react';
import { Task, TaskStatus } from '../types';
import { moveTaskToStatus } from '../utils/taskStatus';
import { saveTasksToStorage, loadTasksFromStorage } from '../utils/storage';
import { generateMockTasks } from '../utils/mockData';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedTasks = loadTasksFromStorage();
    if (savedTasks && savedTasks.length > 0) {
      setTasks(savedTasks);
    } else {
      const mockTasks = generateMockTasks();
      setTasks(mockTasks);
      saveTasksToStorage(mockTasks);
    }
  }, []);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    const newTasks = [...tasks, newTask];
    setTasks(newTasks);
    saveTasksToStorage(newTasks);
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    const newTasks = moveTaskToStatus(tasks, taskId, newStatus);
    setTasks(newTasks);
    saveTasksToStorage(newTasks);
  };

  return {
    tasks,
    addTask,
    moveTask
  };
};
