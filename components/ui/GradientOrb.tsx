import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';

interface GradientOrbProps {
  size?: number;
  style?: ViewStyle;
  opacity?: number;
}

export function GradientOrb({ size = 200, style, opacity = 0.35 }: GradientOrbProps) {
  return (
    <LinearGradient
      colors={[Colors.primaryStart, Colors.primaryEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          opacity,
        },
        style,
      ]}
    />
  );
}
