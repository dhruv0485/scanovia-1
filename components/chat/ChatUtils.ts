import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

// Optional imports - handle gracefully if not installed
let DocumentPicker: any = null;
let Audio: any = null;

try {
  DocumentPicker = require('expo-document-picker');
} catch (e) {
  console.warn('expo-document-picker not installed. Document picking will be disabled.');
}

try {
  Audio = require('expo-audio');
} catch (e) {
  console.warn('expo-audio not installed. Voice recording will be disabled.');
}

export interface AttachmentFile {
  type: 'image' | 'document' | 'audio';
  uri: string;
  name: string;
  size?: number;
  mimeType?: string;
}

export class ChatUtils {
  // Request permissions for camera and microphone
  static async requestPermissions() {
    try {
      // Camera permissions
      const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
      const mediaLibraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      // Audio permissions (only if Audio is available)
      let audioPermission = { status: 'denied' };
      if (Audio) {
        audioPermission = await Audio.requestPermissionsAsync();
      }
      
      return {
        camera: cameraPermission.status === 'granted',
        mediaLibrary: mediaLibraryPermission.status === 'granted',
        audio: audioPermission.status === 'granted',
      };
    } catch (error) {
      console.error('Error requesting permissions:', error);
      return {
        camera: false,
        mediaLibrary: false,
        audio: false,
      };
    }
  }

  // Take a photo with camera
  static async takePhoto(): Promise<AttachmentFile | null> {
    try {
      const permissions = await this.requestPermissions();
      if (!permissions.camera) {
        Alert.alert('Permission Required', 'Camera permission is required to take photos.');
        return null;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        return {
          type: 'image',
          uri: asset.uri,
          name: `photo_${Date.now()}.jpg`,
          size: asset.fileSize,
        };
      }
      return null;
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
      return null;
    }
  }

  // Pick image from gallery
  static async pickImage(): Promise<AttachmentFile | null> {
    try {
      const permissions = await this.requestPermissions();
      if (!permissions.mediaLibrary) {
        Alert.alert('Permission Required', 'Media library permission is required to select photos.');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        return {
          type: 'image',
          uri: asset.uri,
          name: asset.fileName || `image_${Date.now()}.jpg`,
          size: asset.fileSize,
        };
      }
      return null;
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select image. Please try again.');
      return null;
    }
  }

  // Pick document
  static async pickDocument(): Promise<AttachmentFile | null> {
    if (!DocumentPicker) {
      Alert.alert('Feature Unavailable', 'Document picker is not available. Please install expo-document-picker.');
      return null;
    }

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        return {
          type: 'document',
          uri: asset.uri,
          name: asset.name,
          size: asset.size || undefined,
          mimeType: asset.mimeType || undefined,
        };
      }
      return null;
    } catch (error) {
      console.error('Error picking document:', error);
      Alert.alert('Error', 'Failed to select document. Please try again.');
      return null;
    }
  }

  // Start voice recording
  static async startRecording(): Promise<any | null> {
    if (!Audio) {
      Alert.alert('Feature Unavailable', 'Voice recording is not available. Please install expo-audio.');
      return null;
    }

    try {
      const permissions = await this.requestPermissions();
      if (!permissions.audio) {
        Alert.alert('Permission Required', 'Microphone permission is required to record audio.');
        return null;
      }

      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync({
        android: {
          extension: '.m4a',
          outputFormat: Audio.AndroidOutputFormat.MPEG_4,
          audioEncoder: Audio.AndroidAudioEncoder.AAC,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: '.m4a',
          outputFormat: Audio.IOSOutputFormat.MPEG4AAC,
          audioQuality: Audio.IOSAudioQuality.HIGH,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: 'audio/webm',
          bitsPerSecond: 128000,
        },
      });

      await recording.startAsync();
      return recording;
    } catch (error) {
      console.error('Error starting recording:', error);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
      return null;
    }
  }

  // Stop voice recording
  static async stopRecording(recording: any): Promise<AttachmentFile | null> {
    if (!Audio || !recording) {
      return null;
    }

    try {
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      if (uri) {
        return {
          type: 'audio',
          uri,
          name: `voice_note_${Date.now()}.m4a`,
        };
      }
      return null;
    } catch (error) {
      console.error('Error stopping recording:', error);
      Alert.alert('Error', 'Failed to stop recording. Please try again.');
      return null;
    }
  }

  // Format file size
  static formatFileSize(bytes: number): string {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  }

  // Generate AI response (placeholder - replace with actual AI integration)
  static generateAIResponse(userMessage: string, attachments?: AttachmentFile[]): string {
    const responses = [
      "I can see you've shared some content with me. Let me analyze it and provide you with helpful insights.",
      "That's an interesting question! Based on what you've shared, here's what I think...",
      "I understand what you're asking. Let me break this down for you step by step.",
      "Great question! I can help you with that. Here's a comprehensive answer...",
      "I've reviewed your message and any attachments. Here's my analysis and recommendations...",
    ];

    if (attachments && attachments.length > 0) {
      const imageCount = attachments.filter(a => a.type === 'image').length;
      const docCount = attachments.filter(a => a.type === 'document').length;
      const audioCount = attachments.filter(a => a.type === 'audio').length;

      if (imageCount > 0) {
        return `I can see you've shared ${imageCount} image${imageCount > 1 ? 's' : ''} with me. Let me analyze the visual content and provide insights based on what I observe.`;
      }
      if (docCount > 0) {
        return `I've received ${docCount} document${docCount > 1 ? 's' : ''} from you. I'll review the content and provide you with a detailed analysis and any relevant information.`;
      }
      if (audioCount > 0) {
        return `I've received your voice message. I'll process the audio content and respond to your questions or comments accordingly.`;
      }
    }

    return responses[Math.floor(Math.random() * responses.length)];
  }
}