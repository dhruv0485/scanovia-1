import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

interface AttachmentPanelProps {
  onClose: () => void;
  onAttach: (type: 'image' | 'file' | 'voice' | 'camera', data?: any) => void;
}

export function AttachmentPanel({ onClose, onAttach }: AttachmentPanelProps) {
  const attachmentOptions = [
    {
      id: 'camera',
      title: 'Camera',
      subtitle: 'Take a photo',
      icon: 'camera',
      color: '#10b981',
    },
    {
      id: 'image',
      title: 'Gallery',
      subtitle: 'Choose from photos',
      icon: 'image',
      color: '#8b5cf6',
    },
    {
      id: 'file',
      title: 'Document',
      subtitle: 'Upload a file',
      icon: 'file',
      color: '#f59e0b',
    },
    {
      id: 'voice',
      title: 'Voice Note',
      subtitle: 'Record audio',
      icon: 'microphone',
      color: '#ef4444',
    },
  ];

  const renderIcon = (iconType: string, color: string) => {
    const size = 24;
    
    switch (iconType) {
      case 'camera':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
            <Circle cx="12" cy="13" r="4" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      case 'image':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="8.5" cy="8.5" r="1.5" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M21 15l-5-5L5 21" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      case 'file':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
            <Path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      case 'microphone':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
            <Path
              d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Backdrop */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      />

      {/* Panel */}
      <View style={styles.panel}>
        {/* Glass morphism background */}
        {Platform.OS === 'ios' ? (
          <BlurView intensity={100} style={styles.blurBackground} />
        ) : (
          <View style={styles.androidBackground} />
        )}
        
        <LinearGradient
          colors={[
            'rgba(255, 255, 255, 0.2)',
            'rgba(255, 255, 255, 0.1)',
            'rgba(255, 255, 255, 0.15)',
          ]}
          style={styles.gradientOverlay}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Add Attachment</Text>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Svg width={20} height={20} viewBox="0 0 24 24">
              <Path
                d="M18 6L6 18M6 6l12 12"
                stroke="rgba(255, 255, 255, 0.7)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </TouchableOpacity>
        </View>

        {/* Options */}
        <View style={styles.optionsContainer}>
          {attachmentOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.option}
              onPress={() => onAttach(option.id as any)}
              activeOpacity={0.8}
            >
              <View style={[styles.iconContainer, { backgroundColor: `${option.color}20` }]}>
                {renderIcon(option.icon, option.color)}
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
              </View>
              <Svg width={16} height={16} viewBox="0 0 24 24">
                <Path
                  d="M9 18l6-6-6-6"
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </TouchableOpacity>
          ))}
        </View>

        {/* Border */}
        <View style={styles.border} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    zIndex: 1000,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  panel: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  androidBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionsContainer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  optionSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  border: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
});