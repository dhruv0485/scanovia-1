import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path, Circle, Rect, Text as SvgText, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

interface FeatureIconProps {
    type: string;
    gradient: string[];
    size: number;
}

export function FeatureIcon({ type, gradient, size }: FeatureIconProps) {
    const renderIcon = () => {
        const iconSize = size;
        const strokeWidth = 2;

        switch (type) {
            case 'brain-chat':
                return (
                    <Svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
                        {/* Brain outline */}
                        <Path
                            d="M24 8c-6 0-10 4-10 10 0 2 1 4 2 5-1 1-2 3-2 5 0 4 2 7 5 8 1 2 3 4 5 4s4-2 5-4c3-1 5-4 5-8 0-2-1-4-2-5 1-1 2-3 2-5 0-6-4-10-10-10z"
                            stroke="url(#brainGradient)"
                            strokeWidth={strokeWidth}
                            fill="none"
                        />
                        {/* Neural connections */}
                        <Circle cx="20" cy="16" r="1.5" fill="url(#brainGradient)" />
                        <Circle cx="28" cy="16" r="1.5" fill="url(#brainGradient)" />
                        <Circle cx="24" cy="22" r="1.5" fill="url(#brainGradient)" />
                        <Path
                            d="M20 16 L24 22 L28 16"
                            stroke="url(#brainGradient)"
                            strokeWidth={1}
                        />
                        {/* Chat bubble */}
                        <Path
                            d="M32 28c0-2 2-4 4-4s4 2 4 4-2 4-4 4l-2 2v-2c-1 0-2-2-2-4z"
                            stroke="url(#brainGradient)"
                            strokeWidth={strokeWidth}
                            fill="rgba(255,255,255,0.1)"
                        />
                        <Defs>
                            <SvgLinearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor={gradient[0]} />
                                <Stop offset="100%" stopColor={gradient[1]} />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                );

            case 'document-nodes':
                return (
                    <Svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
                        {/* Document */}
                        <Path
                            d="M12 8v32h16V16l-8-8H12z"
                            stroke="url(#docGradient)"
                            strokeWidth={strokeWidth}
                            fill="rgba(255,255,255,0.1)"
                        />
                        <Path
                            d="M20 8v8h8"
                            stroke="url(#docGradient)"
                            strokeWidth={strokeWidth}
                            fill="none"
                        />
                        {/* Transforming to nodes */}
                        <Circle cx="32" cy="16" r="3" stroke="url(#docGradient)" strokeWidth={strokeWidth} fill="rgba(255,255,255,0.1)" />
                        <Circle cx="40" cy="24" r="3" stroke="url(#docGradient)" strokeWidth={strokeWidth} fill="rgba(255,255,255,0.1)" />
                        <Circle cx="36" cy="32" r="3" stroke="url(#docGradient)" strokeWidth={strokeWidth} fill="rgba(255,255,255,0.1)" />
                        {/* Connections */}
                        <Path
                            d="M32 19 L37 21 M37 27 L36 29"
                            stroke="url(#docGradient)"
                            strokeWidth={1.5}
                        />
                        <Defs>
                            <SvgLinearGradient id="docGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor={gradient[0]} />
                                <Stop offset="100%" stopColor={gradient[1]} />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                );

            case 'flowchart-code':
                return (
                    <Svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
                        {/* Flowchart elements */}
                        <Rect x="8" y="8" width="12" height="8" rx="2" stroke="url(#flowGradient)" strokeWidth={strokeWidth} fill="rgba(255,255,255,0.1)" />
                        <Path
                            d="M14 20 L20 28 L14 36 L8 28 Z"
                            stroke="url(#flowGradient)"
                            strokeWidth={strokeWidth}
                            fill="rgba(255,255,255,0.1)"
                        />
                        {/* Arrows */}
                        <Path
                            d="M14 16 L14 20 M14 36 L14 40"
                            stroke="url(#flowGradient)"
                            strokeWidth={strokeWidth}
                        />
                        {/* Code brackets */}
                        <Path
                            d="M28 12 L24 12 L24 20 L28 20 M32 12 L36 12 L36 20 L32 20"
                            stroke="url(#flowGradient)"
                            strokeWidth={strokeWidth}
                            fill="none"
                        />
                        <Path
                            d="M28 28 L24 28 L24 36 L28 36 M32 28 L36 28 L36 36 L32 36"
                            stroke="url(#flowGradient)"
                            strokeWidth={strokeWidth}
                            fill="none"
                        />
                        {/* Transformation arrow */}
                        <Path
                            d="M20 24 L24 24 M22 22 L24 24 L22 26"
                            stroke="url(#flowGradient)"
                            strokeWidth={strokeWidth}
                        />
                        <Defs>
                            <SvgLinearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor={gradient[0]} />
                                <Stop offset="100%" stopColor={gradient[1]} />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                );

            case 'cpp-logo':
                return (
                    <Svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
                        {/* C++ Logo stylized */}
                        <Path
                            d="M16 12c-6 0-8 4-8 12s2 12 8 12c4 0 6-2 7-5"
                            stroke="url(#cppGradient)"
                            strokeWidth={strokeWidth * 1.5}
                            fill="none"
                        />
                        {/* Plus signs */}
                        <Path
                            d="M28 20v8 M24 24h8 M36 20v8 M32 24h8"
                            stroke="url(#cppGradient)"
                            strokeWidth={strokeWidth}
                        />
                        {/* Glow effect */}
                        <Circle cx="24" cy="24" r="20" stroke="url(#cppGradient)" strokeWidth="0.5" fill="none" opacity="0.3" />
                        <Defs>
                            <SvgLinearGradient id="cppGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor={gradient[0]} />
                                <Stop offset="100%" stopColor={gradient[1]} />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                );

            default:
                return (
                    <Svg width={iconSize} height={iconSize} viewBox="0 0 48 48">
                        <Circle cx="24" cy="24" r="16" stroke="url(#defaultGradient)" strokeWidth={strokeWidth} fill="rgba(255,255,255,0.1)" />
                        <Defs>
                            <SvgLinearGradient id="defaultGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <Stop offset="0%" stopColor={gradient[0]} />
                                <Stop offset="100%" stopColor={gradient[1]} />
                            </SvgLinearGradient>
                        </Defs>
                    </Svg>
                );
        }
    };

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <LinearGradient
                colors={[...gradient, gradient[0]]}
                style={styles.glowBackground}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />
            {renderIcon()}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    glowBackground: {
        position: 'absolute',
        width: '120%',
        height: '120%',
        borderRadius: 50,
        opacity: 0.2,
    },
});