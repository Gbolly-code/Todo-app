import { parseTasksFromText } from '../taskParser';

describe('taskParser', () => {
  it('should return a single task when no delimiters are present', () => {
    const text = 'Buy milk';
    const result = parseTasksFromText(text);
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Buy milk');
  });

  it('should split tasks by "and"', () => {
    const text = 'Buy milk and call mom';
    const result = parseTasksFromText(text);
    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Buy milk');
    expect(result[1].title).toBe('call mom');
  });

  it('should split tasks by commas', () => {
    const text = 'Buy milk, call mom, clean room';
    const result = parseTasksFromText(text);
    expect(result).toHaveLength(3);
    expect(result[0].title).toBe('Buy milk');
    expect(result[1].title).toBe('call mom');
    expect(result[2].title).toBe('clean room');
  });

  it('should handle "then" as a delimiter', () => {
    const text = 'Finish work then go to gym';
    const result = parseTasksFromText(text);
    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Finish work');
    expect(result[1].title).toBe('go to gym');
  });

  it('should return an empty array for empty strings', () => {
    expect(parseTasksFromText('')).toHaveLength(0);
    expect(parseTasksFromText('   ')).toHaveLength(0);
  });

  it('should trim whitespace from split tasks', () => {
    const text = '  Buy milk   and   call mom  ';
    const result = parseTasksFromText(text);
    expect(result).toHaveLength(2);
    expect(result[0].title).toBe('Buy milk');
    expect(result[1].title).toBe('call mom');
  });
});

