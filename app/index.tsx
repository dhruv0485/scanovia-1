import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrainLogo } from '@/components/BrainLogo';

const { width, height } = Dimensions.get('window');

export default function ProfessionalSplash() {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const logoGlowAnim = useRef(new Animated.Value(0.5)).current;

    useEffect(() => {
        // Quick fade in
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();

        // Subtle logo glow animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(logoGlowAnim, {
                    toValue: 1,
                    duration: 2000,
                    useNativeDriver: true,
                }),
                Animated.timing(logoGlowAnim, {
                    toValue: 0.5,
                    duration: 2000,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Quick transition to auth screen
        const timer = setTimeout(() => {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start(() => {
                router.replace('/auth');
            });
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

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
                <Animated.View
                    style={[
                        styles.content,
                        {
                            opacity: fadeAnim,
                        },
                    ]}
                >
                    <Animated.View
                        style={[
                            styles.logoContainer,
                            {
                                opacity: logoGlowAnim,
                            },
                        ]}
                    >
                        <BrainLogo size={80} />
                    </Animated.View>

                    <Text style={styles.appName}>StudyAI</Text>
                    <Text style={styles.tagline}>Smarter Learning, Simplified.</Text>
                </Animated.View>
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
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    logoContainer: {
        marginBottom: 24,
    },
    appName: {
        fontSize: 42,
        fontWeight: '700' as const,
        color: '#ffffff',
        marginBottom: 12,
        textAlign: 'center',
        fontFamily: 'Inter',
        letterSpacing: 1,
    },
    tagline: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        fontWeight: '400' as const,
        fontFamily: 'Inter',
        letterSpacing: 0.5,
    },
});