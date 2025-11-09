import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Platform,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Polygon } from 'react-native-svg';

import { QuizParticleSystem } from '@/components/QuizParticleSystem';
import { styles } from './daily-quiz-styles';

const { width, height } = Dimensions.get('window');

interface Question {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    category: string;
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

export default function DailyQuizPage() {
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

    const handleGoHome = () => {
        router.replace('/(tabs)/home');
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
                            onPress={handleGoHome}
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
                    <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                        <Svg width={24} height={24} viewBox="0 0 24 24">
                            <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
}