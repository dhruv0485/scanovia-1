import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Rect, Line, Polygon } from 'react-native-svg';

const { width } = Dimensions.get('window');

interface CppFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string[];
  stats: {
    label: string;
    value: string;
  }[];
  isComingSoon?: boolean;
}

interface CppLearningInterfaceProps {
  onClose: () => void;
}

const cppFeatures: CppFeature[] = [
  {
    id: 'memory-games',
    title: 'C++ Memory Games',
    description: 'Interactive games to master memory management, pointers, and data structures',
    icon: 'memory',
    gradient: ['#8b5cf6', '#7c3aed', '#6d28d9'],
    stats: [
      { label: 'Games', value: '12+' },
      { label: 'Levels', value: '50+' },
      { label: 'XP Rewards', value: '2000+' }
    ]
  },
  {
    id: 'code-lab',
    title: 'C++ Code Lab',
    description: 'Full-featured C++ compiler and IDE for writing, testing, and debugging code',
    icon: 'compiler',
    gradient: ['#10b981', '#059669', '#047857'],
    stats: [
      { label: 'Templates', value: '25+' },
      { label: 'Libraries', value: 'STL' },
      { label: 'Debugging', value: 'Full' }
    ]
  },
  {
    id: 'challenges',
    title: 'Coding Challenges',
    description: 'Solve algorithmic problems and compete with other learners',
    icon: 'challenge',
    gradient: ['#f59e0b', '#f97316', '#ef4444'],
    stats: [
      { label: 'Problems', value: '100+' },
      { label: 'Difficulty', value: 'All' },
      { label: 'Leaderboard', value: 'Global' }
    ],
    isComingSoon: true
  },
  {
    id: 'tutorials',
    title: 'Interactive Tutorials',
    description: 'Step-by-step guided lessons with hands-on coding exercises',
    icon: 'tutorial',
    gradient: ['#0ea5e9', '#06b6d4', '#14b8a6'],
    stats: [
      { label: 'Lessons', value: '30+' },
      { label: 'Projects', value: '15+' },
      { label: 'Certificates', value: '5' }
    ],
    isComingSoon: true
  }
];

