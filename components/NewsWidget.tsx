import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';

export function NewsWidget() {
  const NewsIcon = () => (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2z" stroke="#10b981" strokeWidth="2" fill="none" />
      <Path d="M6 6h4M6 10h4M6 14h4M6 18h4M14 6h4M14 10h4M14 14h4" stroke="#10b981" strokeWidth="2" />
    </Svg>
  );

  const newsItems = [
    {
      id: 1,
      title: 'New C++ Features in 2024',
      time: '2 hours ago',
      category: 'Programming',
    },
    {
      id: 2,
      title: 'AI in Education: Latest Trends',
      time: '5 hours ago',
      category: 'Technology',
    },
    {
      id: 3,
      title: 'Study Tips for Better Learning',
      time: '1 day ago',
      category: 'Education',
    },
  ];

  return (
    <TouchableOpacity style={styles.widget} activeOpacity={0.8}>
      <LinearGradient
        colors={['rgba(16, 185, 129, 0.15)', 'rgba(16, 185, 129, 0.05)']}
        style={styles.widgetGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <NewsIcon />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>Latest News</Text>
          <Text style={styles.subtitle}>Stay updated</Text>
        </View>
      </View>
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {newsItems.map((item) => (
          <View key={item.id} style={styles.newsItem}>
            <View style={styles.newsContent}>
              <Text style={styles.newsTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.newsMeta}>
                <Text style={styles.newsCategory}>{item.category}</Text>
                <Text style={styles.newsTime}>{item.time}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.footer}>
        <Text style={styles.cta}>View All News →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    maxHeight: 280,
  },
  widgetGradient: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
    fontFamily: 'Inter',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    fontFamily: 'Inter',
  },
  content: {
    flex: 1,
    marginBottom: 16,
  },
  newsItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  newsContent: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 6,
    lineHeight: 20,
    fontFamily: 'Inter',
  },
  newsMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  newsCategory: {
    fontSize: 12,
    fontWeight: '500',
    color: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    fontFamily: 'Inter',
  },
  newsTime: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontFamily: 'Inter',
  },
  footer: {
    alignItems: 'center',
  },
  cta: {
    fontSize: 14,
    fontWeight: '500',
    color: '#10b981',
    fontFamily: 'Inter',
  },
});