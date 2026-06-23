import React from 'react';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors } from '../../constants/colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
}

export function Card({ children, style, intensity = 30 }: CardProps) {
  if (Platform.OS === 'web') {
    return <View style={[styles.fallback, style]}>{children}</View>;
  }

  return (
    <View style={[styles.outer, style]}>
      <BlurView intensity={intensity} tint="light" style={styles.blur}>
        {children}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  blur: {
    padding: 16,
  },
  fallback: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
});
