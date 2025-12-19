import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Task } from '../types';
import { useTheme } from '../context/ThemeContext';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDelete }) => {
  const { colors } = useTheme();
  const animatedScale = useRef(new Animated.Value(task.completed ? 0.95 : 1)).current;
  const animatedOpacity = useRef(new Animated.Value(task.completed ? 0.6 : 1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(animatedScale, {
        toValue: task.completed ? 0.95 : 1,
        useNativeDriver: true,
        friction: 8,
      }),
      Animated.timing(animatedOpacity, {
        toValue: task.completed ? 0.6 : 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [task.completed]);

  return (
    <Animated.View style={[
      styles.container, 
      { 
        backgroundColor: colors.surface,
        opacity: animatedOpacity,
        transform: [{ scale: animatedScale }]
      }
    ]}>
      <TouchableOpacity
        style={styles.content}
        onPress={() => onToggleComplete(task.id)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, { borderColor: colors.secondary }]}>
          {task.completed ? <View style={[styles.checkmark, { backgroundColor: colors.secondary }]} /> : null}
        </View>
        <View style={styles.textContainer}>
          <Text style={[
            styles.title, 
            { color: colors.text },
            task.completed ? [styles.completedTitle, { color: colors.textTertiary }] : undefined
          ]}>
            {task.title}
          </Text>
          {task.description ? (
            <Text style={[
              styles.description, 
              { color: colors.textSecondary },
              task.completed ? [styles.completedDescription, { color: colors.textTertiary }] : undefined
            ]}>
              {task.description}
            </Text>
          ) : null}
          {task.dueDate && !task.completed ? (
            <Text style={[styles.dueDate, { color: colors.warning }]}>
              Due: {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </Text>
          ) : null}
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.deleteButton, { backgroundColor: colors.error }]}
        onPress={() => onDelete(task.id)}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons name="delete" size={20} color="#ffffff" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  completedDescription: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  dueDate: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: '600',
    marginTop: 4,
  },
  deleteButton: {
    padding: 8,
    backgroundColor: '#f44336',
    borderRadius: 8,
    marginLeft: 8,
  },
});

