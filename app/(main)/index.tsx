import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  Animated,
  Platform,
  Dimensions,
  Easing,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { useSearchStore } from '../../store/searchStore';
import { useCartStore } from '../../store/cartStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DRAWER_WIDTH = SCREEN_WIDTH * 0.75;
const NAV_BAR_WIDTH = 200;
const NAV_ITEM_WIDTH = NAV_BAR_WIDTH / 3;
const CYCLE_MS = 7000;

const greetings = [
  '我想買個拖把',
  '我想買烤肉醬',
  '幫我找個好用的行動電源',
  '推薦一款洗面乳',
  '我想買露營椅',
  '有沒有好喝的咖啡豆',
  '找一條舒服的毛巾',
  '想買個藍牙喇叭',
  '推薦防曬乳液',
  '我需要一個好背包',
];

const allSuggestions = [
  { icon: 'headset-outline' as const, text: '找一副好耳機' },
  { icon: 'gift-outline' as const, text: '送朋友的禮物' },
  { icon: 'fitness-outline' as const, text: '運動用品' },
  { icon: 'home-outline' as const, text: '居家好物推薦' },
  { icon: 'cafe-outline' as const, text: '咖啡豆推薦' },
  { icon: 'laptop-outline' as const, text: '辦公桌好物' },
  { icon: 'shirt-outline' as const, text: '穿搭推薦' },
  { icon: 'book-outline' as const, text: '好書推薦' },
];

const menuItems = [
  { icon: 'heart-outline' as const, label: '生活服務', route: '/(main)/life-services' },
  { icon: 'bag-outline' as const, label: '購物車', route: '/(main)/cart' },
  { icon: 'receipt-outline' as const, label: '我的訂單', route: '/(main)/order-confirm' },
  { icon: 'person-outline' as const, label: '帳號設定', route: '/(auth)/login' },
];

const navItems = [
  { icon: 'home-outline' as const, label: '首頁', route: '/(main)' },
  { icon: 'bag-outline' as const, label: '購物車', route: '/(main)/cart' },
  { icon: 'person-outline' as const, label: '我的', route: '/(auth)/login' },
];

function pickRandom(): string {
  return greetings[Math.floor(Math.random() * greetings.length)];
}

// --- Rolling Suggestions ---

function RollingSuggestions({ onPress }: { onPress: (text: string) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const outgoing = useRef(new Animated.Value(0)).current;
  const incoming = useRef(new Animated.Value(0)).current;
  const [displayIndex, setDisplayIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitioning(true);
      const next = (currentIndex + 1) % allSuggestions.length;
      setNextIndex(next);
      incoming.setValue(0);

      Animated.parallel([
        Animated.timing(outgoing, {
          toValue: 1,
          duration: 500,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(incoming, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          delay: 150,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setDisplayIndex(next);
        setCurrentIndex(next);
        outgoing.setValue(0);
        incoming.setValue(0);
        setTransitioning(false);
      });
    }, CYCLE_MS);

    return () => clearInterval(timer);
  }, [currentIndex, outgoing, incoming]);

  const outY = outgoing.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });
  const outOpacity = outgoing.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });
  const inY = incoming.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 0],
  });
  const inOpacity = incoming.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const current = allSuggestions[displayIndex];
  const next = allSuggestions[nextIndex];

  return (
    <View style={rollStyles.container}>
      <Animated.View
        style={[
          rollStyles.cardWrap,
          transitioning && { opacity: outOpacity, transform: [{ translateY: outY }] },
        ]}
        pointerEvents={transitioning ? 'none' : 'auto'}
      >
        <TouchableOpacity
          style={rollStyles.card}
          onPress={() => onPress(current.text)}
          activeOpacity={0.7}
        >
          <Ionicons name={current.icon} size={18} color={Colors.primaryEnd} />
          <Text style={[Typography.caption, rollStyles.cardText]} numberOfLines={1}>
            {current.text}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      {transitioning && (
        <Animated.View
          style={[
            rollStyles.cardWrap,
            rollStyles.cardAbsolute,
            { opacity: inOpacity, transform: [{ translateY: inY }] },
          ]}
          pointerEvents="none"
        >
          <View style={rollStyles.card}>
            <Ionicons name={next.icon} size={18} color={Colors.primaryEnd} />
            <Text style={[Typography.caption, rollStyles.cardText]} numberOfLines={1}>
              {next.text}
            </Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const rollStyles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 400,
  },
  cardWrap: {},
  cardAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  cardText: {
    color: Colors.textPrimary,
    flex: 1,
  },
});

// --- Hamburger Drawer ---

