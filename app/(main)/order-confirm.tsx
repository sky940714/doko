import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

export default function OrderConfirmScreen() {
  const router = useRouter();
  const { orderId, total } = useLocalSearchParams<{ orderId: string; total: string }>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <LinearGradient
          colors={[Colors.primaryStart, Colors.primaryEnd]}
          style={styles.iconCircle}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="checkmark" size={48} color="#FFF" />
        </LinearGradient>

        <Text style={[Typography.h1, styles.title]}>下單成功</Text>
        <Text style={[Typography.body, styles.subtitle]}>
          感謝你的購買，我們會盡快處理你的訂單
        </Text>

        <Card style={styles.orderCard}>
          <View style={styles.orderRow}>
            <Text style={[Typography.caption, { color: Colors.textSecondary }]}>訂單編號</Text>
            <Text style={[Typography.bodyBold, { color: Colors.textPrimary }]}>{orderId}</Text>
          </View>
          <View style={[styles.orderRow, styles.orderDivider]}>
            <Text style={[Typography.caption, { color: Colors.textSecondary }]}>訂單金額</Text>
            <Text style={[Typography.price, { color: Colors.primaryEnd }]}>${total}</Text>
          </View>
        </Card>
      </View>

      <View style={styles.buttons}>
        <Button
          title="回到首頁"
          onPress={() => router.replace('/(main)')}
          size="large"
        />
        <Button
          title="繼續逛逛"
          onPress={() => router.replace('/(main)')}
          variant="ghost"
          size="medium"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'space-between',
    paddingBottom: 32,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
  orderCard: {
    width: '100%',
    marginTop: 32,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  orderDivider: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    marginTop: 12,
    paddingTop: 12,
  },
  buttons: {
    paddingHorizontal: 32,
    gap: 8,
  },
});
