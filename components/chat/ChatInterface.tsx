import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
// Optional import for Audio
let Audio: any = null;
try {
  Audio = require('expo-audio');
} catch (e) {
  console.warn('expo-audio not installed. Voice recording will be disabled.');
}
import { ChatInput } from './ChatInput';
import { MessageBubble } from './MessageBubble';
import { ChatHeader } from './ChatHeader';
import { AttachmentPanel } from './AttachmentPanel';
import { VoiceRecorder } from './VoiceRecorder';
import { HamburgerMenu } from './HamburgerMenu';
import { ChatUtils, AttachmentFile } from './ChatUtils';

const { height } = Dimensions.get('window');

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  attachments?: AttachmentFile[];
}

interface ChatInterfaceProps {
  onBack?: () => void;
}

export function ChatInterface({ onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI assistant. I can help you with your studies, answer questions, analyze documents, and much more. How can I assist you today?',
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [showAttachments, setShowAttachments] = useState(false);
  const [showHamburgerMenu, setShowHamburgerMenu] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState<any | null>(null);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleSendMessage = (text: string, attachments?: AttachmentFile[]) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date(),
      attachments,
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: ChatUtils.generateAIResponse(text, attachments),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleAttachment = async (type: 'image' | 'file' | 'voice' | 'camera') => {
    let attachment: AttachmentFile | null = null;

    try {
      switch (type) {
        case 'camera':
          attachment = await ChatUtils.takePhoto();
          break;
        case 'image':
          attachment = await ChatUtils.pickImage();
          break;
        case 'file':
          attachment = await ChatUtils.pickDocument();
          break;
        case 'voice':
          await handleVoiceRecording();
          return;
      }

      if (attachment) {
        handleSendMessage('', [attachment]);
      }
    } catch (error) {
      console.error('Error handling attachment:', error);
    }
    
    setShowAttachments(false);
  };

  const handleVoiceRecording = async () => {
    if (isRecording) {
      // Stop recording
      if (recording) {
        const audioFile = await ChatUtils.stopRecording(recording);
        if (audioFile) {
          handleSendMessage('', [audioFile]);
        }
        setRecording(null);
      }
      setIsRecording(false);
    } else {
      // Start recording
      const newRecording = await ChatUtils.startRecording();
      if (newRecording) {
        setRecording(newRecording);
        setIsRecording(true);
      }
    }
  };

  const handleCancelRecording = async () => {
    if (recording) {
      await recording.stopAndUnloadAsync();
      setRecording(null);
    }
    setIsRecording(false);
  };

  const handleSelectChat = (chatId: string) => {
    // Here you would typically load the selected chat
    // For now, we'll just show a message
    const selectedChatMessage: Message = {
      id: Date.now().toString(),
      text: `Loaded chat: ${chatId}`,
      isUser: false,
      timestamp: new Date(),
    };
    setMessages([selectedChatMessage]);
  };

  const handleStartNewChat = () => {
    // Reset messages to start a new chat
    setMessages([
      {
        id: '1',
        text: 'Hello! I\'m your AI assistant. I can help you with your studies, answer questions, analyze documents, and much more. How can I assist you today?',
        isUser: false,
        timestamp: new Date(),
      },
    ]);
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <View style={styles.container}>
      {/* Professional gradient background */}
      <LinearGradient
        colors={['#1e293b', '#0f172a', '#020617']}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ChatHeader 
          onBack={onBack} 
          onMenuPress={() => setShowHamburgerMenu(true)}
        />

        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </ScrollView>

        {isRecording && (
          <VoiceRecorder
            isRecording={isRecording}
            onStartRecording={handleVoiceRecording}
            onStopRecording={handleVoiceRecording}
            onCancel={handleCancelRecording}
          />
        )}

        {showAttachments && (
          <AttachmentPanel
            onClose={() => setShowAttachments(false)}
            onAttach={handleAttachment}
          />
        )}

        <ChatInput
          onSendMessage={handleSendMessage}
          onToggleAttachments={() => setShowAttachments(!showAttachments)}
          onVoiceRecord={handleVoiceRecording}
          isRecording={isRecording}
        />
      </KeyboardAvoidingView>

      {/* Hamburger Menu */}
      <HamburgerMenu
        visible={showHamburgerMenu}
        onClose={() => setShowHamburgerMenu(false)}
        onSelectChat={handleSelectChat}
        onStartNewChat={handleStartNewChat}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e293b',
  },
  backgroundGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    paddingTop: 16,
    paddingBottom: 20,
  },
});