function HamburgerDrawer({
  visible,
  drawerAnim,
  onClose,
  onNavigate,
}: {
  visible: boolean;
  drawerAnim: Animated.Value;
  onClose: () => void;
  onNavigate: (route: string) => void;
}) {
  if (!visible) return null;

  const overlayOpacity = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });
  const translateX = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-DRAWER_WIDTH, 0],
  });

  return (
    <View style={drawerStyles.wrapper}>
      {/* Backdrop */}
      <Animated.View style={[drawerStyles.backdrop, { opacity: overlayOpacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
          {Platform.OS === 'web' ? (
            <View style={drawerStyles.backdropFallback} />
          ) : (
            <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
          )}
        </Pressable>
      </Animated.View>

      {/* Drawer panel */}
      <Animated.View style={[drawerStyles.panel, { transform: [{ translateX }] }]}>
        {Platform.OS === 'web' ? (
          <View style={drawerStyles.panelFallback}>
            <DrawerContent onNavigate={onNavigate} onClose={onClose} />
          </View>
        ) : (
          <BlurView intensity={70} tint="light" style={drawerStyles.panelBlur}>
            <DrawerContent onNavigate={onNavigate} onClose={onClose} />
          </BlurView>
        )}
      </Animated.View>
    </View>
  );
}

function DrawerContent({
  onNavigate,
  onClose,
}: {
  onNavigate: (route: string) => void;
  onClose: () => void;
}) {
  return (
    <SafeAreaView style={drawerStyles.content} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={drawerStyles.header}>
        <Text style={drawerStyles.headerTitle}>Doko</Text>
        <TouchableOpacity onPress={onClose} activeOpacity={0.7} style={drawerStyles.closeBtn}>
          <Ionicons name="close" size={20} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Menu items */}
      <View style={drawerStyles.menuList}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={drawerStyles.menuItem}
            onPress={() => onNavigate(item.route)}
            activeOpacity={0.7}
          >
            <View style={drawerStyles.menuIconWrap}>
              <Ionicons name={item.icon} size={20} color={Colors.primaryEnd} />
            </View>
            <Text style={drawerStyles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={drawerStyles.footer}>
        <Text style={drawerStyles.footerText}>v1.0.0</Text>
      </View>
    </SafeAreaView>
  );
}

const drawerStyles = StyleSheet.create({
  wrapper: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 200,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  backdropFallback: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  panel: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: DRAWER_WIDTH,
  },
  panelBlur: {
    flex: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  panelFallback: {
    flex: 1,
    backgroundColor: 'rgba(245,240,235,0.92)',
    borderRightWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.06)',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Menu
  menuList: {
    gap: 4,
    paddingTop: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    borderRadius: 14,
  },
  menuIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(244,162,97,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    color: Colors.textPrimary,
  },

  // Footer
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
});

// --- Main Screen ---

export default function HomeScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [greeting] = useState(pickRandom);
  const search = useSearchStore((s) => s.search);
  const cartCount = useCartStore((s) => s.getItemCount());

  // Bottom nav state
  const [navOpen, setNavOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const indicatorX = useRef(new Animated.Value(0)).current;
  const indicatorOpacity = useRef(new Animated.Value(0)).current;

  // Drawer state
  const [drawerVisible, setDrawerVisible] = useState(false);
  const drawerAnim = useRef(new Animated.Value(0)).current;

  const handleSearch = (text?: string) => {
    const q = (text ?? query).trim();
    if (!q) return;
    search(q);
    router.push({ pathname: '/(main)/results', params: { q } });
  };

  // --- Drawer ---
  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.spring(drawerAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 65,
      friction: 11,
    }).start();
  };

  const closeDrawer = useCallback(() => {
    Animated.timing(drawerAnim, {
      toValue: 0,
      duration: 250,
      easing: Easing.in(Easing.ease),
      useNativeDriver: true,
    }).start(() => {
      setDrawerVisible(false);
    });
  }, [drawerAnim]);

  const handleDrawerNavigate = (route: string) => {
    closeDrawer();
    setTimeout(() => {
      router.push(route as any);
    }, 280);
  };

  // --- Bottom Nav ---
  const openNav = () => {
    setNavOpen(true);
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 65,
      friction: 11,
    }).start();
  };

  const closeNav = useCallback(() => {
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      tension: 65,
      friction: 11,
    }).start(() => {
      setNavOpen(false);
    });
  }, [slideAnim]);

  const navScale = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.85, 1],
  });

  const navOpacity = slideAnim.interpolate({
    inputRange: [0, 0.4, 1],
    outputRange: [0, 0.5, 1],
  });

  const chevronOpacity = slideAnim.interpolate({
    inputRange: [0, 0.3],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const overlayOpacity = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const handleNavPress = (route: string, index: number) => {
    indicatorOpacity.setValue(1);
    Animated.sequence([
      Animated.spring(indicatorX, {
        toValue: index * NAV_ITEM_WIDTH,
        useNativeDriver: true,
        tension: 80,
        friction: 10,
      }),
      Animated.timing(indicatorOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      closeNav();
      if (route === '/(main)') return;
      router.push(route as any);
    });
  };

  return (
    <View style={styles.container}>
      {/* Main content */}
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        {/* Hamburger button */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.hamburgerBtn} onPress={openDrawer} activeOpacity={0.7}>
            <Ionicons name="menu-outline" size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.center}>
          <Text style={[Typography.h1, styles.greeting]}>{greeting}</Text>

          <View style={styles.inputBar}>
            <TextInput
              style={styles.input}
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={() => handleSearch()}
              placeholder="描述你想找的東西..."
              placeholderTextColor={Colors.textSecondary}
              returnKeyType="search"
            />
            <TouchableOpacity
              onPress={() => handleSearch()}
              disabled={!query.trim()}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={
                  query.trim()
                    ? [Colors.primaryStart, Colors.primaryEnd]
                    : ['#D5D0CB', '#D5D0CB']
                }
                style={styles.sendBtn}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Ionicons name="arrow-up" size={20} color="#FFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <RollingSuggestions onPress={handleSearch} />
        </View>

        {/* Chevron handle */}
        <Animated.View style={[styles.chevronArea, { opacity: chevronOpacity }]} pointerEvents={navOpen ? 'none' : 'auto'}>
          <TouchableOpacity onPress={openNav} activeOpacity={0.7} hitSlop={{ top: 16, bottom: 16, left: 40, right: 40 }}>
            <Ionicons name="chevron-up" size={20} color={Colors.textSecondary} />
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>

      {/* Blur overlay for bottom nav */}
      {navOpen && (
        <Animated.View style={[styles.overlayWrap, { opacity: overlayOpacity }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeNav}>
            {Platform.OS === 'web' ? (
              <View style={styles.overlayFallback} />
            ) : (
              <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} />
            )}
          </Pressable>
        </Animated.View>
      )}

      {/* Nav bar */}
      <Animated.View
        style={[
          styles.navFloat,
          {
            opacity: navOpacity,
            transform: [{ scale: navScale }],
          },
        ]}
        pointerEvents={navOpen ? 'auto' : 'none'}
      >
        {Platform.OS === 'web' ? (
          <View style={styles.navFallback}>
            <NavBarInner
              cartCount={cartCount}
              onPress={handleNavPress}
              indicatorX={indicatorX}
              indicatorOpacity={indicatorOpacity}
            />
          </View>
        ) : (
          <BlurView intensity={80} tint="light" style={styles.navBlur}>
            <NavBarInner
              cartCount={cartCount}
              onPress={handleNavPress}
              indicatorX={indicatorX}
              indicatorOpacity={indicatorOpacity}
            />
          </BlurView>
        )}
      </Animated.View>

      {/* Hamburger drawer */}
      <HamburgerDrawer
        visible={drawerVisible}
        drawerAnim={drawerAnim}
        onClose={closeDrawer}
        onNavigate={handleDrawerNavigate}
      />
    </View>
  );
}

function NavBarInner({
  cartCount,
  onPress,
  indicatorX,
  indicatorOpacity,
}: {
  cartCount: number;
  onPress: (route: string, index: number) => void;
  indicatorX: Animated.Value;
  indicatorOpacity: Animated.Value;
}) {
  return (
    <View style={styles.navRow}>
      <Animated.View
        style={[
          styles.indicator,
          {
            transform: [{ translateX: indicatorX }],
            opacity: indicatorOpacity,
          },
        ]}
      />
      {navItems.map((item, i) => (
        <TouchableOpacity
          key={item.label}
          style={styles.navItem}
          onPress={() => onPress(item.route, i)}
          activeOpacity={0.7}
        >
          <View>
            <Ionicons name={item.icon} size={22} color={Colors.textPrimary} />
            {item.label === '購物車' && cartCount > 0 && (
              <View style={styles.navBadge}>
                <Text style={styles.navBadgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
          <Text style={[Typography.small, { color: Colors.textSecondary, marginTop: 2 }]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },

  // Top bar
  topBar: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 0,
  },
  hamburgerBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  greeting: {
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 24,
  },

  // Input bar
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 28,
    paddingLeft: 20,
    paddingRight: 6,
    paddingVertical: 6,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 4,
    marginBottom: 28,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    paddingVertical: 10,
    lineHeight: 22,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Bottom
  chevronArea: {
    alignItems: 'center',
    paddingBottom: 16,
  },
  overlayWrap: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 50,
  },
  overlayFallback: {
    flex: 1,
    backgroundColor: 'rgba(245,240,235,0.75)',
  },
  navFloat: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    width: NAV_BAR_WIDTH,
    borderRadius: 22,
    overflow: 'hidden',
    zIndex: 100,
  },
  navBlur: {
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  navFallback: {
    paddingVertical: 10,
    paddingHorizontal: 4,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    position: 'relative',
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: NAV_ITEM_WIDTH,
    paddingVertical: 2,
  },
  navBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: Colors.primaryEnd,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '700',
  },
  indicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: NAV_ITEM_WIDTH,
    backgroundColor: 'rgba(231,111,81,0.12)',
    borderRadius: 14,
  },
});