export function CppLearningInterface({ onClose }: CppLearningInterfaceProps) {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 100,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  };

  const handleFeaturePress = (featureId: string) => {
    const feature = cppFeatures.find(f => f.id === featureId);
    if (feature && !feature.isComingSoon) {
      setSelectedFeature(featureId);
    }
  };

  const renderFeatureIcon = (iconType: string, color: string = '#ffffff') => {
    const size = 32;

    switch (iconType) {
      case 'memory':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke={color} strokeWidth="2" fill="none" />
            <Line x1="8" y1="21" x2="16" y2="21" stroke={color} strokeWidth="2" />
            <Line x1="12" y1="17" x2="12" y2="21" stroke={color} strokeWidth="2" />
            <Rect x="6" y="7" width="3" height="2" fill={color} />
            <Rect x="10" y="7" width="3" height="2" fill={color} />
            <Rect x="15" y="7" width="3" height="2" fill={color} />
            <Rect x="6" y="11" width="3" height="2" fill={color} />
            <Rect x="10" y="11" width="3" height="2" fill={color} />
            <Rect x="15" y="11" width="3" height="2" fill={color} />
          </Svg>
        );
      case 'compiler':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="2" y="3" width="20" height="18" rx="3" ry="3" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M8 9l4 4-4 4M12 17h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
            <Circle cx="6" cy="6" r="1" fill={color} />
            <Circle cx="9" cy="6" r="1" fill={color} />
            <Circle cx="12" cy="6" r="1" fill={color} />
          </Svg>
        );
      case 'challenge':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M4 22h16l-1-7H5l-1 7z" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M8 15h8" stroke={color} strokeWidth="2" />
            <Path d="M12 9v6" stroke={color} strokeWidth="2" />
          </Svg>
        );
      case 'tutorial':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="8" cy="8" r="2" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M6 12h4M6 14h2" stroke={color} strokeWidth="2" />
          </Svg>
        );
      default:
        return (
          <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" fill="none" />
        );
    }
  };

  const renderFeatureCard = (feature: CppFeature) => (
    <TouchableOpacity
      key={feature.id}
      style={[styles.featureCard, feature.isComingSoon && styles.comingSoonCard]}
      onPress={() => handleFeaturePress(feature.id)}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={feature.isComingSoon 
          ? ['rgba(107, 114, 128, 0.1)', 'rgba(75, 85, 99, 0.05)']
          : [...feature.gradient.map(color => color + '20'), ...feature.gradient.map(color => color + '10')]
        }
        style={styles.featureCardGradient}
      />
      
      {feature.isComingSoon && (
        <View style={styles.comingSoonBadge}>
          <Text style={styles.comingSoonText}>Coming Soon</Text>
        </View>
      )}
      
      <View style={styles.featureHeader}>
        <View style={[styles.featureIconContainer, { backgroundColor: feature.gradient[0] + '30' }]}>
          {renderFeatureIcon(feature.icon, feature.gradient[0])}
        </View>
        
        <View style={styles.featureArrow}>
          <Svg width={20} height={20} viewBox="0 0 24 24">
            <Path d="M5 12h14M12 5l7 7-7 7" stroke="rgba(255, 255, 255, 0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </View>
      </View>
      
      <View style={styles.featureContent}>
        <Text style={[styles.featureTitle, feature.isComingSoon && styles.comingSoonText]}>
          {feature.title}
        </Text>
        <Text style={[styles.featureDescription, feature.isComingSoon && styles.comingSoonText]}>
          {feature.description}
        </Text>
        
        <View style={styles.featureStats}>
          {feature.stats.map((stat, index) => (
            <View key={index} style={[styles.statItem, feature.isComingSoon && styles.comingSoonStat]}>
              <Text style={[styles.statValue, feature.isComingSoon && styles.comingSoonText]}>
                {stat.value}
              </Text>
              <Text style={[styles.statLabel, feature.isComingSoon && styles.comingSoonText]}>
                {stat.label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderMemoryGames = () => (
    <View style={styles.featureInterface}>
      <View style={styles.interfaceHeader}>
        <TouchableOpacity onPress={() => setSelectedFeature(null)} style={styles.backButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24">
            <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.interfaceTitle}>C++ Memory Games</Text>
      </View>
      
      <ScrollView style={styles.interfaceContent} showsVerticalScrollIndicator={false}>
        <View style={styles.gameGrid}>
          {[
            { name: 'Pointer Puzzle', difficulty: 'Easy', xp: 100 },
            { name: 'Memory Leak Hunt', difficulty: 'Medium', xp: 200 },
            { name: 'Stack vs Heap', difficulty: 'Hard', xp: 300 },
            { name: 'Reference Race', difficulty: 'Easy', xp: 150 },
            { name: 'Array Adventure', difficulty: 'Medium', xp: 250 },
            { name: 'Smart Pointer Quest', difficulty: 'Hard', xp: 400 }
          ].map((game, index) => (
            <TouchableOpacity key={index} style={styles.gameCard}>
              <LinearGradient
                colors={['#8b5cf6', '#7c3aed']}
                style={styles.gameCardGradient}
              />
              <Text style={styles.gameTitle}>{game.name}</Text>
              <Text style={styles.gameDifficulty}>{game.difficulty}</Text>
              <Text style={styles.gameXP}>+{game.xp} XP</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );

  const renderCodeLab = () => (
    <View style={styles.featureInterface}>
      <View style={styles.interfaceHeader}>
        <TouchableOpacity onPress={() => setSelectedFeature(null)} style={styles.backButton}>
          <Svg width={24} height={24} viewBox="0 0 24 24">
            <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.interfaceTitle}>C++ Code Lab</Text>
      </View>
      
      <ScrollView style={styles.interfaceContent} showsVerticalScrollIndicator={false}>
        <View style={styles.codeLabContainer}>
          {/* Code Editor Section */}
          <View style={styles.editorSection}>
            <View style={styles.editorHeader}>
              <Text style={styles.editorTitle}>Code Editor</Text>
              <View style={styles.editorControls}>
                <TouchableOpacity style={styles.controlButton}>
                  <Text style={styles.controlButtonText}>Run</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.controlButton}>
                  <Text style={styles.controlButtonText}>Debug</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.codeEditor}>
              <LinearGradient
                colors={['#1f2937', '#111827']}
                style={styles.editorBackground}
              />
              <Text style={styles.codeText}>{`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++ World!" << endl;
    return 0;
}`}</Text>
            </View>
          </View>
          
          {/* Output Section */}
          <View style={styles.outputSection}>
            <Text style={styles.outputTitle}>Output</Text>
            <View style={styles.outputConsole}>
              <Text style={styles.outputText}>Hello, C++ World!</Text>
            </View>
          </View>
          
          {/* Templates Section */}
          <View style={styles.templatesSection}>
            <Text style={styles.templatesTitle}>Code Templates</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.templatesRow}>
                {[
                  'Hello World',
                  'Variables & Types',
                  'Functions',
                  'Classes',
                  'STL Containers',
                  'File I/O'
                ].map((template, index) => (
                  <TouchableOpacity key={index} style={styles.templateCard}>
                    <Text style={styles.templateText}>{template}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </View>
  );

  const renderSelectedFeature = () => {
    switch (selectedFeature) {
      case 'memory-games':
        return renderMemoryGames();
      case 'code-lab':
        return renderCodeLab();
      default:
        return null;
    }
  };

  return (
    <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.9)']}
        style={styles.overlayGradient}
      />
      
      <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
        <LinearGradient
          colors={['#1e293b', '#0f172a']}
          style={styles.containerGradient}
        />
        
        {selectedFeature ? renderSelectedFeature() : (
          <>
            <View style={styles.header}>
              <View style={styles.headerContent}>
                <View style={styles.headerIcon}>
                  <Svg width={32} height={32} viewBox="0 0 24 24">
                    <Path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke="#3b82f6" strokeWidth="2.5" fill="none" />
                  </Svg>
                </View>
                <View>
                  <Text style={styles.headerTitle}>Learn C++</Text>
                  <Text style={styles.headerSubtitle}>Interactive Learning Platform</Text>
                </View>
              </View>
              
              <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                <Svg width={24} height={24} viewBox="0 0 24 24">
                  <Line x1="18" y1="6" x2="6" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                  <Line x1="6" y1="6" x2="18" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                </Svg>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>Choose Your Learning Style</Text>
                <Text style={styles.welcomeDescription}>
                  Master C++ through interactive games, hands-on coding, and structured challenges
                </Text>
              </View>
              
              <View style={styles.featuresGrid}>
                {cppFeatures.map(renderFeatureCard)}
              </View>
            </ScrollView>
          </>
        )}
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  overlayGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  container: {
    flex: 1,
    marginTop: 60,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  containerGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  welcomeSection: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
    textAlign: 'center',
  },
  welcomeDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: 'Inter',
  },
  featuresGrid: {
    gap: 20,
    paddingBottom: 40,
  },
  featureCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  comingSoonCard: {
    opacity: 0.6,
  },
  featureCardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 20,
  },
  comingSoonBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(156, 163, 175, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 10,
  },
  comingSoonText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(156, 163, 175, 0.9)',
    fontFamily: 'Inter',
  },
  featureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  featureArrow: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureContent: {
    gap: 12,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  featureDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    fontFamily: 'Inter',
  },
  featureStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
  },
  comingSoonStat: {
    opacity: 0.6,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
    marginTop: 2,
  },
  // Feature Interface Styles
  featureInterface: {
    flex: 1,
  },
  interfaceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  interfaceTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  interfaceContent: {
    flex: 1,
    paddingHorizontal: 24,
  },
  // Memory Games Styles
  gameGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    paddingVertical: 20,
  },
  gameCard: {
    width: (width - 72) / 2,
    height: 120,
    borderRadius: 16,
    padding: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  gameCardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  gameTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Inter',
  },
  gameDifficulty: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
    fontFamily: 'Inter',
  },
  gameXP: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  // Code Lab Styles
  codeLabContainer: {
    paddingVertical: 20,
    gap: 20,
  },
  editorSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  editorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  editorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  editorControls: {
    flexDirection: 'row',
    gap: 8,
  },
  controlButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  controlButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  codeEditor: {
    height: 200,
    position: 'relative',
  },
  editorBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  codeText: {
    fontSize: 12,
    color: '#e5e7eb',
    fontFamily: 'Courier New',
    padding: 16,
    lineHeight: 18,
  },
  outputSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  outputTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
    fontFamily: 'Inter',
  },
  outputConsole: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
    padding: 12,
    minHeight: 60,
  },
  outputText: {
    fontSize: 12,
    color: '#10b981',
    fontFamily: 'Courier New',
  },
  templatesSection: {
    gap: 12,
  },
  templatesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  templatesRow: {
    flexDirection: 'row',
    gap: 12,
    paddingRight: 24,
  },
  templateCard: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  templateText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#3b82f6',
    fontFamily: 'Inter',
  },
});