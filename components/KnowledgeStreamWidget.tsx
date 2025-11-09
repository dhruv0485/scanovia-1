import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface NewsItem {
    id: number;
    headline: string;
    category: string;
    time: string;
}

interface KnowledgeStreamWidgetProps {
    scrollY: Animated.Value;
}

export function KnowledgeStreamWidget({ scrollY }: KnowledgeStreamWidgetProps) {
    const fadeAnim = useRef(new Animated.Value(1)).current;
    const translateAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    
    const [currentIndex, setCurrentIndex] = useState(0);
    const [newsItems] = useState<NewsItem[]>([
        {
            id: 1,
            headline: "New AI breakthrough in quantum computing announced",
            category: "Technology",
            time: "2h ago"
        },
        {
            id: 2,
            headline: "Scientists discover new method for carbon capture",
            category: "Science",
            time: "4h ago"
        },
        {
            id: 3,
            headline: "Revolutionary gene therapy shows promising results",
            category: "Medicine",
            time: "6h ago"
        },
        {
            id: 4,
            headline: "Mars rover finds evidence of ancient water systems",
            category: "Space",
            time: "8h ago"
        }
    ]);

    useEffect(() => {
        const cycleNews = () => {
            // Fade out current news
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }),
                Animated.timing(translateAnim, {
                    toValue: -20,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                // Change to next news item
                setCurrentIndex((prev) => (prev + 1) % newsItems.length);
                
                // Reset position and fade in
                translateAnim.setValue(20);
                Animated.parallel([
                    Animated.timing(fadeAnim, {
                        toValue: 1,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(translateAnim, {
                        toValue: 0,
                        duration: 500,
                        useNativeDriver: true,
                    }),
                ]).start();
            });
        };

        const interval = setInterval(cycleNews, 4000);
        return () => clearInterval(interval);
    }, [newsItems.length]);

    const handlePress = () => {
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 0.98,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
        ]).start();

        // Navigate to news feed
        // router.push('/news');
    };

    const parallaxOffset = scrollY.interpolate({
        inputRange: [0, 1000],
        outputRange: [0, -25],
        extrapolate: 'clamp',
    });

    const currentNews = newsItems[currentIndex];

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    transform: [
                        { scale: scaleAnim },
                        { translateY: parallaxOffset },
                    ],
                },
            ]}
        >
            <TouchableOpacity
                activeOpacity={0.9}
                onPress={handlePress}
                style={styles.touchable}
            >
                {/* Frosted Glass Background */}
                <View style={styles.glassContainer}>
                    <LinearGradient
                        colors={[
                            'rgba(255, 255, 255, 0.1)',
                            'rgba(255, 255, 255, 0.03)',
                        ]}
                        style={styles.glassBackground}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />

                    <View style={styles.content}>
                        <View style={styles.header}>
                            <Text style={styles.title}>Knowledge Stream</Text>
                            <View style={styles.liveIndicator}>
                                <View style={styles.liveDot} />
                                <Text style={styles.liveText}>LIVE</Text>
                            </View>
                        </View>

                        <Animated.View
                            style={[
                                styles.newsContent,
                                {
                                    opacity: fadeAnim,
                                    transform: [{ translateY: translateAnim }],
                                },
                            ]}
                        >
                            <View style={styles.newsHeader}>
                                <Text style={styles.category}>{currentNews.category}</Text>
                                <Text style={styles.time}>{currentNews.time}</Text>
                            </View>
                            
                            <Text style={styles.headline} numberOfLines={2}>
                                {currentNews.headline}
                            </Text>
                        </Animated.View>

                        {/* Progress indicators */}
                        <View style={styles.indicators}>
                            {newsItems.map((_, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.indicator,
                                        {
                                            backgroundColor: index === currentIndex 
                                                ? 'rgba(0, 255, 255, 0.8)' 
                                                : 'rgba(255, 255, 255, 0.3)'
                                        }
                                    ]}
                                />
                            ))}
                        </View>
                    </View>

                    {/* Glow Border */}
                    <LinearGradient
                        colors={['#00d4ff', '#5b73ff', '#00d4ff']}
                        style={styles.glowBorder}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    touchable: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    glassContainer: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.15)',
    },
    glassBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
    },
    content: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffffff',
        textShadowColor: 'rgba(0, 212, 255, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
    },
    liveIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 255, 0, 0.2)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(0, 255, 0, 0.4)',
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#00ff00',
        marginRight: 6,
    },
    liveText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#00ff00',
        letterSpacing: 0.5,
    },
    newsContent: {
        minHeight: 60,
    },
    newsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    category: {
        fontSize: 12,
        fontWeight: '500',
        color: '#00d4ff',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    time: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.6)',
        fontWeight: '400',
    },
    headline: {
        fontSize: 15,
        color: '#ffffff',
        lineHeight: 20,
        fontWeight: '400',
        textShadowColor: 'rgba(255, 255, 255, 0.1)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 3,
    },
    indicators: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 16,
        gap: 6,
    },
    indicator: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    glowBorder: {
        position: 'absolute',
        top: -1,
        left: -1,
        right: -1,
        bottom: -1,
        borderRadius: 17,
        zIndex: -1,
        opacity: 0.4,
    },
});