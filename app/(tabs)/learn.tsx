import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { ProfessionalBottomTabs } from '@/components/ProfessionalBottomTabs';
import { CppLearningInterface } from '@/components/CppLearningInterface';
import { NotesToMindmapInterface } from '@/components/NotesToMindmapInterface';

export default function LearnScreen() {
  const [showCppInterface, setShowCppInterface] = useState(false);
  const [showMindmapInterface, setShowMindmapInterface] = useState(false);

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
        <View style={styles.content}>
          <Text style={styles.title}>Learn</Text>
          <Text style={styles.subtitle}>Choose Your Learning Path</Text>
          <Text style={styles.description}>
            Master programming languages with interactive lessons and hands-on practice.
          </Text>

          {/* C++ Learning Card */}
          <TouchableOpacity 
            style={styles.learningCard}
            onPress={() => setShowCppInterface(true)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(59, 130, 246, 0.15)', 'rgba(37, 99, 235, 0.1)']}
              style={styles.cardGradient}
            />
            
            <View style={styles.cardIcon}>
              <Svg width={32} height={32} viewBox="0 0 24 24">
                <Path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
              </Svg>
            </View>
            
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Learn C++</Text>
              <Text style={styles.cardDescription}>
                Master C++ programming from basics to advanced concepts with interactive lessons
              </Text>
              
              <View style={styles.cardStats}>
                <View style={styles.statBadge}>
                  <Text style={styles.statText}>6 Modules</Text>
                </View>
                <View style={styles.statBadge}>
                  <Text style={styles.statText}>15+ Hours</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.cardArrow}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Path d="M5 12h14M12 5l7 7-7 7" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </TouchableOpacity>

          {/* Notes to Mindmap Card */}
          <TouchableOpacity 
            style={styles.learningCard}
            onPress={() => setShowMindmapInterface(true)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(245, 158, 11, 0.15)', 'rgba(217, 119, 6, 0.1)']}
              style={styles.cardGradient}
            />
            
            <View style={styles.cardIcon}>
              <Svg width={32} height={32} viewBox="0 0 24 24">
                <Circle cx="12" cy="12" r="3" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="6" cy="6" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="18" cy="6" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="6" cy="18" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Circle cx="18" cy="18" r="2" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
                <Path d="M9 10L7.5 8.5 M15 10L16.5 8.5 M9 14L7.5 15.5 M15 14L16.5 15.5" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
              </Svg>
            </View>
            
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Notes to Mindmap</Text>
              <Text style={styles.cardDescription}>
                Transform your handwritten or typed notes into interactive visual mindmaps
              </Text>
              
              <View style={styles.cardStats}>
                <View style={styles.statBadge}>
                  <Text style={styles.statText}>AI Powered</Text>
                </View>
                <View style={styles.statBadge}>
                  <Text style={styles.statText}>Visual Learning</Text>
                </View>
              </View>
            </View>
            
            <View style={styles.cardArrow}>
              <Svg width={20} height={20} viewBox="0 0 24 24">
                <Path d="M5 12h14M12 5l7 7-7 7" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </TouchableOpacity>

          {/* Coming Soon Cards */}
          <View style={styles.comingSoonContainer}>
            <Text style={styles.comingSoonTitle}>Coming Soon</Text>
            
            <View style={styles.comingSoonCard}>
              <Text style={styles.comingSoonCardTitle}>Python Fundamentals</Text>
              <Text style={styles.comingSoonCardDesc}>Learn Python programming basics</Text>
            </View>
            
            <View style={styles.comingSoonCard}>
              <Text style={styles.comingSoonCardTitle}>JavaScript Mastery</Text>
              <Text style={styles.comingSoonCardDesc}>Modern JavaScript and web development</Text>
            </View>
          </View>
        </View>

        {/* macOS-style Floating Dock */}
        <ProfessionalBottomTabs />
      </SafeAreaView>

      {/* C++ Learning Interface Modal */}
      {showCppInterface && (
        <CppLearningInterface onClose={() => setShowCppInterface(false)} />
      )}

      {/* Notes to Mindmap Interface Modal */}
      {showMindmapInterface && (
        <NotesToMindmapInterface onClose={() => setShowMindmapInterface(false)} />
      )}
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 140, // Space for floating dock
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0ea5e9',
    marginBottom: 16,
    fontFamily: 'Inter',
  },
  description: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 24,
    marginBottom: 32,
    fontFamily: 'Inter',
  },
  learningCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  cardIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  cardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 20,
    marginBottom: 12,
    fontFamily: 'Inter',
  },
  cardStats: {
    flexDirection: 'row',
    gap: 8,
  },
  statBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statText: {
    fontSize: 10,
    color: '#3b82f6',
    fontWeight: '600',
    fontFamily: 'Inter',
  },
  cardArrow: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 16,
  },
  comingSoonContainer: {
    flex: 1,
  },
  comingSoonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 16,
    fontFamily: 'Inter',
  },
  comingSoonCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    opacity: 0.6,
  },
  comingSoonCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
    fontFamily: 'Inter',
  },
  comingSoonCardDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: 'Inter',
  },
});