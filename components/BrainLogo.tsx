import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

interface BrainLogoProps {
    size?: number;
    color?: string;
}

export function BrainLogo({ size = 60, color = '#0ea5e9' }: BrainLogoProps) {
    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Svg width={size} height={size} viewBox="0 0 100 100">
                {/* Brain outline */}
                <Path
                    d="M30 25 C20 25, 15 35, 20 45 C15 50, 18 60, 25 65 C20 70, 25 80, 35 80 L65 80 C75 80, 80 70, 75 65 C82 60, 85 50, 80 45 C85 35, 80 25, 70 25 C65 20, 55 20, 50 25 C45 20, 35 20, 30 25 Z"
                    stroke={color}
                    strokeWidth="3"
                    fill="none"
                />
                
                {/* Brain divisions */}
                <Path
                    d="M50 30 C50 40, 50 50, 50 70"
                    stroke={color}
                    strokeWidth="2"
                    fill="none"
                />
                
                {/* Neural connections */}
                <Circle cx="35" cy="40" r="2" fill={color} opacity="0.7" />
                <Circle cx="65" cy="40" r="2" fill={color} opacity="0.7" />
                <Circle cx="40" cy="55" r="2" fill={color} opacity="0.7" />
                <Circle cx="60" cy="55" r="2" fill={color} opacity="0.7" />
                
                {/* Connection lines */}
                <Path
                    d="M35 40 L40 55 M65 40 L60 55 M40 55 L60 55"
                    stroke={color}
                    strokeWidth="1"
                    opacity="0.5"
                />
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});