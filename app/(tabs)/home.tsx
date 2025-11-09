import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

import { DashboardCarousel } from '@/components/DashboardCarousel';
import { DailyQuizInterface } from '@/components/DailyQuizInterface';
import { CppLearningInterface } from '@/components/CppLearningInterface';
import { NotesToMindmapInterface } from '@/components/NotesToMindmapInterface';
import { ProfessionalBottomTabs } from '@/components/ProfessionalBottomTabs';
import { useRouter } from 'expo-router';

export default function StudentHub() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [userName] = useState('Alex'); // This would come from auth context
  const [showQuiz, setShowQuiz] = useState(false);
  const [showCppLearning, setShowCppLearning] = useState(false);
  const [showMindmap, setShowMindmap] = useState(false);
  const router = useRouter();

  const getFeatureGradient = (featureId: string) => {
    switch (featureId) {
      case 'chat':
        return ['#8b5cf6', '#7c3aed', '#6d28d9'];
      case 'mindmap':
        return ['#f59e0b', '#f97316', '#ef4444'];
      case 'flowchart':
        return ['#10b981', '#059669', '#047857'];
      case 'learn':
        return ['#0ea5e9', '#06b6d4', '#14b8a6'];
      default:
        return ['#6366f1', '#8b5cf6', '#a855f7'];
    }
  };

  const renderFeatureIcon = (iconType: string) => {
    const color = '#ffffff';
    const size = 28;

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
            <Rect x="3" y="3" width="6" height="6" rx="1" stroke={color} strokeWidth="2" fill="none" />
            <Rect x="15" y="3" width="6" height="6" rx="1" stroke={color} strokeWidth="2" fill="none" />
            <Rect x="3" y="15" width="6" height="6" rx="1" stroke={color} strokeWidth="2" fill="none" />
            <Rect x="15" y="15" width="6" height="6" rx="1" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M9 6h6 M6 9v6 M18 9v6 M9 18h6" stroke={color} strokeWidth="2" />
          </Svg>
        );
      case 'code':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M16 18l6-6-6-6M8 6l-6 6 6 6"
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

  useEffect(() => {
    // Quick entrance animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleFeaturePress = (featureType: string) => {
    // Navigate based on feature type
    switch (featureType) {
      case 'chat':
        router.push('/(tabs)/chat');
        break;
      case 'learn':
        setShowCppLearning(true);
        break;
      case 'mindmap':
        setShowMindmap(true);
        break;
      default:
        console.log(`Navigate to ${featureType}`);
    }
  };



  const features = [
    {
      id: 'chat',
      title: 'Chat with AI',
      icon: 'chat',
      description: 'Get instant help and explanations for any topic',
    },
    {
      id: 'mindmap',
      title: 'Notes to Mindmap',
      icon: 'mindmap',
      description: 'Transform notes into beautiful visual maps',
    },
    {
      id: 'flowchart',
      title: 'Flowchart to Code',
      icon: 'flowchart',
      description: 'Convert diagrams into working code',
    },
    {
      id: 'learn',
      title: 'Learn C++',
      icon: 'code',
      description: 'Master programming with interactive lessons',
    },
  ];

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
        <Animated.ScrollView
          style={[styles.scrollView, { opacity: fadeAnim }]}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Welcome Header */}
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Welcome back, {userName}!</Text>

            {/* User Profile Section */}
            <View style={styles.profileSection}>
              {/* Left Side - Profile Info */}
              <View style={styles.profileInfo}>
                <View style={styles.profilePhotoContainer}>
                  <LinearGradient
                    colors={['#8b5cf6', '#7c3aed', '#6d28d9']}
                    style={styles.profilePhotoGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  />
                  <Text style={styles.profileInitials}>A</Text>
                </View>
                <View style={styles.profileDetails}>
                  <Text style={styles.profileUsername}>@alex_student</Text>
                  <Text style={styles.profileJoinDate}>Joined on March 15, 2024</Text>
                </View>
              </View>

              {/* Right Side - Educational Badge */}
              <View style={styles.badgeContainer}>
                <LinearGradient
                  colors={['#f59e0b', '#f97316', '#ef4444']}
                  style={styles.badgeGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />
                <View style={styles.badgeIcon}>
                  <Svg width={16} height={16} viewBox="0 0 24 24">
                    <Path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      fill="#ffffff"
                    />
                  </Svg>
                </View>
                <Text style={styles.badgeText}>C++ Learner</Text>
                <Text style={styles.badgeLevel}>Level 3</Text>
              </View>
            </View>
          </View>

          {/* Dashboard Section - Full Width */}
          <DashboardCarousel />

          {/* Features Section */}
          <View style={styles.featuresSection}>
            <Text style={styles.sectionTitle}>Features</Text>
            <Text style={styles.sectionSubtitle}>Explore powerful tools to enhance your learning</Text>

            <View style={styles.featuresGrid}>
              {features.map((feature) => (
                <TouchableOpacity
                  key={feature.id}
                  style={styles.featureCard}
                  onPress={() => handleFeaturePress(feature.id)}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={getFeatureGradient(feature.id) as [string, string, string]}
                    style={styles.featureGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  />

                  <View style={styles.featureIconContainer}>
                    {renderFeatureIcon(feature.icon)}
                  </View>

                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDescription}>{feature.description}</Text>

                  <View style={styles.featureArrow}>
                    <Svg width={14} height={14} viewBox="0 0 24 24">
                      <Path d="M7 17l10-10M17 7H7" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" fill="none" />
                    </Svg>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>



          {/* Daily Updates Section */}
          <View style={styles.dailyUpdatesSection}>
            <Text style={styles.sectionTitle}>Daily Updates</Text>
            <Text style={styles.sectionSubtitle}>Stay current with fresh content and challenges</Text>

            <View style={styles.updatesGrid}>
              {/* Daily Quiz Card */}
              <TouchableOpacity
                style={styles.updateCard}
                activeOpacity={0.8}
                onPress={() => setShowQuiz(true)}
              >
                <LinearGradient
                  colors={['#667eea', '#764ba2', '#f093fb']}
                  style={styles.updateCardGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />

                {/* Floating particles effect */}
                <View style={styles.particleContainer}>
                  <View style={[styles.particle, styles.particle1]} />
                  <View style={[styles.particle, styles.particle2]} />
                  <View style={[styles.particle, styles.particle3]} />
                </View>

                <View style={styles.updateIconContainer}>
                  <Svg width={32} height={32} viewBox="0 0 24 24">
                    <Circle cx="12" cy="12" r="10" stroke="#ffffff" strokeWidth="2.5" fill="none" />
                    <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#ffffff" strokeWidth="2" fill="none" />
                    <Circle cx="12" cy="17" r="1.5" fill="#ffffff" />
                  </Svg>
                </View>

                <Text style={styles.updateTitle}>Daily Quiz</Text>
                <Text style={styles.updateDescription}>Challenge yourself with curated questions and earn XP points</Text>

                <View style={styles.quizStats}>
                  <View style={styles.statBadge}>
                    <Text style={styles.statText}>5 Questions</Text>
                  </View>
                  <View style={styles.statBadge}>
                    <Text style={styles.statText}>+50 XP</Text>
                  </View>
                </View>

                <View style={styles.updateArrow}>
                  <Svg width={16} height={16} viewBox="0 0 24 24">
                    <Path d="M5 12h14M12 5l7 7-7 7" stroke="rgba(255, 255, 255, 0.9)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </Svg>
                </View>
              </TouchableOpacity>

              {/* Latest News Card - Enhanced with Technical Education Background */}
              <TouchableOpacity style={styles.newsCard} activeOpacity={0.8}>
                {/* Professional Technical Education Background */}
                <LinearGradient
                  colors={['#1e3a8a', '#3730a3', '#581c87', '#7c2d12']}
                  style={styles.newsCardGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />

                {/* Technical Pattern Overlay */}
                <View style={styles.techPattern}>
                  {/* Circuit Board Pattern */}
                  <Svg style={styles.circuitPattern} width="100%" height="100%" viewBox="0 0 400 200">
                    {/* Horizontal lines */}
                    <Path d="M0 50 L400 50" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <Path d="M0 100 L400 100" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                    <Path d="M0 150 L400 150" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                    {/* Vertical lines */}
                    <Path d="M100 0 L100 200" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                    <Path d="M200 0 L200 200" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                    <Path d="M300 0 L300 200" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                    {/* Circuit nodes */}
                    <Circle cx="100" cy="50" r="3" fill="rgba(255,255,255,0.15)" />
                    <Circle cx="200" cy="100" r="3" fill="rgba(255,255,255,0.12)" />
                    <Circle cx="300" cy="150" r="3" fill="rgba(255,255,255,0.15)" />

                    {/* Connecting paths */}
                    <Path d="M100 50 L200 100 L300 150" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" fill="none" />
                  </Svg>

                  {/* Floating Code Elements */}
                  <View style={styles.codeElements}>
                    <Text style={styles.codeSnippet1}>{'{ }'}</Text>
                    <Text style={styles.codeSnippet2}>{'</>'}</Text>
                    <Text style={styles.codeSnippet3}>{'#include'}</Text>
                    <Text style={styles.codeSnippet4}>{'AI'}</Text>
                  </View>

                  {/* Animated Dots */}
                  <View style={styles.animatedDots}>
                    <View style={[styles.dot, styles.dot1]} />
                    <View style={[styles.dot, styles.dot2]} />
                    <View style={[styles.dot, styles.dot3]} />
                    <View style={[styles.dot, styles.dot4]} />
                  </View>
                </View>

                <View style={styles.newsIconContainer}>
                  <View style={styles.liveIndicator}>
                    <View style={styles.liveDot} />
                    <Text style={styles.liveText}>LIVE</Text>
                  </View>

                  {/* Enhanced News Icon */}
                  <Svg width={36} height={36} viewBox="0 0 24 24">
                    <Path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#ffffff" strokeWidth="2" fill="rgba(255,255,255,0.1)" />
                    <Path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Tech symbols */}
                    <Circle cx="18" cy="6" r="2" stroke="#60a5fa" strokeWidth="1.5" fill="none" />
                    <Path d="M16 4 L20 8" stroke="#60a5fa" strokeWidth="1" />
                  </Svg>
                </View>

                <Text style={styles.newsTitle}>Latest Tech News</Text>
                <Text style={styles.newsDescription}>Discover cutting-edge developments in programming, AI, and educational technology</Text>

                <View style={styles.newsPreview}>
                  <View style={styles.newsItem}>
                    <View style={styles.newsIndicator} />
                    <Text style={styles.newsText} numberOfLines={1}>C++23 Standard Released</Text>
                    <View style={styles.newsBadge}>
                      <Text style={styles.newsBadgeText}>NEW</Text>
                    </View>
                  </View>
                  <View style={styles.newsItem}>
                    <View style={styles.newsIndicator} />
                    <Text style={styles.newsText} numberOfLines={1}>AI in Code Education</Text>
                    <View style={styles.trendingBadge}>
                      <Text style={styles.newsBadgeText}>🔥</Text>
                    </View>
                  </View>
                  <View style={styles.newsItem}>
                    <View style={styles.newsIndicator} />
                    <Text style={styles.newsText} numberOfLines={1}>Quantum Computing Basics</Text>
                  </View>
                </View>

                <View style={styles.newsFooter}>
                  <Text style={styles.newsCount}>12 articles today</Text>
                  <View style={styles.updateArrow}>
                    <Svg width={18} height={18} viewBox="0 0 24 24">
                      <Path d="M5 12h14M12 5l7 7-7 7" stroke="rgba(255, 255, 255, 0.9)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </Svg>
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.ScrollView>

        {/* macOS-style Floating Dock */}
        <ProfessionalBottomTabs />
      </SafeAreaView>

      {/* Daily Quiz Interface Modal */}
      {showQuiz && (
        <DailyQuizInterface onClose={() => setShowQuiz(false)} />
      )}

      {/* C++ Learning Interface Modal */}
      {showCppLearning && (
        <CppLearningInterface onClose={() => setShowCppLearning(false)} />
      )}

      {/* Notes to Mindmap Interface Modal */}
      {showMindmap && (
        <NotesToMindmapInterface onClose={() => setShowMindmap(false)} />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 140, // Increased space for floating dock to prevent overlap
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
    marginBottom: 20,
  },
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profilePhotoContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 10,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  profilePhotoGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
  },
  profileInitials: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  profileDetails: {
    flex: 1,
  },
  profileUsername: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
    marginBottom: 4,
  },
  profileJoinDate: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  badgeContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    position: 'relative',
    minWidth: 80,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  badgeGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 12,
  },
  badgeIcon: {
    marginBottom: 2,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
    textAlign: 'center',
    marginBottom: 1,
  },
  badgeLevel: {
    fontSize: 8,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: 'Inter',
    textAlign: 'center',
  },
  featuresSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  sectionSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 24,
    fontFamily: 'Inter',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  featureCard: {
    width: '47%',
    aspectRatio: 1,
    borderRadius: 20,
    padding: 20,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  featureGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  featureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  featureDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
    fontFamily: 'Inter',
    flex: 1,
  },
  featureArrow: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Daily Updates Section - 1x1 Grid Format
  dailyUpdatesSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  updatesGrid: {
    gap: 20,
  },
  updateCard: {
    width: '100%',
    height: 240,
    borderRadius: 24,
    padding: 20,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
    marginBottom: 20,
  },
  updateCardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
  },
  particleContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  },
  particle1: {
    top: '20%',
    right: '15%',
    opacity: 0.7,
  },
  particle2: {
    top: '60%',
    right: '25%',
    opacity: 0.5,
  },
  particle3: {
    top: '40%',
    right: '8%',
    opacity: 0.9,
  },
  newsPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.1,
  },
  patternLine: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#ffffff',
    opacity: 0.3,
    borderRadius: 1,
  },
  line1: {
    top: '25%',
    left: '10%',
    right: '20%',
  },
  line2: {
    top: '45%',
    left: '15%',
    right: '15%',
  },
  line3: {
    top: '65%',
    left: '20%',
    right: '25%',
  },
  updateIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
    position: 'relative',
  },
  liveIndicator: {
    position: 'absolute',
    top: -8,
    right: -8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10b981',
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 2,
  },
  liveText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#10b981',
    letterSpacing: 0.5,
    fontFamily: 'Inter',
  },
  updateTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  updateDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
    marginBottom: 16,
    fontFamily: 'Inter',
    flex: 1,
  },
  quizStats: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  statBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  statText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  newsPreview: {
    gap: 8,
    marginBottom: 16,
  },
  newsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 10,
    gap: 10,
  },
  newsIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 2,
  },
  newsText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  updateArrow: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  // Enhanced News Card Styles
  newsCard: {
    width: '100%',
    height: 280,
    borderRadius: 28,
    padding: 24,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 16,
    overflow: 'hidden',
  },
  newsCardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
  },
  techPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6,
  },
  circuitPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    opacity: 0.3,
  },
  codeElements: {
    ...StyleSheet.absoluteFillObject,
  },
  codeSnippet1: {
    position: 'absolute',
    top: '15%',
    right: '20%',
    fontSize: 16,
    fontWeight: '700',
    color: 'rgba(96, 165, 250, 0.4)',
    fontFamily: 'Courier New',
  },
  codeSnippet2: {
    position: 'absolute',
    top: '35%',
    right: '10%',
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(34, 197, 94, 0.4)',
    fontFamily: 'Courier New',
  },
  codeSnippet3: {
    position: 'absolute',
    top: '55%',
    right: '25%',
    fontSize: 12,
    fontWeight: '500',
    color: 'rgba(251, 191, 36, 0.4)',
    fontFamily: 'Courier New',
  },
  codeSnippet4: {
    position: 'absolute',
    top: '75%',
    right: '15%',
    fontSize: 18,
    fontWeight: '800',
    color: 'rgba(168, 85, 247, 0.4)',
    fontFamily: 'Inter',
  },
  animatedDots: {
    ...StyleSheet.absoluteFillObject,
  },
  dot: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  dot1: {
    top: '25%',
    left: '15%',
    backgroundColor: 'rgba(96, 165, 250, 0.5)',
  },
  dot2: {
    top: '45%',
    left: '25%',
    backgroundColor: 'rgba(34, 197, 94, 0.5)',
  },
  dot3: {
    top: '65%',
    left: '10%',
    backgroundColor: 'rgba(251, 191, 36, 0.5)',
  },
  dot4: {
    top: '80%',
    left: '20%',
    backgroundColor: 'rgba(168, 85, 247, 0.5)',
  },
  newsIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  newsTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#ffffff',
    marginBottom: 10,
    fontFamily: 'Inter',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  newsDescription: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 22,
    marginBottom: 20,
    fontFamily: 'Inter',
  },
  newsBadge: {
    backgroundColor: 'rgba(34, 197, 94, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 8,
  },
  trendingBadge: {
    backgroundColor: 'rgba(251, 146, 60, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 8,
  },
  newsBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  newsCount: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Inter',
  },
});