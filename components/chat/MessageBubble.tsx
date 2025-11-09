import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Message } from './ChatInterface';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <View style={[
      styles.container,
      message.isUser ? styles.userContainer : styles.aiContainer
    ]}>
      <View style={[
        styles.bubble,
        message.isUser ? styles.userBubble : styles.aiBubble
      ]}>
        {/* Glass morphism background for AI messages */}
        {!message.isUser && (
          <>
            {Platform.OS === 'ios' ? (
              <BlurView intensity={80} style={styles.blurBackground} />
            ) : (
              <View style={styles.androidBackground} />
            )}
            <LinearGradient
              colors={[
                'rgba(255, 255, 255, 0.15)',
                'rgba(255, 255, 255, 0.05)',
                'rgba(255, 255, 255, 0.1)',
              ]}
              style={styles.gradientOverlay}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          </>
        )}

        {/* User message gradient */}
        {message.isUser && (
          <LinearGradient
            colors={['#0ea5e9', '#0284c7', '#0369a1']}
            style={styles.userGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        )}

        <Text style={[
          styles.messageText,
          message.isUser ? styles.userText : styles.aiText
        ]}>
          {message.text}
        </Text>

        {/* Attachments */}
        {message.attachments && message.attachments.length > 0 && (
          <View style={styles.attachmentsContainer}>
            {message.attachments.map((attachment, index) => (
              <View key={index} style={styles.attachment}>
                <Text style={styles.attachmentText}>
                  {attachment.type}: {attachment.name || 'File'}
                </Text>
              </View>
            ))}
          </View>
        )}

        <Text style={[
          styles.timestamp,
          message.isUser ? styles.userTimestamp : styles.aiTimestamp
        ]}>
          {formatTime(message.timestamp)}
        </Text>
      </View>

      {/* AI Avatar */}
      {!message.isUser && (
        <View style={styles.aiAvatar}>
          <LinearGradient
            colors={['#0ea5e9', '#0284c7']}
            style={styles.avatarGradient}
          >
            <Text style={styles.avatarText}>AI</Text>
          </LinearGradient>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    paddingHorizontal: 4,
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  aiContainer: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  userBubble: {
    borderBottomRightRadius: 6,
    marginLeft: 40,
  },
  aiBubble: {
    borderBottomLeftRadius: 6,
    marginRight: 40,
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  androidBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  userGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
  },
  userText: {
    color: '#ffffff',
  },
  aiText: {
    color: 'rgba(255, 255, 255, 0.9)',
  },
  attachmentsContainer: {
    marginTop: 8,
    gap: 4,
  },
  attachment: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  attachmentText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  timestamp: {
    fontSize: 11,
    marginTop: 6,
    fontWeight: '500',
  },
  userTimestamp: {
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
  },
  aiTimestamp: {
    color: 'rgba(255, 255, 255, 0.5)',
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    marginTop: 4,
    overflow: 'hidden',
  },
  avatarGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});