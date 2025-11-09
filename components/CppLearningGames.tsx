import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface CppLearningGamesProps {
  onClose: () => void;
  topicId: string;
}

interface GameCard {
  id: string;
  title: string;
  description: string;
  type: 'memory' | 'puzzle' | 'quiz' | 'coding';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  icon: string;
  color: string[];
}

interface MemoryCard {
  id: number;
  content: string;
  type: 'keyword' | 'operator' | 'concept';
  isFlipped: boolean;
  isMatched: boolean;
}

const gamesByTopic: Record<string, GameCard[]> = 