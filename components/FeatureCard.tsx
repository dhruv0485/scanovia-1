import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';

interface Feature {
  id: string;
  title: string;
  icon: string;
  description: string;
}

interface FeatureCardProps {
  feature: Feature;
  onPress: () => void;
}

export function FeatureCard({ feature, onPress }: FeatureCardProps) {
  const renderIcon = (iconType: string) => {
    const color = '#0ea5e9';
    const size = 24;

    switch (iconType) {
      case 'chat':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
            <Circle cx="9" cy="10" r="1" fill={color} />
            <Circle cx="15" cy="10" r="1" fill={color} />
            <Circle cx="12" cy="10" r="1" fill={color} />
          </Svg>
        );
      case 'mindmap':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="6" cy="6" r="2" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="18" cy="6" r="2" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="6" cy="18" r="2" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="18" cy="18" r="2" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M9.5 10.5L7.5 8.5 M14.5 10.5L16.5 8.5 M9.5 13.5L7.5 15.5 M14.5 13.5L16.5 15.5" stroke={color} strokeWidth="2" />
          </Svg>
        );
      case 'flowchart':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M6 4h4v4H6z M14 4h4v4h-4z M6 14h4v4H6z M14 14h4v4h-4z" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M10 6h4 M8 10v4 M16 10v4 M10 16h4" stroke={color} strokeWidth="2" />
          </Svg>
        );
      case 'code':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z"
              stroke={color}
              strokeWidth="2"
              fill="none"
            />
          </Svg>
        );
      default:
        return (
          <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" fill="none" />
        );
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
        style={styles.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      <View style={styles.iconContainer}>
        {renderIcon(feature.icon)}
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.title}>{feature.title}</Text>
        <Text style={styles.description}>{feature.description}</Text>
      </View>
      
      <View style={styles.arrow}>
        <Svg width={16} height={16} viewBox="0 0 24 24">
          <Path d="M9 18l6-6-6-6" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="2" fill="none" />
        </Svg>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
    fontFamily: 'Inter',
  },
  description: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
    fontFamily: 'Inter',
  },
  arrow: {
    marginLeft: 8,
  },
});