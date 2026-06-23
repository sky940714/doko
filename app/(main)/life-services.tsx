import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';

const { width } = Dimensions.get('window');

const services = [
  {
    title: '居家清潔',
    items: [
      { icon: 'trash-outline' as const, name: '代收垃圾', desc: '定時到府收取垃圾' },
      { icon: 'sparkles-outline' as const, name: '居家打掃', desc: '專業清潔人員到府服務' },
      { icon: 'water-outline' as const, name: '洗衣收送', desc: '衣物送洗到府收送' },
    ],
  },
  {
    title: '生活代辦',
    items: [
      { icon: 'bicycle-outline' as const, name: '代購跑腿', desc: '幫你買任何你需要的東西' },
      { icon: 'mail-outline' as const, name: '包裹代收', desc: '不在家也能安心收件' },
      { icon: 'paw-outline' as const, name: '寵物照護', desc: '遛狗、餵食、陪伴' },
    ],
  },
  {
    title: '維修服務',
    items: [
      { icon: 'construct-outline' as const, name: '水電維修', desc: '水管、電路問題排除' },
      { icon: 'desktop-outline' as const, name: '家電維修', desc: '冷氣、洗衣機等維修' },
      { icon: 'key-outline' as const, name: '鎖匠服務', desc: '開鎖、換鎖、配鑰匙' },
    ],
  },
];

function GlassCard({ children, style }: { children: React.ReactNode; style?: any }) {
  if (Platform.OS === 'web') {
    return <View style={[glassStyles.fallback, style]}>{children}</View>;
  }
  return (
    <BlurView intensity={50} tint="light" style={[glassStyles.blur, style]}>
      {children}
    </BlurView>
  );
}

const glassStyles = StyleSheet.create({
  blur: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  fallback: {
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
});

export default function LifeServicesScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>生活服務</Text>
          <View style={styles.backBtn} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Banner */}
          <GlassCard style={styles.banner}>
            <View style={styles.bannerInner}>
              <View style={styles.bannerIcon}>
                <Ionicons name="heart-outline" size={28} color={Colors.primaryEnd} />
              </View>
              <View style={styles.bannerTextGroup}>
                <Text style={styles.bannerTitle}>讓生活更輕鬆</Text>
                <Text style={styles.bannerSub}>各種生活大小事，交給專人處理</Text>
              </View>
            </View>
          </GlassCard>

          {/* Service sections */}
          {services.map((section) => (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.sectionCards}>
                {section.items.map((item) => (
                  <TouchableOpacity key={item.name} activeOpacity={0.7}>
                    <GlassCard style={styles.serviceCard}>
                      <View style={styles.serviceInner}>
                        <View style={styles.serviceIconWrap}>
                          <Ionicons name={item.icon} size={22} color={Colors.primaryEnd} />
                        </View>
                        <View style={styles.serviceTextGroup}>
                          <Text style={styles.serviceName}>{item.name}</Text>
                          <Text style={styles.serviceDesc}>{item.desc}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={18} color={Colors.textSecondary} />
                      </View>
                    </GlassCard>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          {/* Coming soon note */}
          <View style={styles.comingSoon}>
            <Ionicons name="time-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.comingSoonText}>更多服務即將上線</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safe: {
    flex: 1,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  // Banner
  banner: {
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
  },
  bannerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  bannerIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(244,162,97,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  bannerTextGroup: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  bannerSub: {
    fontSize: 14,
    color: Colors.textSecondary,
  },

  // Sections
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  sectionCards: {
    gap: 10,
  },

  // Service card
  serviceCard: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  serviceInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  serviceIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(244,162,97,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  serviceTextGroup: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  serviceDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  // Coming soon
  comingSoon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 20,
  },
  comingSoonText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
