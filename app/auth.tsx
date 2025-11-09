import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthForm } from '@/components/AuthForm';
import { BrainLogo } from '@/components/BrainLogo';
import { SocialAuthButtons } from '@/components/SocialAuthButtons';

const { width, height } = Dimensions.get('window');

export default function ProfessionalAuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const cardAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Quick entrance animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(cardAnim, {
        toValue: 0,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleTabSwitch = (tab: 'login' | 'register') => {
    if (tab === activeTab) return;
    setActiveTab(tab);
  };

  const handleAuthSuccess = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      {/* Professional gradient background */}
      <LinearGradient
        colors={['#1e293b', '#0f172a', '#020617']}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header with logo */}
            <Animated.View 
              style={[
                styles.header,
                {
                  opacity: fadeAnim,
                },
              ]}
            >
              <BrainLogo size={60} />
              <Text style={styles.logo}>StudyAI</Text>
            </Animated.View>

            {/* Clean frosted glass card */}
            <Animated.View
              style={[
                styles.cardContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: cardAnim }],
                },
              ]}
            >
              <View style={styles.card}>
                <View style={styles.cardContent}>
                  {/* Clean tab switcher */}
                  <View style={styles.tabContainer}>
                    <TouchableOpacity
                      style={[
                        styles.tab,
                        activeTab === 'login' && styles.activeTab,
                      ]}
                      onPress={() => handleTabSwitch('login')}
                    >
                      <Text
                        style={[
                          styles.tabText,
                          activeTab === 'login' && styles.activeTabText,
                        ]}
                      >
                        Login
                      </Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                      style={[
                        styles.tab,
                        activeTab === 'register' && styles.activeTab,
                      ]}
                      onPress={() => handleTabSwitch('register')}
                    >
                      <Text
                        style={[
                          styles.tabText,
                          activeTab === 'register' && styles.activeTabText,
                        ]}
                      >
                        Register
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <AuthForm 
                    type={activeTab} 
                    onSuccess={handleAuthSuccess}
                  />

                  <View style={styles.divider}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>or continue with</Text>
                    <View style={styles.dividerLine} />
                  </View>

                  <SocialAuthButtons onSuccess={handleAuthSuccess} />
                </View>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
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
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: '#ffffff',
    marginTop: 16,
    fontFamily: 'Inter',
    letterSpacing: 1,
  },
  cardContainer: {
    marginHorizontal: 0,
  },
  card: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  cardContent: {
    padding: 32,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#0ea5e9',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  activeTabText: {
    color: '#ffffff',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '400' as const,
    fontFamily: 'Inter',
  },
});