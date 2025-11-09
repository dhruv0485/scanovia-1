import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Text,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Svg, { Path, Circle } from 'react-native-svg';
import { useRouter, usePathname } from 'expo-router';

export function ProfessionalBottomTabs() {
  const router = useRouter();
  const pathname = usePathname();
  
  // Determine current tab based on pathname
  const currentTab = pathname.includes('/home') ? 'home' : 
                    pathname.includes('/chat') ? 'chat' : 
                    pathname.includes('/learn') ? 'learn' : 
                    pathname.includes('/profile') ? 'profile' : 'home';

  const navigateToTab = (tab: string) => {
    switch (tab) {
      case 'home':
        router.push('/(tabs)/home');
        break;
      case 'chat':
        router.push('/(tabs)/chat');
        break;
      case 'learn':
        router.push('/(tabs)/learn');
        break;
      case 'profile':
        router.push('/(tabs)/profile');
        break;
      default:
        console.log('Unknown tab:', tab);
    }
  };

  const dockItems = [
    { id: 'home', icon: 'home', onPress: () => navigateToTab('home') },
    { id: 'chat', icon: 'chat', onPress: () => navigateToTab('chat') },
    { id: 'learn', icon: 'learn', onPress: () => navigateToTab('learn') },
    { id: 'profile', icon: 'profile', onPress: () => navigateToTab('profile') },
  ];

  const renderIcon = (iconType: string, isActive: boolean) => {
    const color = isActive ? '#0ea5e9' : 'rgba(255, 255, 255, 0.6)';
    const size = 24;

    switch (iconType) {
      case 'home':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M12 3l8 7v11h-6v-6h-4v6H4V10l8-7z"
              stroke={color}
              strokeWidth="2"
              fill={isActive ? 'rgba(14, 165, 233, 0.2)' : 'none'}
            />
          </Svg>
        );
      case 'chat':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              stroke={color}
              strokeWidth="2"
              fill={isActive ? 'rgba(14, 165, 233, 0.2)' : 'none'}
            />
            <Circle cx="9" cy="10" r="1" fill={color} />
            <Circle cx="15" cy="10" r="1" fill={color} />
            <Circle cx="12" cy="10" r="1" fill={color} />
          </Svg>
        );
      case 'learn':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path
              d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z"
              stroke={color}
              strokeWidth="2"
              fill={isActive ? 'rgba(14, 165, 233, 0.2)' : 'none'}
            />
          </Svg>
        );
      case 'profile':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle
              cx="12"
              cy="8"
              r="4"
              stroke={color}
              strokeWidth="2"
              fill={isActive ? 'rgba(14, 165, 233, 0.2)' : 'none'}
            />
            <Path
              d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"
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

  const getTabLabel = (id: string) => {
    switch (id) {
      case 'home':
        return 'Home';
      case 'chat':
        return 'Chat';
      case 'learn':
        return 'Learn';
      case 'profile':
        return 'Profile';
      default:
        return id;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        {/* Background blur effect */}
        {Platform.OS === 'ios' ? (
          <BlurView intensity={80} style={styles.blurBackground} />
        ) : (
          <View style={styles.androidBackground} />
        )}
        
        {/* Gradient overlay */}
        <LinearGradient
          colors={[
            'rgba(30, 41, 59, 0.95)',
            'rgba(15, 23, 42, 0.98)',
            'rgba(2, 6, 23, 0.99)',
          ]}
          style={styles.gradientOverlay}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Top border accent */}
        <LinearGradient
          colors={['#0ea5e9', '#3b82f6', '#8b5cf6']}
          style={styles.topBorder}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        />

        {/* Tab items */}
        <View style={styles.tabsRow}>
          {dockItems.map((item) => {
            const isActive = currentTab === item.id;
            
            return (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.tabItem,
                  isActive && styles.activeTabItem,
                ]}
                onPress={() => {
                  console.log('Tab pressed:', item.id);
                  navigateToTab(item.id);
                }}
                activeOpacity={0.7}
              >
                {/* Active background glow */}
                {isActive && (
                  <LinearGradient
                    colors={[
                      'rgba(14, 165, 233, 0.15)',
                      'rgba(14, 165, 233, 0.05)',
                    ]}
                    style={styles.activeBackground}
                  />
                )}
                
                {/* Icon */}
                <View style={styles.iconContainer}>
                  {renderIcon(item.icon, isActive)}
                </View>
                
                {/* Label */}
                <Text style={[
                  styles.tabLabel,
                  isActive && styles.activeTabLabel,
                ]}>
                  {getTabLabel(item.id)}
                </Text>
                
                {/* Active indicator */}
                {isActive && (
                  <View style={styles.activeIndicator} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  tabContainer: {
    position: 'relative',
    paddingBottom: Platform.OS === 'ios' ? 34 : 20, // Account for home indicator
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 20,
  },
  blurBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  androidBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
  },
  tabsRow: {
    flexDirection: 'row',
    paddingTop: 12,
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    position: 'relative',
    borderRadius: 12,
    marginHorizontal: 4,
  },
  activeTabItem: {
    // Additional styles for active state handled by gradient background
  },
  activeBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 12,
  },
  iconContainer: {
    marginBottom: 4,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
  },
  activeTabLabel: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    top: 2,
    left: '50%',
    marginLeft: -12,
    width: 24,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#0ea5e9',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
});