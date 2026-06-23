import React from 'react';
import { View, Text, StyleSheet, Dimensions, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Colors } from '../constants/colors';
import { Typography } from '../constants/typography';
import { Button } from '../components/ui/Button';

const { width, height } = Dimensions.get('window');

function GlassContainer({ children, style }: { children: React.ReactNode; style?: any }) {
  if (Platform.OS === 'web') {
    return (
      <View style={[glassStyles.fallback, style]}>
        {children}
      </View>
    );
  }
  return (
    <BlurView intensity={50} tint="light" style={[glassStyles.blur, style]}>
      {children}
    </BlurView>
  );
}

const glassStyles = StyleSheet.create({
  blur: {
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  fallback: {
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.6)',
  },
});

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Background gradient */}
      <LinearGradient
        colors={['#F5EDE4', '#F0E6D8', '#EDE0D0']}
        style={StyleSheet.absoluteFill}
      />

      {/* Decorative orbs */}
      <LinearGradient
        colors={['#F4A261', '#E76F51']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.orbLarge}
      />
      <LinearGradient
        colors={['#F4A261', '#F0C28A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.orbMedium}
      />
      <LinearGradient
        colors={['#E8D5C0', '#D4B896']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.orbSmall}
      />
      <View style={styles.orbSolid} />

      {/* Main glass card */}
      <View style={styles.cardWrapper}>
        <GlassContainer style={styles.mainCard}>
          <View style={styles.mainCardInner}>
            {/* Logo */}
            <LinearGradient
              colors={[Colors.primaryStart, Colors.primaryEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoContainer}
            >
              <Text style={styles.logo}>D</Text>
            </LinearGradient>

            <Text style={styles.title}>Doko</Text>
            <Text style={styles.subtitle}>
              告訴我你想要什麼{'\n'}剩下的交給我
            </Text>

            {/* Buttons inside the card */}
            <View style={styles.buttons}>
              <Button
                title="開始使用"
                onPress={() => router.push('/(auth)/login')}
                size="large"
                style={styles.primaryButton}
              />
            </View>
          </View>
        </GlassContainer>

        {/* Bottom floating glass chip */}
        <GlassContainer style={styles.chipCard}>
          <View style={styles.chipInner}>
            <View style={styles.chipTextGroup}>
              <Text style={styles.chipLabel}>探索商品</Text>
              <Text style={styles.chipSub}>無需登入即可瀏覽</Text>
            </View>
            <Button
              title="先逛逛"
              onPress={() => router.replace('/(main)')}
              variant="outline"
              size="small"
              style={styles.chipButton}
            />
          </View>
        </GlassContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Decorative orbs
  orbLarge: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    top: -width * 0.15,
    right: -width * 0.2,
    opacity: 0.5,
  },
  orbMedium: {
    position: 'absolute',
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    bottom: height * 0.08,
    left: -width * 0.2,
    opacity: 0.3,
  },
  orbSmall: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    bottom: height * 0.35,
    right: -30,
    opacity: 0.25,
  },
  orbSolid: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F4A261',
    top: height * 0.15,
    left: width * 0.08,
    opacity: 0.15,
  },

  // Card layout
  cardWrapper: {
    width: width - 48,
    gap: 16,
  },
  mainCard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  mainCardInner: {
    padding: 36,
    alignItems: 'center',
  },

  // Logo
  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    shadowColor: Colors.primaryEnd,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  logo: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFF',
  },

  // Typography
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 36,
  },

  // Buttons
  buttons: {
    width: '100%',
  },
  primaryButton: {
    width: '100%',
    borderRadius: 18,
    shadowColor: Colors.primaryEnd,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },

  // Bottom chip card
  chipCard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
  },
  chipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  chipTextGroup: {
    flex: 1,
  },
  chipLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  chipSub: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  chipButton: {
    borderRadius: 14,
    marginLeft: 12,
  },
});
