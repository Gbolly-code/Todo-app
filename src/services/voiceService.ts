// Note: expo-av is deprecated in SDK 54 but still functional
// Future migration to expo-audio recommended when recording API is available
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import { Platform } from 'react-native';

// OpenAI API endpoint for Whisper transcription
const OPENAI_WHISPER_API_URL = 'https://api.openai.com/v1/audio/transcriptions';

export const startRecording = async (): Promise<Audio.Recording> => {
  try {
    const permissionResponse = await Audio.requestPermissionsAsync();
    if (!permissionResponse.granted) {
      throw new Error('Audio recording permission not granted');
    }

    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
        staysActiveInBackground: false,
      });
    } catch (modeError) {
      console.warn('setAudioModeAsync failed, continuing:', modeError);
    }

    const recordingOptions: any = {
      android: {
        extension: '.m4a',
        outputFormat: 2, // MPEG_4
        audioEncoder: 3, // AAC
        sampleRate: 44100,
        numberOfChannels: 2,
        bitRate: 128000,
      },
      ios: {
        extension: '.wav',
        outputFormat: 1819304813, // LINEARPCM ('lpcm')
        sampleRate: 44100,
        numberOfChannels: 2,
        bitRate: 128000,
        audioQuality: 127, // HIGH
        linearPCMBitDepth: 16,
        linearPCMIsBigEndian: false,
        linearPCMIsFloat: false,
      },
    };

    const { recording } = await Audio.Recording.createAsync(recordingOptions);

    return recording;
  } catch (error) {
    console.error('Failed to start recording:', error);
    throw error;
  }
};

export const stopRecording = async (recording: Audio.Recording): Promise<string | null> => {
  try {
    await recording.stopAndUnloadAsync();
    
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });
    } catch (e) {}

    return recording.getURI();
  } catch (error) {
    console.error('Failed to stop recording:', error);
    return null;
  }
};

export const transcribeAudio = async (audioUri: string | null, apiKey: string): Promise<string> => {
  if (!audioUri) {
    throw new Error('No audio URI provided');
  }

  if (!apiKey) {
    throw new Error('OpenAI API key is required');
  }

  try {
    const extension = audioUri.split('.').pop()?.toLowerCase();
    const mimeType = extension === 'm4a' ? 'audio/m4a' : 'audio/mp4';

    const formData = new FormData();
    formData.append('file', {
      uri: audioUri,
      type: mimeType,
      name: `audio.${extension}`,
    } as any);
    formData.append('model', 'whisper-1');

    const response = await fetch(OPENAI_WHISPER_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`OpenAI API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.text || '';
  } catch (error) {
    console.error('Failed to transcribe audio:', error);
    throw error;
  }
};

export const cleanupAudioFile = async (audioUri: string | null): Promise<void> => {
  if (audioUri) {
    try {
      const fileInfo = await FileSystem.getInfoAsync(audioUri);
      if (fileInfo.exists) {
        await FileSystem.deleteAsync(audioUri, { idempotent: true });
      }
    } catch (error) {
      console.error('Failed to cleanup audio file:', error);
    }
  }
};

