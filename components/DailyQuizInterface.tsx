import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Polygon } from 'react-native-svg';

import { QuizParticleSystem } from './QuizParticleSystem';

const { width, height } = Dimensions.get('window');

interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    category: string;
}

interface DailyQuizInterfaceProps {
    onClose: () => void;
}

const quizQuestions: Question[] = [
    {
        id: 1,
        question: "What does 'cout' stand for in C++?",
        options: ["Character Output", "Console Output", "Computer Output", "Code Output"],
        correctAnswer: 1,
        category: "C++ Basics"
    },
    {
        id: 2,
        question: "Which header file is required for input/output operations in C++?",
        options: ["<stdio.h>", "<iostream>", "<conio.h>", "<string.h>"],
        correctAnswer: 1,
        category: "Headers"
    },
    {
        id: 3,
        question: "What is the correct way to declare a variable in C++?",
        options: ["var x = 5;", "int x = 5;", "x := 5;", "declare x as int = 5;"],
        correctAnswer: 1,
        category: "Variables"
    },
    {
        id: 4,
        question: "Which operator is used for memory allocation in C++?",
        options: ["malloc", "alloc", "new", "create"],
        correctAnswer: 2,
        category: "Memory Management"
    },
    {
        id: 5,
        question: "What is the default access specifier for class members in C++?",
        options: ["public", "private", "protected", "internal"],
        correctAnswer: 1,
        category: "OOP"
    }
];

