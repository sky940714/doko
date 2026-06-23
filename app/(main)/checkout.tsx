import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { useCartStore } from '../../store/cartStore';

const paymentMethods = [
  { id: 'credit', label: '信用卡', icon: 'card-outline' as const },
  { id: 'apple', label: 'Apple Pay', icon: 'logo-apple' as const },
  { id: 'cod', label: '貨到付款', icon: 'cash-outline' as const },
];

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();
  const total = getTotal();

  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('credit');

  const handleOrder = () => {
    const orderId = `GO${Date.now().toString(36).toUpperCase()}`;
    clearCart();
    router.replace({ pathname: '/(main)/order-confirm', params: { orderId, total: total.toString() } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={[Typography.h3, { color: Colors.textPrimary }]}>結帳</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[Typography.bodyBold, styles.sectionTitle]}>配送地址</Text>
        <Input
          placeholder="請輸入配送地址"
          value={address}
          onChangeText={setAddress}
          icon={<Ionicons name="location-outline" size={18} color={Colors.textSecondary} />}
        />

        <Text style={[Typography.bodyBold, styles.sectionTitle]}>付款方式</Text>
        <View style={styles.payments}>
          {paymentMethods.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[styles.paymentOption, payment === m.id && styles.paymentActive]}
              onPress={() => setPayment(m.id)}
            >
              <Ionicons
                name={m.icon}
                size={22}
                color={payment === m.id ? Colors.primaryEnd : Colors.textSecondary}
              />
              <Text
                style={[
                  Typography.caption,
                  { color: payment === m.id ? Colors.primaryEnd : Colors.textSecondary },
                ]}
              >
                {m.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[Typography.bodyBold, styles.sectionTitle]}>訂單摘要</Text>
        <Card>
          {items.map((item) => (
            <View key={item.product.id} style={styles.summaryItem}>
              <Text style={[Typography.body, { color: Colors.textPrimary, flex: 1 }]} numberOfLines={1}>
                {item.product.name}
              </Text>
              <Text style={[Typography.caption, { color: Colors.textSecondary }]}>
                x{item.quantity}
              </Text>
              <Text style={[Typography.bodyBold, { color: Colors.textPrimary, marginLeft: 12 }]}>
                ${item.product.price * item.quantity}
              </Text>
            </View>
          ))}
          <View style={[styles.summaryItem, styles.totalRow]}>
            <Text style={[Typography.bodyBold, { color: Colors.textPrimary }]}>總計</Text>
            <Text style={[Typography.price, { color: Colors.primaryEnd }]}>${total}</Text>
          </View>
        </Card>

        <View style={{ height: 32 }} />
      </ScrollView>

      {Platform.OS === 'web' ? (
        <View style={styles.footerFallback}>
          <Button
            title="確認下單"
            onPress={handleOrder}
            size="large"
            disabled={!address.trim()}
          />
        </View>
      ) : (
        <View style={styles.footerOuter}>
          <BlurView intensity={60} tint="light" style={styles.footerBlur}>
            <Button
              title="確認下單"
              onPress={handleOrder}
              size="large"
              disabled={!address.trim()}
            />
          </BlurView>
        </View>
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    marginTop: 24,
    marginBottom: 12,
  },
  payments: {
    flexDirection: 'row',
    gap: 12,
  },
  paymentOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  paymentActive: {
    borderColor: Colors.primaryEnd,
    backgroundColor: 'rgba(244,162,97,0.08)',
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    marginTop: 8,
    paddingTop: 12,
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
  },
});
