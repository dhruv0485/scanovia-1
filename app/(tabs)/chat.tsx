import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ChatInterface } from '@/components/chat/ChatInterface';

export default function ChatScreen() {

  return (
    <View style={styles.container}>
      <ChatInterface />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e293b',
  },
});