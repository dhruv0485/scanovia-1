import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import { ProfessionalBottomTabs } from '@/components/ProfessionalBottomTabs';

export default function ProfileScreen() {

  const menuItems = [
    { 
      icon: 'settings', 
      label: 'Settings', 
      color: '#0ea5e9' 
    },
    { 
      icon: 'courses', 
      label: 'My Courses', 
      color: '#0ea5e9' 
    },
    { 
      icon: 'achievements', 
      label: 'Achievements', 
      color: '#0ea5e9' 
    },
    { 
      icon: 'notifications', 
      label: 'Notifications', 
      color: '#0ea5e9' 
    },
    { 
      icon: 'help', 
      label: 'Help & Support', 
      color: '#0ea5e9' 
    },
    { 
      icon: 'logout', 
      label: 'Sign Out', 
      color: '#ef4444' 
    },
  ];

  const renderIcon = (iconType: string, color: string) => {
    const size = 20;
    
    switch (iconType) {
      case 'settings':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M12 1v6m0 6v6m11-7h-6m-6 0H1m15.5-3.5L19 4.5m-14 14L7.5 16M4.5 4.5L7 7m10 10l2.5 2.5" stroke={color} strokeWidth="2" />
          </Svg>
        );
      case 'courses':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3z" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      case 'achievements':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="8" r="7" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      case 'notifications':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M13.73 21a2 2 0 0 1-3.46 0" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      case 'help':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Circle cx="12" cy="12" r="10" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke={color} strokeWidth="2" fill="none" />
            <Circle cx="12" cy="17" r="1" fill={color} />
          </Svg>
        );
      case 'logout':
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24">
            <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke={color} strokeWidth="2" fill="none" />
            <Path d="M16 17l5-5-5-5M21 12H9" stroke={color} strokeWidth="2" fill="none" />
          </Svg>
        );
      default:
        return (
          <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth="2" fill="none" />
        );
    }
  };

  const UserIcon = () => (
    <Svg width={48} height={48} viewBox="0 0 24 24">
      <Circle cx="12" cy="8" r="4" stroke="#ffffff" strokeWidth="2" fill="none" />
      <Path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="#ffffff" strokeWidth="2" fill="none" />
    </Svg>
  );

  const ChevronRight = () => (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M9 18l6-6-6-6" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" fill="none" />
    </Svg>
  );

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
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View style={styles.avatarContainer}>
              <UserIcon />
            </View>
            <Text style={styles.name}>Alex Johnson</Text>
            <Text style={styles.email}>alex.johnson@school.edu</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Courses</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>47</Text>
              <Text style={styles.statLabel}>Hours</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Certificates</Text>
            </View>
          </View>

          <View style={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <TouchableOpacity key={index} style={styles.menuItem}>
                <View style={styles.menuItemLeft}>
                  <View style={styles.iconContainer}>
                    {renderIcon(item.icon, item.color)}
                  </View>
                  <Text style={styles.menuItemText}>{item.label}</Text>
                </View>
                <ChevronRight />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* macOS-style Floating Dock */}
        <ProfessionalBottomTabs />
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
  scrollContent: {
    paddingBottom: 160, // Increased space for floating dock to prevent overlap
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(14, 165, 233, 0.2)',
    borderWidth: 2,
    borderColor: '#0ea5e9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
    fontFamily: 'Inter',
  },
  email: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 24,
    borderRadius: 16,
    paddingVertical: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
    fontFamily: 'Inter',
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginVertical: 8,
  },
  menuContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 24,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    fontFamily: 'Inter',
  },
});