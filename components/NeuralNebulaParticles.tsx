import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';

interface Particle {
  id: number;
  x: number;
  y: number;
  animX: Animated.Value;
  animY: Animated.Value;
  brightness: Animated.Value;
  size: Animated.Value;
}

interface NeuralNebulaParticlesProps {
  particles: Particle[];
}

export function NeuralNebulaParticles({ particles }: NeuralNebulaParticlesProps) {
  return (
    <View style={styles.container}>
      {particles.map((particle) => (
        <Animated.View
          key={particle.id}
          style={[
            styles.particle,
            {
              left: particle.animX,
              top: particle.animY,
              opacity: particle.brightness,
              width: particle.size,
              height: particle.size,
              borderRadius: Animated.divide(particle.size, 2),
            },
          ]}
        >
          {/* Inner glow */}
          <Animated.View
            style={[
              styles.innerGlow,
              {
                opacity: particle.brightness,
                width: particle.size,
                height: particle.size,
                borderRadius: Animated.divide(particle.size, 2),
              },
            ]}
          />
          
          {/* Outer glow */}
          <Animated.View
            style={[
              styles.outerGlow,
              {
                opacity: Animated.multiply(particle.brightness, 0.6),
                width: Animated.multiply(particle.size, 2),
                height: Animated.multiply(particle.size, 2),
                borderRadius: particle.size,
                left: Animated.divide(particle.size, -2),
                top: Animated.divide(particle.size, -2),
              },
            ]}
          />
        </Animated.View>
      ))}
      
      {/* Connection lines between nearby particles */}
      {particles.map((particle, index) => {
        const connections = particles.slice(index + 1, index + 4).map((otherParticle, otherIndex) => (
          <Animated.View
            key={`${particle.id}-${otherParticle.id}`}
            style={[
              styles.connection,
              {
                opacity: Animated.multiply(
                  Animated.multiply(particle.brightness, otherParticle.brightness),
                  0.3
                ),
              },
            ]}
          />
        ));
        return connections;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'none',
  },
  particle: {
    position: 'absolute',
    backgroundColor: 'rgba(0, 255, 255, 0.8)',
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  innerGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
  },
  outerGlow: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 0, 255, 0.2)',
    shadowColor: '#ff00ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },
  connection: {
    position: 'absolute',
    height: 1,
    backgroundColor: 'rgba(0, 255, 255, 0.3)',
    shadowColor: '#00ffff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
  },
});