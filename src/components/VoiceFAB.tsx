import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, ActivityIndicator, Modal } from 'react-native';
import { Audio } from 'expo-av';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { startRecording, stopRecording, transcribeAudio, cleanupAudioFile } from '../services/voiceService';
import { parseTasksFromText } from '../utils/taskParser';
import { Task } from '../types';

interface VoiceFABProps {
  onTasksParsed: (tasks: Omit<Task, 'id' | 'createdAt' | 'completed'>[]) => void;
  apiKey?: string;
}

export const VoiceFAB: React.FC<VoiceFABProps> = ({ onTasksParsed, apiKey }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleStartRecording = async () => {
    if (!apiKey) {
      setError('OpenAI API key is required for voice input. Please configure it in the app.');
      setModalVisible(true);
      return;
    }

    try {
      setError(null);
      const newRecording = await startRecording();
      setRecording(newRecording);
      setIsRecording(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to start recording';
      setError(errorMessage);
      setModalVisible(true);
      setIsRecording(false);
    }
  };

  const handleStopRecording = async () => {
    if (!recording) return;

    try {
      setIsRecording(false);
      setIsProcessing(true);
      setError(null);

      const audioUri = await stopRecording(recording);
      setRecording(null);

      if (!audioUri) {
        throw new Error('Failed to get audio file');
      }

      const transcribedText = await transcribeAudio(audioUri, apiKey!);

      await cleanupAudioFile(audioUri);

      if (transcribedText.trim().length > 0) {
        const parsedTasks = parseTasksFromText(transcribedText);
        if (parsedTasks.length > 0) {
          onTasksParsed(parsedTasks);
        }
      }

      setIsProcessing(false);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to process audio';
      setError(errorMessage);
      setModalVisible(true);
      setIsProcessing(false);
      setRecording(null);
    }
  };

  const handlePress = () => {
    if (isRecording) {
      handleStopRecording();
    } else {
      handleStartRecording();
    }
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.fab, isRecording && styles.fabRecording, isProcessing && styles.fabProcessing]}
        onPress={handlePress}
        disabled={isProcessing}
        activeOpacity={0.8}
      >
        {isProcessing ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <MaterialCommunityIcons 
            name={isRecording ? 'stop' : 'microphone'} 
            size={32} 
            color="#ffffff" 
          />
        )}
      </TouchableOpacity>

      {isRecording && (
        <View style={styles.recordingIndicator}>
          <View style={styles.recordingDot} />
          <Text style={styles.recordingText}>Recording...</Text>
        </View>
      )}

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Error</Text>
            <Text style={styles.modalMessage}>{error || 'An error occurred'}</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabRecording: {
    backgroundColor: '#f44336',
  },
  fabProcessing: {
    backgroundColor: '#FF9800',
  },
  fabText: {
    fontSize: 28,
  },
  recordingIndicator: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f44336',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
    marginRight: 8,
  },
  recordingText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    width: '80%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  modalMessage: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  modalButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});

