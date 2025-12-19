import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  StatusBar,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';


if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';
import { TaskItem } from '../components/TaskItem';
import { VoiceFAB } from '../components/VoiceFAB';
import { loadTasks, saveTasks } from '../services/storage';
import { useTheme } from '../context/ThemeContext';
import { OPENAI_API_KEY } from '../config/apiConfig';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface TaskListScreenProps {
  navigation: any;
}

export const TaskListScreen: React.FC<TaskListScreenProps> = ({ navigation }) => {
  const { colors, isDark, toggleTheme } = useTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'active' | 'completed'>('all');

  useFocusEffect(
    useCallback(() => {
      if (__DEV__) {
        console.log('TaskListScreen: Focused, loading tasks...');
      }
      loadTasksFromStorage();
    }, [])
  );

  const loadTasksFromStorage = async () => {
    try {
      const loadedTasks = await loadTasks();
      setTasks(loadedTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      Alert.alert('Error', 'Failed to load tasks');
    }
  };

  const handleSaveTasks = async (updatedTasks: Task[]) => {
    try {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      await saveTasks(updatedTasks);
      setTasks(updatedTasks);
    } catch (error) {
      console.error('Failed to save tasks:', error);
      Alert.alert('Error', 'Failed to save tasks');
    }
  };

  const handleToggleComplete = (id: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    handleSaveTasks(updatedTasks);
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedTasks = tasks.filter(task => task.id !== id);
            handleSaveTasks(updatedTasks);
          },
        },
      ]
    );
  };

  const handleAddTask = () => {
    navigation.navigate('AddTask');
  };

  const handleVoiceTasksParsed = async (parsedTasks: Omit<Task, 'id' | 'createdAt' | 'completed'>[]) => {
    const newTasks: Task[] = parsedTasks.map(task => ({
      ...task,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      completed: false,
      createdAt: Date.now(),
    }));

    const updatedTasks = [...tasks, ...newTasks];
    await handleSaveTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (task.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);

    if (filterType === 'active') return matchesSearch && !task.completed;
    if (filterType === 'completed') return matchesSearch && task.completed;
    return matchesSearch;
  });

  const incompleteTasks = filteredTasks.filter(task => !task.completed);
  const completedTasks = filteredTasks.filter(task => task.completed);

  const sortTasks = (a: Task, b: Task) => {
    if (a.dueDate && b.dueDate) {
      return a.dueDate - b.dueDate;
    }
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    return b.createdAt - a.createdAt;
  };

  const sortedIncomplete = incompleteTasks.sort(sortTasks);
  const sortedCompleted = completedTasks.sort(sortTasks);

  const sortedTasks = [...sortedIncomplete, ...sortedCompleted];

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No tasks yet</Text>
      <Text style={styles.emptySubtext}>Tap the + button to add a task</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Tasks</Text>
          <TouchableOpacity 
            style={[styles.themeToggle, { backgroundColor: colors.inputBackground }]} 
            onPress={toggleTheme}
          >
            <MaterialCommunityIcons 
              name={isDark ? 'weather-sunny' : 'moon-waning-crescent'} 
              size={24} 
              color={colors.text} 
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.primary }]} onPress={handleAddTask}>
          <MaterialCommunityIcons name="plus" size={32} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
        <TextInput
          style={[styles.searchInput, { backgroundColor: colors.inputBackground, color: colors.text }]}
          placeholder="Search tasks..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={colors.textTertiary}
        />
      </View>

      <View style={[styles.filterContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        {(['all', 'active', 'completed'] as const).map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.filterTab,
              { backgroundColor: colors.inputBackground },
              filterType === type && [styles.activeFilterTab, { backgroundColor: colors.primary }]
            ]}
            onPress={() => setFilterType(type)}
          >
            <Text style={[
              styles.filterTabText,
              { color: colors.textSecondary },
              filterType === type && styles.activeFilterTabText
            ]}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tasks.length === 0 ? (
        renderEmptyState()
      ) : sortedTasks.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.textTertiary }]}>No matches found</Text>
        </View>
      ) : (
        <FlatList
          data={sortedTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDelete}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          initialNumToRender={10}
          scrollEnabled={true}
          removeClippedSubviews={true}
        />
      )}

      <VoiceFAB onTasksParsed={handleVoiceTasksParsed} apiKey={OPENAI_API_KEY} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  themeToggle: {
    marginLeft: 22,
    padding: 6,
    borderRadius: 12,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
  searchInput: {
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterTab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#f0f0f0',
  },
  activeFilterTab: {
    backgroundColor: '#2196F3',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeFilterTabText: {
    color: '#ffffff',
  },
  listContent: {
    paddingVertical: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#bbb',
    textAlign: 'center',
  },
});

