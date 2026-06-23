import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Button } from '../../components/ui/Button';
import { CartItemCard } from '../../components/CartItem';
import { useCartStore } from '../../store/cartStore';

export default function CartScreen() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();
  const total = getTotal();

  const footerContent = (
    <>
      <View style={styles.totalRow}>
        <Text style={[Typography.body, { color: Colors.textSecondary }]}>總計</Text>
        <Text style={[Typography.price, { color: Colors.primaryEnd, fontSize: 28 }]}>
          ${total}
        </Text>
      </View>
      <Button
        title="前往結帳"
        onPress={() => router.push('/(main)/checkout')}
        size="large"
      />
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[Typography.h3, { color: Colors.textPrimary }]}>購物車</Text>
        <View style={{ width: 44 }} />
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="bag-outline" size={48} color={Colors.textSecondary} style={{ marginBottom: 16 }} />
          <Text style={[Typography.h3, { color: Colors.textPrimary }]}>購物車是空的</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, marginTop: 8 }]}>
            去搜尋你想要的東西吧
          </Text>
          <Button
            title="開始搜尋"
            onPress={() => router.replace('/(main)')}
            size="medium"
            style={{ marginTop: 24 }}
          />
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.product.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <CartItemCard
                item={item}
                onUpdateQuantity={(qty) => updateQuantity(item.product.id, qty)}
                onRemove={() => removeItem(item.product.id)}
              />
            )}
          />

          {Platform.OS === 'web' ? (
            <View style={styles.footerFallback}>
              {footerContent}
            </View>
          ) : (
            <View style={styles.footerOuter}>
              <BlurView intensity={60} tint="light" style={styles.footerBlur}>
                {footerContent}
              </BlurView>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  list: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
  },
  footerOuter: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: Colors.glassBorder,
  },
  footerBlur: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 16,
  },
  footerFallback: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: Colors.glass,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    borderColor: Colors.glassBorder,
    gap: 16,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
