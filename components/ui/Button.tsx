import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'large' | 'medium' | 'small';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
  disabled = false,
}: ButtonProps) {
  const sizeStyle = sizeStyles[size];

  if (variant === 'primary') {
    return (
      <TouchableOpacity onPress={onPress} disabled={disabled} style={[{ opacity: disabled ? 0.5 : 1 }, style]}>
        <LinearGradient
          colors={[Colors.primaryStart, Colors.primaryEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.base, sizeStyle]}
        >
          <Text style={[Typography.button, styles.primaryText, textStyle]}>{title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.base,
        sizeStyle,
        variant === 'outline' ? styles.outline : styles.ghost,
        { opacity: disabled ? 0.5 : 1 },
        style,
      ]}
    >
      <Text
        style={[
          Typography.button,
          { color: variant === 'outline' ? Colors.primaryEnd : Colors.textSecondary },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: Colors.textLight,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: Colors.primaryEnd,
    backgroundColor: 'transparent',
  },
  ghost: {
    backgroundColor: 'transparent',
  },
});

const sizeStyles = StyleSheet.create({
  large: { paddingVertical: 18, paddingHorizontal: 32 },
  medium: { paddingVertical: 14, paddingHorizontal: 24 },
  small: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12 },
});
