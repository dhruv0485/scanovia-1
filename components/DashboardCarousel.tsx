import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle, Line, Polyline, Rect, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = screenWidth; // Full screen width with no padding

interface DashboardData {
  dailyQuizStreak: number[];
  cppProgress: { errors: number; solutions: number; improvement: number }[];
  appUsage: { day: string; minutes: number }[];
}

const mockData: DashboardData = {
  dailyQuizStreak: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27],
  cppProgress: [
    { errors: 15, solutions: 5, improvement: 25 },
    { errors: 12, solutions: 8, improvement: 40 },
    { errors: 10, solutions: 12, improvement: 55 },
    { errors: 8, solutions: 15, improvement: 70 },
    { errors: 6, solutions: 18, improvement: 80 },
    { errors: 4, solutions: 22, improvement: 90 },
    { errors: 3, solutions: 25, improvement: 95 },
  ],
  appUsage: [
    { day: 'Mon', minutes: 45 },
    { day: 'Tue', minutes: 62 },
    { day: 'Wed', minutes: 38 },
    { day: 'Thu', minutes: 75 },
    { day: 'Fri', minutes: 55 },
    { day: 'Sat', minutes: 90 },
    { day: 'Sun', minutes: 68 },
  ],
};

export const DashboardCarousel: React.FC = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const autoSlideInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Start auto-sliding
    startAutoSlide();

    return () => {
      if (autoSlideInterval.current) {
        clearInterval(autoSlideInterval.current);
      }
    };
  }, []);

  const startAutoSlide = () => {
    autoSlideInterval.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % dashboards.length;
        scrollViewRef.current?.scrollTo({
          x: nextIndex * cardWidth,
          animated: true,
        });
        return nextIndex;
      });
    }, 4000); // Auto-slide every 4 seconds
  };

  const stopAutoSlide = () => {
    if (autoSlideInterval.current) {
      clearInterval(autoSlideInterval.current);
      autoSlideInterval.current = null;
    }
  };

  const resumeAutoSlide = () => {
    if (!autoSlideInterval.current) {
      startAutoSlide();
    }
  };

  const handleScroll = (event: any) => {
    const contentOffset = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffset / cardWidth);
    setCurrentIndex(index);
  };

  const scrollToIndex = (index: number) => {
    stopAutoSlide();
    scrollViewRef.current?.scrollTo({
      x: index * cardWidth,
      animated: true,
    });
    setCurrentIndex(index);
    // Resume auto-slide after user interaction
    setTimeout(() => {
      resumeAutoSlide();
    }, 3000);
  };

  const renderQuizStreakGraph = () => {
    const data = mockData.dailyQuizStreak;
    const maxValue = Math.max(...data);
    const graphWidth = cardWidth - 48; // Full width minus padding
    const graphHeight = 140; // Increased graph height

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * graphWidth;
      const y = graphHeight - (value / maxValue) * graphHeight;
      return `${x},${y}`;
    }).join(' ');

    return (
      <View style={styles.graphCard}>
        <LinearGradient
          colors={['#1e293b', '#334155', '#475569']}
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Svg width={24} height={24} viewBox="0 0 24 24">
              <Circle cx="12" cy="12" r="10" stroke="#ffffff" strokeWidth="2" fill="none" />
              <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#ffffff" strokeWidth="2" fill="none" />
              <Circle cx="12" cy="17" r="1" fill="#ffffff" />
            </Svg>
          </View>
          <View>
            <Text style={styles.cardTitle}>Daily Quiz Streak</Text>
            <Text style={styles.cardSubtitle}>Current: {data[data.length - 1]} days</Text>
          </View>
        </View>

        <View style={styles.graphContainer}>
          <Svg width={graphWidth} height={graphHeight} style={styles.graph}>
            <Defs>
              <SvgLinearGradient id="streakGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <Stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.1" />
              </SvgLinearGradient>
            </Defs>

            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
              <Line
                key={index}
                x1="0"
                y1={graphHeight * ratio}
                x2={graphWidth}
                y2={graphHeight * ratio}
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            ))}

            {/* Area under curve */}
            <Path
              d={`M0,${graphHeight} L${points} L${graphWidth},${graphHeight} Z`}
              fill="url(#streakGradient)"
            />

            {/* Main line */}
            <Polyline
              points={points}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {data.map((value, index) => {
              const x = (index / (data.length - 1)) * graphWidth;
              const y = graphHeight - (value / maxValue) * graphHeight;
              return (
                <Circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="4"
                  fill="#60a5fa"
                  stroke="#1d4ed8"
                  strokeWidth="2"
                />
              );
            })}
          </Svg>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>27</Text>
            <Text style={styles.statLabel}>Best Streak</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>85%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>1,250</Text>
            <Text style={styles.statLabel}>Total XP</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderCppProgressGraph = () => {
    const data = mockData.cppProgress;
    const graphWidth = cardWidth - 48; // Full width minus padding
    const graphHeight = 140; // Increased graph height

    return (
      <View style={styles.graphCard}>
        <LinearGradient
          colors={['#0f172a', '#1e293b', '#334155']}
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Svg width={24} height={24} viewBox="0 0 24 24">
              <Path d="M16 18l6-6-6-6M8 6l-6 6 6 6" stroke="#ffffff" strokeWidth="2" fill="none" />
            </Svg>
          </View>
          <View>
            <Text style={styles.cardTitle}>C++ Learning Progress</Text>
            <Text style={styles.cardSubtitle}>Improvement: {data[data.length - 1].improvement}%</Text>
          </View>
        </View>

        <View style={styles.graphContainer}>
          <Svg width={graphWidth} height={graphHeight} style={styles.graph}>
            <Defs>
              <SvgLinearGradient id="errorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor="#f97316" stopOpacity="0.4" />
                <Stop offset="100%" stopColor="#ea580c" stopOpacity="0.1" />
              </SvgLinearGradient>
              <SvgLinearGradient id="solutionGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                <Stop offset="100%" stopColor="#059669" stopOpacity="0.1" />
              </SvgLinearGradient>
            </Defs>

            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
              <Line
                key={index}
                x1="0"
                y1={graphHeight * ratio}
                x2={graphWidth}
                y2={graphHeight * ratio}
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            ))}

            {/* Error bars */}
            {data.map((item, index) => {
              const x = (index / (data.length - 1)) * graphWidth;
              const errorHeight = (item.errors / 20) * graphHeight;
              const solutionHeight = (item.solutions / 25) * graphHeight;

              return (
                <React.Fragment key={index}>
                  <Rect
                    x={x - 8}
                    y={graphHeight - errorHeight}
                    width="6"
                    height={errorHeight}
                    fill="#f97316"
                    rx="3"
                  />
                  <Rect
                    x={x + 2}
                    y={graphHeight - solutionHeight}
                    width="6"
                    height={solutionHeight}
                    fill="#10b981"
                    rx="3"
                  />
                </React.Fragment>
              );
            })}
          </Svg>
        </View>

        <View style={styles.progressLegend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#f97316' }]} />
            <Text style={styles.legendText}>Errors</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#10b981' }]} />
            <Text style={styles.legendText}>Solutions</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{data[data.length - 1].errors}</Text>
            <Text style={styles.statLabel}>Errors</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{data[data.length - 1].solutions}</Text>
            <Text style={styles.statLabel}>Solutions</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>95%</Text>
            <Text style={styles.statLabel}>Improvement</Text>
          </View>
        </View>
      </View>
    );
  };

  const renderAppUsageGraph = () => {
    const data = mockData.appUsage;
    const maxValue = Math.max(...data.map(d => d.minutes));
    const graphWidth = cardWidth - 48; // Full width minus padding
    const graphHeight = 140; // Increased graph height

    return (
      <View style={styles.graphCard}>
        <LinearGradient
          colors={['#1e293b', '#374151', '#4b5563']}
          style={styles.cardGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Svg width={24} height={24} viewBox="0 0 24 24">
              <Circle cx="12" cy="12" r="3" stroke="#ffffff" strokeWidth="2" fill="none" />
              <Path d="M12 1v6m0 6v6m11-7h-6m-6 0H1" stroke="#ffffff" strokeWidth="2" />
            </Svg>
          </View>
          <View>
            <Text style={styles.cardTitle}>Weekly App Usage</Text>
            <Text style={styles.cardSubtitle}>Avg: {Math.round(data.reduce((sum, d) => sum + d.minutes, 0) / data.length)} min/day</Text>
          </View>
        </View>

        <View style={styles.graphContainer}>
          <Svg width={graphWidth} height={graphHeight} style={styles.graph}>
            <Defs>
              <SvgLinearGradient id="usageGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                <Stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
              </SvgLinearGradient>
            </Defs>

            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => (
              <Line
                key={index}
                x1="0"
                y1={graphHeight * ratio}
                x2={graphWidth}
                y2={graphHeight * ratio}
                stroke="rgba(255, 255, 255, 0.06)"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            ))}

            {/* Usage bars */}
            {data.map((item, index) => {
              const barWidth = graphWidth / data.length - 10;
              const x = (index * graphWidth) / data.length + 5;
              const barHeight = (item.minutes / maxValue) * graphHeight;

              return (
                <Rect
                  key={index}
                  x={x}
                  y={graphHeight - barHeight}
                  width={barWidth}
                  height={barHeight}
                  fill="url(#usageGradient)"
                  rx="4"
                />
              );
            })}
            
            {/* X-axis line */}
            <Line
              x1="0"
              y1={graphHeight}
              x2={graphWidth}
              y2={graphHeight}
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="1"
            />
          </Svg>
          
          {/* X-axis labels container - positioned horizontally */}
          <View style={styles.xAxisLabels}>
            {data.map((item, index) => {
              const barWidth = graphWidth / data.length - 10;
              const x = (index * graphWidth) / data.length + 5;
              
              return (
                <View 
                  key={index}
                  style={[
                    styles.xAxisLabel,
                    {
                      position: 'absolute',
                      left: x + barWidth / 2 - 15, // Center the label under the bar
                      width: 30,
                    }
                  ]}
                >
                  <Text style={styles.xAxisLabelText}>
                    {item.day}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{Math.max(...data.map(d => d.minutes))}</Text>
            <Text style={styles.statLabel}>Peak (min)</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{data.reduce((sum, d) => sum + d.minutes, 0)}</Text>
            <Text style={styles.statLabel}>Total (min)</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>Active Days</Text>
          </View>
        </View>
      </View>
    );
  };

  const dashboards = [
    { id: 'quiz', title: 'Quiz Streak', render: renderQuizStreakGraph },
    { id: 'cpp', title: 'C++ Progress', render: renderCppProgressGraph },
    { id: 'usage', title: 'App Usage', render: renderAppUsageGraph },
  ];

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Dashboard</Text>
        <Text style={styles.sectionSubtitle}>Track your learning progress and achievements</Text>
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContainer}
        style={styles.scrollView}
        onScrollBeginDrag={stopAutoSlide}
        onScrollEndDrag={() => {
          setTimeout(() => {
            resumeAutoSlide();
          }, 3000);
        }}
      >
        {dashboards.map((dashboard) => (
          <View key={dashboard.id} style={styles.cardContainer}>
            {dashboard.render()}
          </View>
        ))}
      </ScrollView>

      <View style={styles.pagination}>
        <View style={styles.paginationContainer}>
          {dashboards.map((dashboard, index) => (
            <TouchableOpacity
              key={index}
              style={styles.paginationItem}
              onPress={() => scrollToIndex(index)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.paginationDot,
                currentIndex === index && styles.paginationDotActive,
              ]}>
                {currentIndex === index && (
                  <Animated.View style={styles.paginationProgress} />
                )}
              </View>
              <Text style={[
                styles.paginationLabel,
                currentIndex === index && styles.paginationLabelActive,
              ]}>
                {dashboard.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 20,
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
    fontFamily: 'Inter',
  },
  scrollView: {
    marginBottom: 20,
  },
  scrollContainer: {
    paddingHorizontal: 0, // No padding for full screen width
  },
  cardContainer: {
    width: cardWidth,
    marginRight: 0,
  },
  graphCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 0, // No border radius for full width
    padding: 24,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    minHeight: 320, // Ensure consistent card height
    width: screenWidth, // Explicit full width
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 0, // No border radius for full width
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Inter',
  },
  graphContainer: {
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  graph: {
    backgroundColor: 'transparent',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
    marginTop: 2,
  },
  progressLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Inter',
  },
  pagination: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  paginationItem: {
    alignItems: 'center',
    gap: 6,
  },
  paginationDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    position: 'relative',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paginationDotActive: {
    backgroundColor: '#3b82f6',
    borderColor: 'rgba(59, 130, 246, 0.3)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 4,
  },
  paginationProgress: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 6,
    backgroundColor: '#3b82f6',
  },
  paginationLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: 'Inter',
    textAlign: 'center',
  },
  paginationLabelActive: {
    color: '#ffffff',
    fontWeight: '700',
  },
  xAxisLabels: {
    position: 'relative',
    height: 25,
    marginTop: 8,
    width: '100%',
  },
  xAxisLabel: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  xAxisLabelText: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Inter',
    textAlign: 'center',
  },
});