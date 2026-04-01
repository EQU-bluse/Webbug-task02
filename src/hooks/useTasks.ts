import { useState, useEffect, useRef } from 'react';
import { Task, TaskStatus } from '../types';
import { moveTaskToStatus } from '../utils/taskStatus';
import { saveTasksToStorage, loadTasksFromStorage } from '../utils/storage';
import { generateMockTasks } from '../utils/mockData';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const saveTimeoutRef = useRef<number | null>(null);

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

  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = window.setTimeout(() => {
      saveTasksToStorage(tasks);
    }, 100);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [tasks]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTasks(prev => [...prev, newTask]);
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => moveTaskToStatus(prev, taskId, newStatus));
  };

  return {
    tasks,
    addTask,
    moveTask
  };
};
