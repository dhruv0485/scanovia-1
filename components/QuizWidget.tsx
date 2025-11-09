import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';

export function QuizWidget() {
  const QuizIcon = () => (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="10" stroke="#0ea5e9" strokeWidth="2" fill="none" />
      <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#0ea5e9" strokeWidth="2" fill="none" />
      <Circle cx="12" cy="17" r="1" fill="#0ea5e9" />
    </Svg>
  );

  return (
    <TouchableOpacity style={styles.widget} activeOpacity={0.8}>
      <LinearGradient
        colors={['rgba(14, 165, 233, 0.15)', 'rgba(14, 165, 233, 0.05)']}
        style={styles.widgetGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <QuizIcon />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Daily Quiz</Text>
          <Text style={styles.subtitle}>Test your knowledge</Text>
        </View>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.question}>What is the time complexity of binary search?</Text>
        <View style={styles.options}>
          <Text style={styles.option}>A) O(n)</Text>
          <Text style={styles.option}>B) O(log n)</Text>
          <Text style={styles.option}>C) O(n²)</Text>
        </View>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.progress}>Question 1 of 5</Text>
        <Text style={styles.cta}>Start Quiz →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  widgetGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(14, 165, 233, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
    fontFamily: 'Inter',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  content: {
    marginBottom: 16,
  },
  question: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 12,
    lineHeight: 22,
    fontFamily: 'Inter',
  },
  options: {
    gap: 6,
  },
  option: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Inter',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progress: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: 'Inter',
  },
  cta: {
    fontSize: 14,
    fontWeight: '500',
    color: '#0ea5e9',
    fontFamily: 'Inter',
  },
});