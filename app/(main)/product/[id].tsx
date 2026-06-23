import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../constants/colors';
import { Typography } from '../../../constants/typography';
import { Button } from '../../../components/ui/Button';
import { useCartStore } from '../../../store/cartStore';
import { mockProducts } from '../../../data/mockProducts';

const { width } = Dimensions.get('window');
const IMAGE_HEIGHT = width * 1.05;

function GlassButton({ children, style, onPress }: { children: React.ReactNode; style?: any; onPress: () => void }) {
  if (Platform.OS === 'web') {
    return (
      <TouchableOpacity style={[glassButtonStyles.fallback, style]} onPress={onPress} activeOpacity={0.7}>
        {children}
      </TouchableOpacity>
    );
  }
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
      <BlurView intensity={60} tint="light" style={[glassButtonStyles.blur, style]}>
        {children}
      </BlurView>
    </TouchableOpacity>
  );
}

const glassButtonStyles = StyleSheet.create({
  blur: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallback: {
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const cartCount = useCartStore((s) => s.getItemCount());
  const [addedFeedback, setAddedFeedback] = useState(false);

  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Ionicons name="alert-circle-outline" size={48} color={Colors.textSecondary} />
          <Text style={styles.emptyTitle}>商品不存在</Text>
          <Button title="返回" onPress={() => router.back()} variant="outline" size="medium" />
        </View>
      </View>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero image section */}
        <View style={styles.heroSection}>
          <Image source={{ uri: product.image }} style={styles.heroImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.03)', Colors.background]}
            style={styles.heroGradient}
          />

          {/* Floating header buttons */}
          <View style={styles.floatingHeader}>
            <GlassButton onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
            </GlassButton>
            <GlassButton onPress={() => router.push('/(main)/cart')}>
              <Ionicons name="bag-outline" size={22} color={Colors.textPrimary} />
              {cartCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartCount}</Text>
                </View>
              )}
            </GlassButton>
          </View>
        </View>

        {/* Product info card - overlapping hero */}
        <View style={styles.infoSection}>
          {/* Category + Price row */}
          <View style={styles.topRow}>
            <View style={styles.categoryChip}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
            <Text style={styles.price}>${product.price}</Text>
          </View>

          {/* Product name */}
          <Text style={styles.productName}>{product.name}</Text>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description section */}
          <Text style={styles.sectionLabel}>商品說明</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Features glass card */}
          <View style={styles.featuresCard}>
            <View style={styles.featureRow}>
              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="shield-checkmark-outline" size={18} color={Colors.primaryEnd} />
                </View>
                <Text style={styles.featureText}>品質保證</Text>
              </View>
              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="car-outline" size={18} color={Colors.primaryEnd} />
                </View>
                <Text style={styles.featureText}>免運費</Text>
              </View>
              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="refresh-outline" size={18} color={Colors.primaryEnd} />
                </View>
                <Text style={styles.featureText}>7天鑑賞</Text>
              </View>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tags}>
            {product.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      {Platform.OS === 'web' ? (
        <View style={styles.bottomBarFallback}>
          <BottomBarContent
            product={product}
            addedFeedback={addedFeedback}
            onAddToCart={handleAddToCart}
          />
        </View>
      ) : (
        <View style={styles.bottomBarOuter}>
          <BlurView intensity={70} tint="light" style={styles.bottomBarBlur}>
            <BottomBarContent
              product={product}
              addedFeedback={addedFeedback}
              onAddToCart={handleAddToCart}
            />
          </BlurView>
        </View>
      )}
    </View>
  );
}

function BottomBarContent({
  product,
  addedFeedback,
  onAddToCart,
}: {
  product: { price: number };
  addedFeedback: boolean;
  onAddToCart: () => void;
}) {
  return (
    <View style={styles.bottomBarInner}>
      <View>
        <Text style={styles.bottomPriceLabel}>總計</Text>
        <Text style={styles.bottomPrice}>${product.price}</Text>
      </View>
      <TouchableOpacity onPress={onAddToCart} activeOpacity={0.8} style={styles.addButtonWrap}>
        <LinearGradient
          colors={
            addedFeedback
              ? [Colors.success, '#66BB6A']
              : [Colors.primaryStart, Colors.primaryEnd]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.addButton}
        >
          <Ionicons
            name={addedFeedback ? 'checkmark' : 'bag-add-outline'}
            size={20}
            color="#FFF"
          />
          <Text style={styles.addButtonText}>
            {addedFeedback ? '已加入' : '加入購物車'}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 100,
  },

  // Empty state
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  emptyTitle: {
    ...Typography.h3,
    color: Colors.textSecondary,
  },

  // Hero image
  heroSection: {
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#EDE0D0',
  },
  heroGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },

  // Floating header
  floatingHeader: {
    position: 'absolute',
    top: 54,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: Colors.primaryEnd,
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },

  // Info section
  infoSection: {
    marginTop: -32,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
  },

  // Top row
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryChip: {
    backgroundColor: 'rgba(244,162,97,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primaryEnd,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.primaryEnd,
  },

  // Product name
  productName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    letterSpacing: -0.3,
    lineHeight: 32,
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.06)',
    marginVertical: 20,
  },

  // Description
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  description: {
    fontSize: 16,
    color: Colors.textSecondary,
    lineHeight: 26,
    marginBottom: 20,
  },

  // Features card
  featuresCard: {
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    padding: 18,
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  featureItem: {
    alignItems: 'center',
    gap: 8,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(244,162,97,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.textSecondary,
  },

  // Tags
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
  },
  tagText: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  // Bottom bar
  bottomBarOuter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: 'rgba(255,255,255,0.6)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 12,
  },
  bottomBarBlur: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
  },
  bottomBarFallback: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.75)',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  bottomBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 36,
  },
  bottomPriceLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  bottomPrice: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  addButtonWrap: {
    flex: 1,
    maxWidth: 200,
    marginLeft: 20,
    borderRadius: 18,
    shadowColor: Colors.primaryEnd,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 18,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
});
