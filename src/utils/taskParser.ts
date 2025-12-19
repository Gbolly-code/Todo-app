import { Task } from '../types';

export const parseTasksFromText = (text: string): Omit<Task, 'id' | 'createdAt' | 'completed'>[] => {
  if (!text || text.trim().length === 0) {
    return [];
  }

  const cleanedText = text.trim().replace(/\s+/g, ' ');

  const splitPattern = /\s+(?:and|then)\s+|(?:\s*,\s*)/i;
  const parts = cleanedText.split(splitPattern);

  if (parts.length === 1) {
    return [{
      title: cleanedText,
      description: undefined,
    }];
  }

  return parts
    .map(part => part.trim())
    .filter(part => part.length > 0)
    .map(part => ({
      title: part,
      description: undefined,
    }));
};

