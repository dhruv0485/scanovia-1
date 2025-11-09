import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';
import Svg, { Circle, Polygon, Path } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

interface Particle {
    id: number;
    x: Animated.Value;
    y: Animated.Value;
    scale: Animated.Value;
    rotation: Animated.Value;
    opacity: Animated.Value;
    type: 'star' | 'circle' | 'triangle' | 'sparkle';
    color: string;
}

interface QuizParticleSystemProps {
    isActive: boolean;
}

export function QuizParticleSystem({ isActive }: QuizParticleSystemProps) {
    const particles = useRef<Particle[]>([]);
    const animationRef = useRef<Animated.CompositeAnimation | null>(null);

    const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
    const particleTypes: Particle['type'][] = ['star', 'circle', 'triangle', 'sparkle'];

    useEffect(() => {
        if (isActive) {
            createParticles();
            startAnimation();
        } else {
            stopAnimation();
        }

        return () => {
            stopAnimation();
        };
    }, [isActive]);

    const createParticles = () => {
        particles.current = Array.from({ length: 20 }, (_, index) => ({
            id: index,
            x: new Animated.Value(Math.random() * width),
            y: new Animated.Value(height + 50),
            scale: new Animated.Value(0),
            rotation: new Animated.Value(0),
            opacity: new Animated.Value(0),
            type: particleTypes[Math.floor(Math.random() * particleTypes.length)],
            color: colors[Math.floor(Math.random() * colors.length)],
        }));
    };

    const startAnimation = () => {
        const animations = particles.current.map((particle, index) => {
            const delay = index * 100;
            const duration = 3000 + Math.random() * 2000;
            const endY = -100 - Math.random() * 200;
            const endX = particle.x._value + (Math.random() - 0.5) * 200;

            return Animated.sequence([
                Animated.delay(delay),
                Animated.parallel([
                    Animated.timing(particle.opacity, {
                        toValue: 1,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                    Animated.spring(particle.scale, {
                        toValue: 0.8 + Math.random() * 0.4,
                        tension: 100,
                        friction: 8,
                        useNativeDriver: true,
                    }),
                    Animated.timing(particle.y, {
                        toValue: endY,
                        duration: duration,
                        useNativeDriver: true,
                    }),
                    Animated.timing(particle.x, {
                        toValue: endX,
                        duration: duration,
                        useNativeDriver: true,
                    }),
                    Animated.loop(
                        Animated.timing(particle.rotation, {
                            toValue: 1,
                            duration: 2000 + Math.random() * 1000,
                            useNativeDriver: true,
                        })
                    ),
                ]),
                Animated.timing(particle.opacity, {
                    toValue: 0,
                    duration: 500,
                    useNativeDriver: true,
                }),
            ]);
        });

        animationRef.current = Animated.stagger(50, animations);
        animationRef.current.start(() => {
            if (isActive) {
                // Restart animation for continuous effect
                setTimeout(() => {
                    if (isActive) {
                        resetParticles();
                        startAnimation();
                    }
                }, 1000);
            }
        });
    };

    const resetParticles = () => {
        particles.current.forEach(particle => {
            particle.x.setValue(Math.random() * width);
            particle.y.setValue(height + 50);
            particle.scale.setValue(0);
            particle.rotation.setValue(0);
            particle.opacity.setValue(0);
        });
    };

    const stopAnimation = () => {
        if (animationRef.current) {
            animationRef.current.stop();
            animationRef.current = null;
        }
    };

    const renderParticle = (particle: Particle) => {
        const rotation = particle.rotation.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '360deg'],
        });

        return (
            <Animated.View
                key={particle.id}
                style={[
                    styles.particle,
                    {
                        transform: [
                            { translateX: particle.x },
                            { translateY: particle.y },
                            { scale: particle.scale },
                            { rotate: rotation },
                        ],
                        opacity: particle.opacity,
                    },
                ]}
            >
                {renderParticleShape(particle)}
            </Animated.View>
        );
    };

    const renderParticleShape = (particle: Particle) => {
        const size = 16;
        
        switch (particle.type) {
            case 'star':
                return (
                    <Svg width={size} height={size} viewBox="0 0 24 24">
                        <Polygon
                            points="12,2 15,9 22,9 17,14 19,22 12,18 5,22 7,14 2,9 9,9"
                            fill={particle.color}
                        />
                    </Svg>
                );
            case 'circle':
                return (
                    <Svg width={size} height={size} viewBox="0 0 24 24">
                        <Circle cx="12" cy="12" r="8" fill={particle.color} />
                    </Svg>
                );
            case 'triangle':
                return (
                    <Svg width={size} height={size} viewBox="0 0 24 24">
                        <Polygon points="12,2 22,20 2,20" fill={particle.color} />
                    </Svg>
                );
            case 'sparkle':
                return (
                    <Svg width={size} height={size} viewBox="0 0 24 24">
                        <Path
                            d="M12 0l3 9h9l-7 5 3 9-8-6-8 6 3-9-7-5h9z"
                            fill={particle.color}
                        />
                    </Svg>
                );
            default:
                return (
                    <Svg width={size} height={size} viewBox="0 0 24 24">
                        <Circle cx="12" cy="12" r="8" fill={particle.color} />
                    </Svg>
                );
        }
    };

    if (!isActive) {
        return null;
    }

    return (
        <View style={styles.container} pointerEvents="none">
            {particles.current.map(renderParticle)}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 1000,
    },
    particle: {
        position: 'absolute',
    },
});