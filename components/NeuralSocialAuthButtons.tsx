import * as Haptics from 'expo-haptics';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface NeuralSocialAuthButtonsProps {
  onSuccess: () => void;
}

export function NeuralSocialAuthButtons({ onSuccess }: NeuralSocialAuthButtonsProps) {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  
  const googleScaleAnim = useRef(new Animated.Value(1)).current;
  const appleScaleAnim = useRef(new Animated.Value(1)).current;
  const googleGlowAnim = useRef(new Animated.Value(0)).current;
  const appleGlowAnim = useRef(new Animated.Value(0)).current;

  const handleSocialAuth = async (provider: 'google' | 'apple') => {
    setIsLoading(provider);
    
    const scaleAnim = provider === 'google' ? googleScaleAnim : appleScaleAnim;
    const glowAnim = provider === 'google' ? googleGlowAnim : appleGlowAnim;
    
    // Animate button press
    Animated.parallel([
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    // Simulate social auth
    setTimeout(() => {
      Animated.timing(glowAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
      
      setIsLoading(null);
      onSuccess();
    }, 2000);
  };

  const renderSocialButton = (
    provider: 'google' | 'apple',
    icon: string,
    label: string,
    colors: { primary: string; secondary: string; glow: string }
  ) => {
    const isProviderLoading = isLoading === provider;
    const scaleAnim = provider === 'google' ? googleScaleAnim : appleScaleAnim;
    const glowAnim = provider === 'google' ? googleGlowAnim : appleGlowAnim;
    
    return (
      <Animated.View
        style={[
          styles.socialButtonContainer,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.socialButton,
            {
              backgroundColor: colors.primary,
              borderColor: colors.secondary,
            },
          ]}
          onPress={() => handleSocialAuth(provider)}
          disabled={!!isLoading}
          testID={`${provider}-auth-button`}
        >
          <Animated.View
            style={[
              styles.socialButtonGlow,
              {
                backgroundColor: colors.glow,
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.3],
                }),
              },
            ]}
          />
          
          <View style={styles.socialButtonContent}>
            <View style={styles.socialIcon}>
              <Text style={styles.socialIconText}>{icon}</Text>
            </View>
            
            <Text style={styles.socialButtonText}>
              {isProviderLoading 
                ? 'Connecting...' 
                : `Continue with ${label}`
              }
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {renderSocialButton(
        'google',
        'G',
        'Google',
        {
          primary: 'rgba(66, 133, 244, 0.1)',
          secondary: 'rgba(66, 133, 244, 0.3)',
          glow: '#4285f4',
        }
      )}
      
      {renderSocialButton(
        'apple',
        '🍎',
        'Apple',
        {
          primary: 'rgba(255, 255, 255, 0.05)',
          secondary: 'rgba(255, 255, 255, 0.2)',
          glow: '#ffffff',
        }
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 12,
  },
  socialButtonContainer: {
    width: '100%',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  socialButtonGlow: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  socialButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  socialIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  socialIconText: {
    fontSize: 14,
    fontWeight: '600' as const,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: '#ffffff',
    letterSpacing: 0.3,
  },
});