export function DailyQuizInterface({ onClose }: DailyQuizInterfaceProps) {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);
    const [answers, setAnswers] = useState<number[]>([]);

    // Animations
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(width)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;
    const celebrationAnim = useRef(new Animated.Value(0)).current;
    const sparkleAnims = useRef(Array.from({ length: 12 }, () => new Animated.Value(0))).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Initial entrance animation
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.spring(slideAnim, {
                toValue: 0,
                tension: 80,
                friction: 8,
                useNativeDriver: true,
            }),
        ]).start();

        // Update progress
        Animated.timing(progressAnim, {
            toValue: (currentQuestion + 1) / quizQuestions.length,
            duration: 300,
            useNativeDriver: false,
        }).start();
    }, [currentQuestion]);

    const handleAnswerSelect = (answerIndex: number) => {
        if (selectedAnswer !== null) return;

        setSelectedAnswer(answerIndex);
        
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }

        // Check if answer is correct
        const isCorrect = answerIndex === quizQuestions[currentQuestion].correctAnswer;
        if (isCorrect) {
            setScore(score + 1);
            // Success haptic feedback
            if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        } else {
            // Error haptic feedback
            if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            }
        }

        setAnswers([...answers, answerIndex]);

        // Show result briefly
        setShowResult(true);

        setTimeout(() => {
            if (currentQuestion < quizQuestions.length - 1) {
                // Move to next question
                setCurrentQuestion(currentQuestion + 1);
                setSelectedAnswer(null);
                setShowResult(false);
                
                // Slide animation for next question
                Animated.sequence([
                    Animated.timing(slideAnim, {
                        toValue: -width,
                        duration: 200,
                        useNativeDriver: true,
                    }),
                    Animated.timing(slideAnim, {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                ]).start();
            } else {
                // Quiz completed
                setIsCompleted(true);
                // Completion haptic feedback
                if (Platform.OS !== 'web') {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                }
                startCelebrationAnimation();
            }
        }, 1500);
    };

    const startCelebrationAnimation = () => {
        // Main celebration animation
        Animated.parallel([
            Animated.spring(celebrationAnim, {
                toValue: 1,
                tension: 50,
                friction: 8,
                useNativeDriver: true,
            }),
            // Sparkle animations
            ...sparkleAnims.map((anim, index) => 
                Animated.loop(
                    Animated.sequence([
                        Animated.delay(index * 100),
                        Animated.timing(anim, {
                            toValue: 1,
                            duration: 1000,
                            useNativeDriver: true,
                        }),
                        Animated.timing(anim, {
                            toValue: 0,
                            duration: 1000,
                            useNativeDriver: true,
                        }),
                    ])
                )
            ),
            // Pulse animation
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.1,
                        duration: 800,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 800,
                        useNativeDriver: true,
                    }),
                ])
            ),
            // Rotation animation
            Animated.loop(
                Animated.timing(rotateAnim, {
                    toValue: 1,
                    duration: 3000,
                    useNativeDriver: true,
                })
            ),
        ]).start();
    };

    const getScoreMessage = () => {
        const percentage = (score / quizQuestions.length) * 100;
        if (percentage >= 80) return "Excellent! 🌟";
        if (percentage >= 60) return "Great Job! 👏";
        if (percentage >= 40) return "Good Effort! 💪";
        return "Keep Learning! 📚";
    };

    const renderSparkles = () => {
        return sparkleAnims.map((anim, index) => {
            const angle = (index * 30) * Math.PI / 180;
            const radius = 120 + (index % 3) * 20; // Varying radius for depth
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            // Different colors for sparkles
            const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];
            const sparkleColor = colors[index % colors.length];

            return (
                <Animated.View
                    key={index}
                    style={[
                        styles.sparkle,
                        {
                            transform: [
                                { translateX: x },
                                { translateY: y },
                                {
                                    scale: anim.interpolate({
                                        inputRange: [0, 0.5, 1],
                                        outputRange: [0, 1.5, 0],
                                    }),
                                },
                                {
                                    rotate: anim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0deg', '360deg'],
                                    }),
                                },
                            ],
                            opacity: anim,
                        },
                    ]}
                >
                    <Svg width={20} height={20} viewBox="0 0 24 24">
                        <Polygon
                            points="12,2 15,9 22,9 17,14 19,22 12,18 5,22 7,14 2,9 9,9"
                            fill={sparkleColor}
                        />
                    </Svg>
                </Animated.View>
            );
        });
    };

    if (isCompleted) {
        return (
            <View style={styles.container}>
                <LinearGradient
                    colors={['#667eea', '#764ba2', '#f093fb']}
                    style={styles.backgroundGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />

                {/* Particle System */}
                <QuizParticleSystem isActive={isCompleted} />

                <SafeAreaView style={styles.safeArea}>
                    <Animated.View
                        style={[
                            styles.completionContainer,
                            {
                                opacity: celebrationAnim,
                                transform: [
                                    {
                                        scale: celebrationAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [0.5, 1],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    >
                        {/* Sparkles */}
                        <View style={styles.sparkleContainer}>
                            {renderSparkles()}
                        </View>

                        {/* Main completion content */}
                        <Animated.View
                            style={[
                                styles.completionContent,
                                {
                                    transform: [
                                        { scale: pulseAnim },
                                        {
                                            rotate: rotateAnim.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: ['0deg', '360deg'],
                                            }),
                                        },
                                    ],
                                },
                            ]}
                        >
                            <LinearGradient
                                colors={['#FFD700', '#FFA500', '#FF6347']}
                                style={styles.completionBadge}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Svg width={80} height={80} viewBox="0 0 24 24">
                                    <Circle cx="12" cy="12" r="10" fill="#ffffff" />
                                    <Path d="M9 12l2 2 4-4" stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </Svg>
                            </LinearGradient>
                        </Animated.View>

                        <Text style={styles.completionTitle}>Daily Quiz Done!</Text>
                        <Text style={styles.completionSubtitle}>{getScoreMessage()}</Text>
                        
                        <View style={styles.scoreContainer}>
                            <Text style={styles.scoreText}>Your Score</Text>
                            <Text style={styles.scoreNumber}>{score}/{quizQuestions.length}</Text>
                            <Text style={styles.scorePercentage}>
                                {Math.round((score / quizQuestions.length) * 100)}%
                            </Text>
                        </View>

                        <View style={styles.xpContainer}>
                            <Svg width={24} height={24} viewBox="0 0 24 24">
                                <Polygon
                                    points="12,2 15,9 22,9 17,14 19,22 12,18 5,22 7,14 2,9 9,9"
                                    fill="#FFD700"
                                />
                            </Svg>
                            <Text style={styles.xpText}>+{score * 10} XP Earned!</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.doneButton}
                            onPress={onClose}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#667eea', '#764ba2']}
                                style={styles.doneButtonGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                            >
                                <Text style={styles.doneButtonText}>Continue Learning</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </Animated.View>
                </SafeAreaView>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#1e293b', '#0f172a', '#020617']}
                style={styles.backgroundGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <Svg width={24} height={24} viewBox="0 0 24 24">
                            <Path d="M18 6L6 18M6 6l12 12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </Svg>
                    </TouchableOpacity>
                    
                    <Text style={styles.headerTitle}>Daily Quiz</Text>
                    
                    <View style={styles.questionCounter}>
                        <Text style={styles.counterText}>
                            {currentQuestion + 1}/{quizQuestions.length}
                        </Text>
                    </View>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <Animated.View
                            style={[
                                styles.progressFill,
                                {
                                    width: progressAnim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: ['0%', '100%'],
                                    }),
                                },
                            ]}
                        />
                    </View>
                </View>

                {/* Question Content */}
                <Animated.View
                    style={[
                        styles.questionContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateX: slideAnim }],
                        },
                    ]}
                >
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>
                            {quizQuestions[currentQuestion].category}
                        </Text>
                    </View>

                    <Text style={styles.questionText}>
                        {quizQuestions[currentQuestion].question}
                    </Text>

                    <View style={styles.optionsContainer}>
                        {quizQuestions[currentQuestion].options.map((option, index) => {
                            const isSelected = selectedAnswer === index;
                            const isCorrect = index === quizQuestions[currentQuestion].correctAnswer;
                            const showCorrectAnswer = showResult && isCorrect;
                            const showWrongAnswer = showResult && isSelected && !isCorrect;

                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={[
                                        styles.optionButton,
                                        isSelected && styles.selectedOption,
                                        showCorrectAnswer && styles.correctOption,
                                        showWrongAnswer && styles.wrongOption,
                                    ]}
                                    onPress={() => handleAnswerSelect(index)}
                                    disabled={selectedAnswer !== null}
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient
                                        colors={
                                            showCorrectAnswer
                                                ? ['#10b981', '#059669']
                                                : showWrongAnswer
                                                ? ['#ef4444', '#dc2626']
                                                : isSelected
                                                ? ['#667eea', '#764ba2']
                                                : ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']
                                        }
                                        style={styles.optionGradient}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                    >
                                        <View style={styles.optionContent}>
                                            <View style={styles.optionIndex}>
                                                <Text style={styles.optionIndexText}>
                                                    {String.fromCharCode(65 + index)}
                                                </Text>
                                            </View>
                                            <Text style={styles.optionText}>{option}</Text>
                                            {showResult && (
                                                <View style={styles.resultIcon}>
                                                    {showCorrectAnswer ? (
                                                        <Svg width={20} height={20} viewBox="0 0 24 24">
                                                            <Path d="M9 12l2 2 4-4" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                                        </Svg>
                                                    ) : showWrongAnswer ? (
                                                        <Svg width={20} height={20} viewBox="0 0 24 24">
                                                            <Path d="M18 6L6 18M6 6l12 12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </Svg>
                                                    ) : null}
                                                </View>
                                            )}
                                        </View>
                                    </LinearGradient>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>
            </SafeAreaView>
        </View>
    );
}const
 styles = StyleSheet.create({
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        fontFamily: 'Inter',
    },
    questionCounter: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
    },
    counterText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#ffffff',
        fontFamily: 'Inter',
    },
    progressContainer: {
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#667eea',
        borderRadius: 3,
    },
    questionContainer: {
        flex: 1,
        paddingHorizontal: 24,
    },
    categoryBadge: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(102, 126, 234, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(102, 126, 234, 0.3)',
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#667eea',
        fontFamily: 'Inter',
    },
    questionText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#ffffff',
        lineHeight: 32,
        marginBottom: 32,
        fontFamily: 'Inter',
    },
    optionsContainer: {
        gap: 16,
    },
    optionButton: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    selectedOption: {
        borderColor: '#667eea',
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    correctOption: {
        borderColor: '#10b981',
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    wrongOption: {
        borderColor: '#ef4444',
        shadowColor: '#ef4444',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    optionGradient: {
        padding: 20,
    },
    optionContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    optionIndex: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    optionIndexText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ffffff',
        fontFamily: 'Inter',
    },
    optionText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#ffffff',
        lineHeight: 22,
        fontFamily: 'Inter',
    },
    resultIcon: {
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    // Completion Screen Styles
    completionContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    sparkleContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    sparkle: {
        position: 'absolute',
    },
    completionContent: {
        alignItems: 'center',
        marginBottom: 32,
    },
    completionBadge: {
        width: 120,
        height: 120,
        borderRadius: 60,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#FFD700',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    completionTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#ffffff',
        textAlign: 'center',
        marginTop: 24,
        marginBottom: 8,
        fontFamily: 'Inter',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    completionSubtitle: {
        fontSize: 18,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        marginBottom: 32,
        fontFamily: 'Inter',
    },
    scoreContainer: {
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    scoreText: {
        fontSize: 16,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.8)',
        marginBottom: 8,
        fontFamily: 'Inter',
    },
    scoreNumber: {
        fontSize: 48,
        fontWeight: '900',
        color: '#ffffff',
        fontFamily: 'Inter',
    },
    scorePercentage: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFD700',
        fontFamily: 'Inter',
    },
    xpContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 215, 0, 0.2)',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: 'rgba(255, 215, 0, 0.3)',
        gap: 8,
    },
    xpText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFD700',
        fontFamily: 'Inter',
    },
    doneButton: {
        width: '100%',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    doneButtonGradient: {
        paddingVertical: 18,
        alignItems: 'center',
    },
    doneButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#ffffff',
        fontFamily: 'Inter',
    },
});