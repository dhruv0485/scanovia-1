import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { useRef } from 'react';
import {
    Animated,
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { FeatureIcon } from './FeatureIcon';

const { width } = Dimensions.get('window');

interface Feature {
    id: string;
    title: string;
    icon: string;
    gradient: string[];
    description: string;
}

interface FeaturePanelProps {
    feature: Feature;
    index: number;
    onPress: () => void;
    scrollY: Animated.Value;
}

export function FeaturePanel({ feature, index, onPress, scrollY }: FeaturePanelProps) {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const elevationAnim = useRef(new Animated.Value(0)).current;
    const rippleAnim = useRef(new Animated.Value(0)).current;
    const shimmerAnim = useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        // Continuous shimmer effect
        const shimmerLoop = Animated.loop(
            Animated.sequence([
                Animated.timing(shimmerAnim, {
                    toValue: 1,
                    duration: 3000,
                    useNativeDriver: true,
                }),
                Animated.timing(shimmerAnim, {
                    toValue: 0,
                    duration: 3000,
                    useNativeDriver: true,
                }),
            ])
        );
        shimmerLoop.start();

        return () => shimmerLoop.stop();
    }, []);

    const handlePressIn = () => {
        if (Platform.OS !== 'web') {
            Haptics.selectionAsync();
        }

        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 0.95,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.timing(elevationAnim, {
                toValue: 1,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const handlePressOut = () => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 300,
                friction: 10,
                useNativeDriver: true,
            }),
            Animated.timing(elevationAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const handlePress = () => {
        // Ripple effect
        rippleAnim.setValue(0);
        Animated.timing(rippleAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
        }).start();

        // 3D lift and expand effect
        Animated.sequence([
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1.05,
                    tension: 200,
                    friction: 8,
                    useNativeDriver: true,
                }),
                Animated.timing(elevationAnim, {
                    toValue: 2,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]),
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    tension: 200,
                    friction: 8,
                    useNativeDriver: true,
                }),
                Animated.timing(elevationAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ]),
        ]).start(() => {
            onPress();
        });
    };

    // Parallax effect based on scroll
    const parallaxOffset = scrollY.interpolate({
        inputRange: [0, 1000],
        outputRange: [0, -50],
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
                        {
                            translateZ: elevationAnim.interpolate({
                                inputRange: [0, 1, 2],
                                outputRange: [0, 10, 20],
                            }),
                        },
                    ],
                },
            ]}
        >
            <TouchableOpacity
                activeOpacity={1}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={handlePress}
                style={styles.touchable}
            >
                {/* Frosted Glass Background */}
                <View style={styles.glassContainer}>
                    <LinearGradient
                        colors={[
                            'rgba(255, 255, 255, 0.15)',
                            'rgba(255, 255, 255, 0.05)',
                        ]}
                        style={styles.glassBackground}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    
                    {/* Shimmer Effect */}
                    <Animated.View
                        style={[
                            styles.shimmerOverlay,
                            {
                                opacity: shimmerAnim.interpolate({
                                    inputRange: [0, 0.5, 1],
                                    outputRange: [0, 0.3, 0],
                                }),
                                transform: [
                                    {
                                        translateX: shimmerAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [-width, width],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    />

                    {/* Ripple Effect */}
                    <Animated.View
                        style={[
                            styles.rippleEffect,
                            {
                                opacity: rippleAnim.interpolate({
                                    inputRange: [0, 0.3, 1],
                                    outputRange: [0, 0.6, 0],
                                }),
                                transform: [
                                    {
                                        scale: rippleAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [0, 3],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    />

                    {/* Content */}
                    <View style={styles.content}>
                        <View style={styles.iconContainer}>
                            <FeatureIcon 
                                type={feature.icon} 
                                gradient={feature.gradient}
                                size={48}
                            />
                        </View>
                        
                        <View style={styles.textContainer}>
                            <Text style={styles.title}>{feature.title}</Text>
                            <Text style={styles.description}>{feature.description}</Text>
                        </View>
                    </View>
                </View>

                {/* Glow Border */}
                <LinearGradient
                    colors={[...feature.gradient, feature.gradient[0]]}
                    style={styles.glowBorder}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    touchable: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    glassContainer: {
        height: 120,
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    glassBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
    },
    shimmerOverlay: {
        position: 'absolute',
        top: 0,
        left: -50,
        right: -50,
        height: '100%',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        transform: [{ skewX: '-20deg' }],
    },
    rippleEffect: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 100,
        height: 100,
        marginTop: -50,
        marginLeft: -50,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
    content: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    iconContainer: {
        marginRight: 16,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 4,
        textShadowColor: 'rgba(255, 255, 255, 0.3)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 5,
    },
    description: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
        fontWeight: '400',
    },
    glowBorder: {
        position: 'absolute',
        top: -1,
        left: -1,
        right: -1,
        bottom: -1,
        borderRadius: 21,
        zIndex: -1,
        opacity: 0.6,
    },
});