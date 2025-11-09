import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Platform,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Svg, { Path, Circle } from 'react-native-svg';
import { useRouter } from 'expo-router';

interface RecentChat {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
}

interface HamburgerMenuProps {
  visible: boolean;
  onClose: () => void;
  onSelectChat?: (chatId: string) => void;
  onStartNewChat?: () => void;
}

export function HamburgerMenu({ visible, onClose, onSelectChat, onStartNewChat }: HamburgerMenuProps) {
  const router = useRouter();
  const [slideAnim] = useState(new Animated.Value(-320));

  // Mock recent chats data
  const recentChats: RecentChat[] = [
    {
      id: '1',
      title: 'Math Problem Solving',
      lastMessage: 'Can you help me with calculus derivatives?',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    },
    {
      id: '2',
      title: 'History Research',
      lastMessage: 'Tell me about World War II timeline',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    },
    {
      id: '3',
      title: 'Science Questions',
      lastMessage: 'Explain photosynthesis process',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    },
    {
      id: '4',
      title: 'Programming Help',
      lastMessage: 'How to implement binary search?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    },
    {
      id: '5',
      title: 'Literature Analysis',
      lastMessage: 'Analyze themes in Romeo and Juliet',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
    },
  ];

  React.useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -320,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, slideAnim]);

  const handleBackToHome = () => {
    onClose();
    router.push('/(tabs)/home');
  };

  const handleSelectChat = (chatId: string) => {
    onClose();
    onSelectChat?.(chatId);
  };

  const handleStartNewChat = () => {
    onClose();
    onStartNewChat?.();
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else {
      return `${days}d ago`;
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        
        <Animated.View
          style={[
            styles.menuContainer,
            {
              transform: [{ translateX: slideAnim }],
            },
          ]}
        >
          <SafeAreaView style={styles.safeArea}>
            {/* Glass morphism background */}
            {Platform.OS === 'ios' ? (
              <BlurView intensity={100} style={styles.blurBackground} />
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

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Chat History</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={onClose}
                activeOpacity={0.7}
              >
                <Svg width={24} height={24} viewBox="0 0 24 24">
                  <Path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="rgba(255, 255, 255, 0.8)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
              </TouchableOpacity>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.startNewChatButton}
                onPress={handleStartNewChat}
                activeOpacity={0.7}
              >
                <Svg width={20} height={20} viewBox="0 0 24 24" style={styles.actionIcon}>
                  <Path
                    d="M12 5v14M5 12h14"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </Svg>
                <Text style={styles.startNewChatText}>Start New Chat</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.backToHomeButton}
                onPress={handleBackToHome}
                activeOpacity={0.7}
              >
                <Svg width={20} height={20} viewBox="0 0 24 24" style={styles.actionIcon}>
                  <Path
                    d="M12 3l8 7v11h-6v-6h-4v6H4V10l8-7z"
                    stroke="#0ea5e9"
                    strokeWidth="2"
                    fill="rgba(14, 165, 233, 0.1)"
                  />
                </Svg>
                <Text style={styles.backToHomeText}>Back to Home</Text>
              </TouchableOpacity>
            </View>

            {/* Recent Chats */}
            <ScrollView style={styles.chatsContainer} showsVerticalScrollIndicator={false}>
              <Text style={styles.sectionTitle}>Recent Chats</Text>
              
              {recentChats.map((chat) => (
                <TouchableOpacity
                  key={chat.id}
                  style={styles.chatItem}
                  onPress={() => handleSelectChat(chat.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.chatIcon}>
                    <Svg width={20} height={20} viewBox="0 0 24 24">
                      <Path
                        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                        stroke="rgba(255, 255, 255, 0.6)"
                        strokeWidth="2"
                        fill="none"
                      />
                      <Circle cx="9" cy="10" r="1" fill="rgba(255, 255, 255, 0.6)" />
                      <Circle cx="15" cy="10" r="1" fill="rgba(255, 255, 255, 0.6)" />
                      <Circle cx="12" cy="10" r="1" fill="rgba(255, 255, 255, 0.6)" />
                    </Svg>
                  </View>
                  
                  <View style={styles.chatContent}>
                    <View style={styles.chatHeader}>
                      <Text style={styles.chatTitle} numberOfLines={1}>
                        {chat.title}
                      </Text>
                      <Text style={styles.chatTimestamp}>
                        {formatTimestamp(chat.timestamp)}
                      </Text>
                    </View>
                    <Text style={styles.chatLastMessage} numberOfLines={2}>
                      {chat.lastMessage}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Border */}
            <View style={styles.border} />
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  menuContainer: {
    width: 320,
    backgroundColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 20,
    zIndex: 1000,
  },
  safeArea: {
    flex: 1,
    position: 'relative',
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(30, 41, 59, 0.9)',
  },
  androidBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerTitle: {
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
  backToHomeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(14, 165, 233, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(14, 165, 233, 0.3)',
  },
  actionButtons: {
    paddingHorizontal: 16,
    paddingTop: 10,
    gap: 8,
  },
  startNewChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  startNewChatText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
  },
  actionIcon: {
    marginRight: 12,
  },
  backToHomeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0ea5e9',
  },
  chatsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 20,
    marginBottom: 12,
    marginLeft: 4,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  chatIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  chatContent: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    flex: 1,
    marginRight: 8,
  },
  chatTimestamp: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
  },
  chatLastMessage: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 18,
  },
  border: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});