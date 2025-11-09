import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Rect, Defs, RadialGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');
const SLIDE_WIDTH = width;
const SLIDE_HEIGHT = 280;

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  gradient: string[];
  backgroundPattern: string;
  accentColor: string;
  onPress: () => void;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % slides.length;
      
      scrollViewRef.current?.scrollTo({
        x: nextIndex * SLIDE_WIDTH,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(timer);
  }, [currentIndex, slides.length]);

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SLIDE_WIDTH);
    setCurrentIndex(index);
  };

  const renderIcon = (iconType: string, color: string = '#ffffff') => {
    const size = 48;

    switch (iconType) {
      case 'quiz':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Defs>
              <RadialGradient id="quizGrad" cx="50%" cy="50%" r="50%">
                <Stop offset="0%" stopColor={color} stopOpacity="1" />
                <Stop offset="100%" stopColor={color} stopOpacity="0.6" />
              </RadialGradient>
            </Defs>
            <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2.5" fill="url(#quizGrad)" fillOpacity="0.2" />
            <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke={color} strokeWidth="2.5" fill="none" />
            <Circle cx="12" cy="17" r="1.5" fill={color} />
          </Svg>
        );
      case 'compiler':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Rect x="2" y="3" width="20" height="18" rx="3" ry="3" stroke={color} strokeWidth="2.5" fill="none" />
            <Path d="M8 9l4 4-4 4M12 17h4" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          </Svg>
        );
      case 'mindmap':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="4" stroke={color} strokeWidth="2.5" fill={color} fillOpacity="0.2" />
            <Circle cx="6" cy="6" r="2.5" stroke={color} strokeWidth="2.5" fill="none" />
            <Circle cx="18" cy="6" r="2.5" stroke={color} strokeWidth="2.5" fill="none" />
            <Circle cx="6" cy="18" r="2.5" stroke={color} strokeWidth="2.5" fill="none" />
            <Circle cx="18" cy="18" r="2.5" stroke={color} strokeWidth="2.5" fill="none" />
            <Path d="M9 10L7.5 8.5 M15 10L16.5 8.5 M9 14L7.5 15.5 M15 14L16.5 15.5" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          </Svg>
        );
      case 'flowchart':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M5 3h5v5H5z M14 3h5v5h-5z M5 16h5v5H5z M14 16h5v5h-5z" stroke={color} strokeWidth="2.5" fill={color} fillOpacity="0.2" />
            <Path d="M10 5.5h4 M7.5 8v8 M16.5 8v8 M10 18.5h4" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          </Svg>
        );
      case 'learn':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M12 2L1 8l4 2.18v6L12 22l7-3.82v-6l2-1.09V18h2V8L12 2z"
              stroke={color}
              strokeWidth="2.5"
              fill={color}
              fillOpacity="0.2"
            />
          </Svg>
        );
      default:
        return (
          <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2.5" fill="none" />
        );
    }
  };

  const renderBackgroundPattern = (patternType: string, accentColor: string) => {
    switch (patternType) {
      case 'quiz':
        return (
          <View style={styles.patternContainer}>
            {[...Array(12)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.floatingElement,
                  {
                    backgroundColor: accentColor,
                    opacity: 0.1,
                    width: 20 + (i % 3) * 10,
                    height: 20 + (i % 3) * 10,
                    borderRadius: 10 + (i % 3) * 5,
                    top: `${10 + (i % 4) * 20}%`,
                    left: `${5 + (i % 5) * 18}%`,
                  },
                ]}
              />
            ))}
          </View>
        );
      case 'compiler':
        return (
          <View style={styles.patternContainer}>
            {[...Array(8)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.floatingElement,
                  {
                    backgroundColor: accentColor,
                    opacity: 0.08,
                    width: 30,
                    height: 4,
                    borderRadius: 2,
                    top: `${15 + i * 12}%`,
                    left: `${10 + (i % 2) * 60}%`,
                  },
                ]}
              />
            ))}
          </View>
        );
      case 'mindmap':
        return (
          <View style={styles.patternContainer}>
            {[...Array(6)].map((_, i) => (
              <View key={i}>
                <View
                  style={[
                    styles.floatingElement,
                    {
                      backgroundColor: accentColor,
                      opacity: 0.12,
                      width: 15,
                      height: 15,
                      borderRadius: 7.5,
                      top: `${20 + (i % 3) * 25}%`,
                      left: `${15 + (i % 2) * 50}%`,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.floatingElement,
                    {
                      backgroundColor: accentColor,
                      opacity: 0.06,
                      width: 2,
                      height: 40,
                      top: `${25 + (i % 3) * 25}%`,
                      left: `${22 + (i % 2) * 50}%`,
                      transform: [{ rotate: `${i * 30}deg` }],
                    },
                  ]}
                />
              </View>
            ))}
          </View>
        );
      case 'flowchart':
        return (
          <View style={styles.patternContainer}>
            {[...Array(10)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.floatingElement,
                  {
                    backgroundColor: accentColor,
                    opacity: 0.1,
                    width: 25,
                    height: 25,
                    borderRadius: 4,
                    top: `${10 + (i % 4) * 22}%`,
                    left: `${8 + (i % 3) * 30}%`,
                  },
                ]}
              />
            ))}
          </View>
        );
      case 'learn':
        return (
          <View style={styles.patternContainer}>
            {[...Array(15)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.floatingElement,
                  {
                    backgroundColor: accentColor,
                    opacity: 0.08,
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    top: `${5 + (i % 5) * 18}%`,
                    left: `${3 + (i % 6) * 15}%`,
                  },
                ]}
              />
            ))}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        decelerationRate="fast"
        snapToInterval={SLIDE_WIDTH}
        snapToAlignment="start"
      >
        {slides.map((slide, index) => (
          <View key={slide.id} style={styles.slide}>
            <TouchableOpacity
              style={styles.slideContent}
              onPress={slide.onPress}
              activeOpacity={0.95}
            >
              {/* Background Pattern */}
              {renderBackgroundPattern(slide.backgroundPattern, slide.accentColor)}
              
              {/* Main Gradient Background */}
              <LinearGradient
                colors={slide.gradient}
                style={styles.slideGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              
              {/* Animated Overlay */}
              <Animated.View style={[styles.animatedOverlay, { opacity: fadeAnim }]}>
                <LinearGradient
                  colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.1)']}
                  style={styles.overlayGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />
              </Animated.View>
              
              {/* Content Container */}
              <View style={styles.slideInner}>
                {/* Left Side - Icon and Badge */}
                <View style={styles.leftContent}>
                  <View style={[styles.iconContainer, { borderColor: slide.accentColor }]}>
                    {renderIcon(slide.icon, slide.accentColor)}
                  </View>
                  <View style={[styles.badge, { backgroundColor: slide.accentColor }]}>
                    <Text style={styles.badgeText}>NEW</Text>
                  </View>
                </View>
                
                {/* Right Side - Text Content */}
                <View style={styles.rightContent}>
                  <Text style={styles.slideSubtitle}>{slide.subtitle}</Text>
                  <Text style={styles.slideTitle}>{slide.title}</Text>
                  <Text style={styles.slideDescription}>{slide.description}</Text>
                  
                  {/* CTA Button */}
                  <View style={[styles.ctaButton, { backgroundColor: slide.accentColor }]}>
                    <Text style={styles.ctaButtonText}>Explore Now</Text>
                    <Svg width={18} height={18} viewBox="0 0 24 24">
                      <Path d="M5 12h14M12 5l7 7-7 7" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </Svg>
                  </View>
                </View>
              </View>

              {/* Floating Elements */}
              <View style={styles.floatingElements}>
                <Animated.View style={[styles.floatingCircle, { opacity: fadeAnim }]} />
                <Animated.View style={[styles.floatingSquare, { opacity: fadeAnim }]} />
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* Enhanced Pagination */}
      <View style={styles.pagination}>
        <View style={styles.paginationContainer}>
          {slides.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                index === currentIndex && [styles.paginationDotActive, { backgroundColor: slides[currentIndex]?.accentColor || '#0ea5e9' }],
              ]}
              onPress={() => {
                scrollViewRef.current?.scrollTo({
                  x: index * SLIDE_WIDTH,
                  animated: true,
                });
                setCurrentIndex(index);
              }}
            />
          ))}
        </View>
        <Text style={styles.paginationText}>
          {currentIndex + 1} of {slides.length}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  slide: {
    width: SLIDE_WIDTH,
  },
  slideContent: {
    height: SLIDE_HEIGHT,
    position: 'relative',
    overflow: 'hidden',
  },
  slideGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  patternContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  floatingElement: {
    position: 'absolute',
  },
  animatedOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  overlayGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  slideInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 40,
    zIndex: 10,
  },
  leftContent: {
    alignItems: 'center',
    marginRight: 32,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  badge: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: 1,
    fontFamily: 'Inter',
  },
  rightContent: {
    flex: 1,
  },
  slideSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    fontFamily: 'Inter',
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    lineHeight: 34,
    fontFamily: 'Inter',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  slideDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 22,
    marginBottom: 20,
    fontFamily: 'Inter',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  ctaButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
    marginRight: 8,
    fontFamily: 'Inter',
  },
  floatingElements: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  floatingCircle: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    top: -20,
    right: -30,
  },
  floatingSquare: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    bottom: -20,
    left: -20,
    transform: [{ rotate: '15deg' }],
  },
  pagination: {
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 24,
  },
  paginationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  paginationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  paginationDotActive: {
    width: 32,
    borderRadius: 5,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 4,
  },
  paginationText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
    fontFamily: 'Inter',
  },
});