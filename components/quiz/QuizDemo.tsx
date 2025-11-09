import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path } from 'react-native-svg';

import { DailyQuizInterface } from '../DailyQuizInterface';

export function QuizDemo() {
    const [showQuiz, setShowQuiz] = useState(false);

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.demoButton}
                onPress={() => setShowQuiz(true)}
                activeOpacity={0.8}
            >
                <LinearGradient
                    colors={['#667eea', '#764ba2', '#f093fb']}
                    style={styles.buttonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <View style={styles.buttonContent}>
                        <Svg width={32} height={32} viewBox="0 0 24 24">
                            <Circle cx="12" cy="12" r="10" stroke="#ffffff" strokeWidth="2" fill="none" />
                            <Path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="#ffffff" strokeWidth="2" fill="none" />
                            <Circle cx="12" cy="17" r="1" fill="#ffffff" />
                        </Svg>
                        <View style={styles.textContainer}>
                            <Text style={styles.buttonTitle}>Try Daily Quiz</Text>
                            <Text style={styles.buttonSubtitle}>Test your C++ knowledge</Text>
                        </View>
                    </View>
                </LinearGradient>
            </TouchableOpacity>

            {showQuiz && (
                <DailyQuizInterface onClose={() => setShowQuiz(false)} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    demoButton: {
        borderRadius: 20,
        overflow: 'hidden',
        marginHorizontal: 24,
        marginVertical: 16,
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    buttonGradient: {
        padding: 20,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    textContainer: {
        flex: 1,
    },
    buttonTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#ffffff',
        fontFamily: 'Inter',
        marginBottom: 4,
    },
    buttonSubtitle: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
        fontFamily: 'Inter',
    },
});