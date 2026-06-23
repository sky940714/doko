import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { SearchBar } from '../../components/SearchBar';
import { ProductCard } from '../../components/ProductCard';
import { useSearchStore } from '../../store/searchStore';
import { useCartStore } from '../../store/cartStore';
import { Product } from '../../types';

export default function ResultsScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams<{ q: string }>();
  const [query, setQuery] = useState(q || '');
  const { results, isSearching, search } = useSearchStore();
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    if (q) search(q);
  }, [q]);

  const handleSearch = () => {
    if (!query.trim()) return;
    search(query.trim());
  };

  const handleProductPress = (product: Product) => {
    router.push({ pathname: '/(main)/product/[id]', params: { id: product.id } });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchWrapper}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          onSubmit={handleSearch}
        />
      </View>

      {isSearching ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.primaryEnd} />
          <Text style={[Typography.body, { color: Colors.textSecondary, marginTop: 12 }]}>
            正在為你尋找...
          </Text>
        </View>
      ) : results.length === 0 ? (
        <View style={styles.center}>
          <Ionicons name="search-outline" size={48} color={Colors.textSecondary} style={{ marginBottom: 16 }} />
          <Text style={[Typography.h3, { color: Colors.textPrimary }]}>找不到相關商品</Text>
          <Text style={[Typography.body, { color: Colors.textSecondary, marginTop: 8 }]}>
            試試其他關鍵字吧
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <Text style={[Typography.caption, styles.resultCount]}>
              找到 {results.length} 個匹配商品
            </Text>
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => handleProductPress(item)}
              onAddToCart={() => addItem(item)}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchWrapper: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  list: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  resultCount: {
    color: Colors.textSecondary,
    marginBottom: 16,
  },
});
