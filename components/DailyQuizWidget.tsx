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

interface DailyQuizWidgetProps {
    scrollY: Animated.Value;
}

export function DailyQuizWidget({ scrollY }: DailyQuizWidgetProps) {
    const shimmerAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    
    const [currentQuiz] = useState({
        question: "What is the powerhouse of the cell?",
        category: "Biology",
        difficulty: "Easy"
    });

    useEffect(() => {
        // Shimmering gradient animation for the button
        const shimmerLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.timing(shimmerAnim, {
                    toValue: 0,
                    duration: 2000,
                    useNativeDriver: true,
                }),
            ])
        );
        shimmerLoop.start();

        return () => shimmerLoop.stop();
    }, []);

    const handleQuizPress = () => {
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }

        Animated.sequence([
            Animated.spring(scaleAnim, {
                toValue: 0.95,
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

        // Navigate to quiz screen
        // router.push('/quiz');
    };

    const parallaxOffset = scrollY.interpolate({
        inputRange: [0, 1000],
        outputRange: [0, -30],
        extrapolate: 'clamp',
    });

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
            {/* Frosted Glass Background */}
            <View style={styles.glassContainer}>
                <LinearGradient
                    colors={[
                        'rgba(255, 255, 255, 0.12)',
                        'rgba(255, 255, 255, 0.04)',
                    ]}
                    style={styles.glassBackground}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />

                <View style={styles.content}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Daily Quiz</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{currentQuiz.difficulty}</Text>
                        </View>
                    </View>

                    <Text style={styles.category}>{currentQuiz.category}</Text>
                    
                    <Text style={styles.question} numberOfLines={2}>
                        {currentQuiz.question}
                    </Text>

                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={handleQuizPress}
                        style={styles.buttonContainer}
                    >
                        <Animated.View
                            style={[
                                styles.shimmerButton,
                                {
                                    opacity: shimmerAnim.interpolate({
                                        inputRange: [0, 0.5, 1],
                                        outputRange: [0.7, 1, 0.7],
                                    }),
                                },
                            ]}
                        >
                            <LinearGradient
                                colors={['#ff6b6b', '#ffa726', '#ff6b6b']}
                                style={styles.buttonGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            />
                            <Text style={styles.buttonText}>Take the Quiz</Text>
                        </Animated.View>
                    </TouchableOpacity>
                </View>

                {/* Glow Border */}
                <LinearGradient
                    colors={['#ff6b6b', '#ffa726', '#ff6b6b']}
                    style={styles.glowBorder}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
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
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffffff',
        textShadowColor: 'rgba(255, 107, 107, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
    },
    badge: {
        backgroundColor: 'rgba(255, 167, 38, 0.3)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 167, 38, 0.5)',
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#ffa726',
    },
    category: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: 12,
        fontWeight: '400',
    },
    question: {
        fontSize: 16,
        color: '#ffffff',
        lineHeight: 22,
        marginBottom: 16,
        fontWeight: '400',
    },
    buttonContainer: {
        alignSelf: 'flex-start',
    },
    shimmerButton: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    buttonGradient: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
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