import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

const STORAGE_KEY = '@task_tracker_tasks';

export const saveTasks = async (tasks: Task[]): Promise<void> => {
  try {
    const jsonTasks = JSON.stringify(tasks);
    await AsyncStorage.setItem(STORAGE_KEY, jsonTasks);
  } catch (error) {
    console.error('Error saving tasks:', error);
    throw error;
  }
};

export const loadTasks = async (): Promise<Task[]> => {
  try {
    const jsonTasks = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonTasks) {
      const tasks = JSON.parse(jsonTasks) as Task[];
      if (__DEV__) {
        console.log(`Storage: Loaded ${tasks.length} tasks`);
      }
      return tasks;
    }
    if (__DEV__) {
      console.log('Storage: No tasks found in storage');
    }
    return [];
  } catch (error) {
    console.error('Error loading tasks:', error);
    return [];
  }
};

