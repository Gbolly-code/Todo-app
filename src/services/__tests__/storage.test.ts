import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveTasks, loadTasks } from '../storage';
import { Task } from '../../types';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
}));

describe('storageService', () => {
  const mockTasks: Task[] = [
    { id: '1', title: 'Task 1', completed: false, createdAt: Date.now() },
    { id: '2', title: 'Task 2', completed: true, createdAt: Date.now() },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveTasks', () => {
    it('should call AsyncStorage.setItem with the correct key and data', async () => {
      await saveTasks(mockTasks);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@todo_tasks',
        JSON.stringify(mockTasks)
      );
    });

    it('should throw an error if AsyncStorage fails', async () => {
      const error = new Error('Storage failed');
      (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(error);
      
      // Spy on console.error to prevent it from cluttering the test output
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      await expect(saveTasks(mockTasks)).rejects.toThrow(error);
      
      consoleSpy.mockRestore();
    });
  });

  describe('loadTasks', () => {
    it('should return an empty array if nothing is stored', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);
      const result = await loadTasks();
      expect(result).toEqual([]);
    });

    it('should return parsed tasks if they exist in storage', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(JSON.stringify(mockTasks));
      const result = await loadTasks();
      expect(result).toEqual(mockTasks);
    });

    it('should return an empty array and log error if JSON parsing fails', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce('invalid-json');
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      
      const result = await loadTasks();
      expect(result).toEqual([]);
      expect(consoleSpy).toHaveBeenCalled();
      
      consoleSpy.mockRestore();
    });
  });
});

