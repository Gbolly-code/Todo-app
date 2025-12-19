import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Task } from '../types';
import { loadTasks, saveTasks } from '../services/storage';
import { useTheme } from '../context/ThemeContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface AddTaskScreenProps {
  navigation: any;
}

export const AddTaskScreen: React.FC<AddTaskScreenProps> = ({ navigation }) => {
  const { colors, isDark } = useTheme();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);

  const handleSave = async () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      Alert.alert('Validation Error', 'Task title cannot be empty');
      return;
    }

    try {
      const existingTasks = await loadTasks();

      const newTask: Task = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        title: trimmedTitle,
        description: description.trim() || undefined,
        completed: false,
        createdAt: Date.now(),
        dueDate: dueDate?.getTime(),
      };

      const updatedTasks = [...existingTasks, newTask];
      await saveTasks(updatedTasks);

      navigation.goBack();
    } catch (error) {
      console.error('Failed to save task:', error);
      Alert.alert('Error', 'Failed to save task. Please try again.');
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const handleQuickDate = (days: number) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    setDueDate(date);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: colors.background }]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        enabled={true}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          scrollEnabled={true}
        >
                <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
                  <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
                  </TouchableOpacity>
                  <Text style={[styles.headerTitle, { color: colors.text }]}>Add New Task</Text>
                </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Title *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter task title"
                placeholderTextColor={colors.textTertiary}
                autoFocus={true}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Description (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                value={description}
                onChangeText={setDescription}
                placeholder="Enter task description"
                placeholderTextColor={colors.textTertiary}
                multiline={true}
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: colors.text }]}>Due Date (Optional)</Text>
              <View style={styles.quickDateContainer}>
                <TouchableOpacity
                  style={[
                    styles.quickDateButton, 
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    dueDate?.toDateString() === new Date().toDateString() && [styles.activeQuickDate, { backgroundColor: colors.primary, borderColor: colors.primary }]
                  ]}
                  onPress={() => handleQuickDate(0)}
                >
                  <Text style={[
                    styles.quickDateText, 
                    { color: colors.textSecondary },
                    dueDate?.toDateString() === new Date().toDateString() && styles.activeQuickDateText
                  ]}>Today</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.quickDateButton, 
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    dueDate?.toDateString() === new Date(Date.now() + 86400000).toDateString() && [styles.activeQuickDate, { backgroundColor: colors.primary, borderColor: colors.primary }]
                  ]}
                  onPress={() => handleQuickDate(1)}
                >
                  <Text style={[
                    styles.quickDateText, 
                    { color: colors.textSecondary },
                    dueDate?.toDateString() === new Date(Date.now() + 86400000).toDateString() && styles.activeQuickDateText
                  ]}>Tomorrow</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.quickDateButton, 
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    dueDate?.toDateString() === new Date(Date.now() + 86400000 * 7).toDateString() && [styles.activeQuickDate, { backgroundColor: colors.primary, borderColor: colors.primary }]
                  ]}
                  onPress={() => handleQuickDate(7)}
                >
                  <Text style={[
                    styles.quickDateText, 
                    { color: colors.textSecondary },
                    dueDate?.toDateString() === new Date(Date.now() + 86400000 * 7).toDateString() && styles.activeQuickDateText
                  ]}>Next Week</Text>
                </TouchableOpacity>
              </View>
                    {dueDate && (
                      <View style={[styles.selectedDateBadge, { backgroundColor: colors.badge, borderColor: colors.badgeBorder }]}>
                        <Text style={[styles.selectedDateText, { color: colors.badgeText }]}>Selected: {formatDate(dueDate)}</Text>
                        <TouchableOpacity onPress={() => setDueDate(undefined)}>
                          <MaterialCommunityIcons name="close-circle" size={20} color={colors.error} />
                        </TouchableOpacity>
                      </View>
                    )}
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, styles.cancelButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                onPress={handleCancel}
              >
                <Text style={[styles.cancelButtonText, { color: colors.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.saveButton, { backgroundColor: colors.primary }]}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  form: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: {
    minHeight: 100,
    paddingTop: 12,
  },
  quickDateContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  quickDateButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginRight: 8,
    marginBottom: 8,
  },
  activeQuickDate: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  quickDateText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  activeQuickDateText: {
    color: '#ffffff',
  },
  selectedDateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF3E0',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFE0B2',
  },
  selectedDateText: {
    fontSize: 14,
    color: '#E65100',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: 24,
    paddingBottom: 40,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#2196F3',
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});

