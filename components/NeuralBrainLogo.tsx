import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';

interface NeuralBrainLogoProps {
  visible: boolean;
}

export function NeuralBrainLogo({ visible }: NeuralBrainLogoProps) {
  const pulseAnim = useRef(new Animated.Value(0.8)).current;
  const circuitAnim = useRef(new Animated.Value(0)).current;
  const brainAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Brain formation animation
      Animated.timing(brainAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }).start();

      // Circuit lighting up animation
      Animated.timing(circuitAnim, {
        toValue: 1,
        duration: 1500,
        delay: 300,
        useNativeDriver: true,
      }).start();

      // Glow effect
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 800,
        delay: 800,
        useNativeDriver: true,
      }).start();

      // Pulsing lightbulb animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.3,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0.8,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [visible]);

  if (!visible) return null;

  // For web compatibility, avoid complex SVG animations
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: brainAnim,
              transform: [{ scale: brainAnim }],
            },
          ]}
        >
          <Svg width="140" height="140" viewBox="0 0 140 140">
            <Defs>
              <RadialGradient id="brainGradient" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor="rgba(0, 255, 255, 0.8)" />
                <Stop offset="100%" stopColor="rgba(255, 0, 255, 0.4)" />
              </RadialGradient>
              <LinearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#00ffff" />
                <Stop offset="50%" stopColor="#ffffff" />
                <Stop offset="100%" stopColor="#ff00ff" />
              </LinearGradient>
            </Defs>
            
            {/* Brain outline */}
            <Path
              d="M35 45 C35 28, 52 18, 70 18 C88 18, 105 28, 105 45 C105 52, 102 58, 98 63 C102 68, 105 74, 105 81 C105 98, 88 108, 70 108 C52 108, 35 98, 35 81 C35 74, 38 68, 42 63 C38 58, 35 52, 35 45 Z"
              stroke="url(#brainGradient)"
              strokeWidth="3"
              fill="none"
              opacity="0.8"
            />
            
            {/* Neural pathways */}
            <Path
              d="M45 40 L55 40 L55 50 M85 40 L95 40 L95 50 M50 60 L90 60 M55 75 L85 75 M60 85 L80 85"
              stroke="url(#circuitGradient)"
              strokeWidth="2"
              fill="none"
              opacity="0.9"
            />
            
            {/* Neural nodes */}
            <Circle cx="55" cy="40" r="3" fill="#00ffff" opacity="0.9" />
            <Circle cx="95" cy="40" r="3" fill="#00ffff" opacity="0.9" />
            <Circle cx="70" cy="60" r="3" fill="#ffffff" opacity="0.9" />
            <Circle cx="70" cy="75" r="3" fill="#ff00ff" opacity="0.9" />
            
            {/* Central lightbulb */}
            <Circle
              cx="70"
              cy="70"
              r="12"
              fill="rgba(255, 255, 255, 0.2)"
              stroke="#ffffff"
              strokeWidth="2"
              opacity="0.8"
            />
            <Circle
              cx="70"
              cy="70"
              r="6"
              fill="#ffffff"
              opacity="0.9"
            />
          </Svg>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: brainAnim,
            transform: [{ scale: brainAnim }],
          },
        ]}
      >
        {/* Outer glow effect */}
        <Animated.View
          style={[
            styles.outerGlow,
            {
              opacity: glowAnim,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        />
        
        <Svg width="140" height="140" viewBox="0 0 140 140">
          <Defs>
            <RadialGradient id="brainGradient" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="rgba(0, 255, 255, 0.8)" />
              <Stop offset="100%" stopColor="rgba(255, 0, 255, 0.4)" />
            </RadialGradient>
            <LinearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#00ffff" />
              <Stop offset="50%" stopColor="#ffffff" />
              <Stop offset="100%" stopColor="#ff00ff" />
            </LinearGradient>
            <RadialGradient id="lightbulbGradient" cx="50%" cy="50%" r="50%">
              <Stop offset="0%" stopColor="#ffffff" />
              <Stop offset="70%" stopColor="rgba(255, 255, 255, 0.8)" />
              <Stop offset="100%" stopColor="rgba(255, 255, 255, 0.3)" />
            </RadialGradient>
          </Defs>
          
          {/* Brain outline */}
          <Path
            d="M35 45 C35 28, 52 18, 70 18 C88 18, 105 28, 105 45 C105 52, 102 58, 98 63 C102 68, 105 74, 105 81 C105 98, 88 108, 70 108 C52 108, 35 98, 35 81 C35 74, 38 68, 42 63 C38 58, 35 52, 35 45 Z"
            stroke="url(#brainGradient)"
            strokeWidth="3"
            fill="none"
          />
          
          {/* Neural pathways */}
          <Animated.View style={{ opacity: circuitAnim }}>
            <Path
              d="M45 40 L55 40 L55 50 M85 40 L95 40 L95 50 M50 60 L90 60 M55 75 L85 75 M60 85 L80 85"
              stroke="url(#circuitGradient)"
              strokeWidth="2"
              fill="none"
            />
            
            {/* Neural nodes */}
            <Circle cx="55" cy="40" r="3" fill="#00ffff" />
            <Circle cx="95" cy="40" r="3" fill="#00ffff" />
            <Circle cx="70" cy="60" r="3" fill="#ffffff" />
            <Circle cx="70" cy="75" r="3" fill="#ff00ff" />
          </Animated.View>
          
          {/* Central lightbulb */}
          <Animated.View
            style={{
              transform: [{ scale: pulseAnim }],
            }}
          >
            <Circle
              cx="70"
              cy="70"
              r="12"
              fill="rgba(255, 255, 255, 0.2)"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <Circle
              cx="70"
              cy="70"
              r="6"
              fill="url(#lightbulbGradient)"
            />
          </Animated.View>
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
  },
});