import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { DrinkCard } from '@/components/drink-card';
import { DRINKS, EXPLORE_CATEGORIES } from '@/data/drinks';

export default function ExploreScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(EXPLORE_CATEGORIES[0]);

  const filtered = useMemo(
    () => DRINKS.filter((drink) => drink.categories.includes(activeCategory)),
    [activeCategory]
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Explore</Text>
      <Text style={styles.subtitle}>Browse drinks by category</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
        {EXPLORE_CATEGORIES.map((category) => (
          <Pressable
            key={category}
            onPress={() => setActiveCategory(category)}
            style={[styles.tab, activeCategory === category ? styles.tabActive : null]}>
            <Text style={[styles.tabText, activeCategory === category ? styles.tabTextActive : null]}>
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View>
        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No drinks in this category yet.</Text>
          </View>
        ) : (
          filtered.map((drink) => (
            <DrinkCard key={drink.id} drink={drink} onPress={() => router.push(`/mix/drink/${drink.id}`)} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  title: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: '#6b7280',
    fontSize: 14,
    marginTop: 4,
  },
  tabs: {
    marginBottom: 14,
    marginTop: 14,
  },
  tab: {
    backgroundColor: '#f3f4f6',
    borderRadius: 999,
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tabActive: {
    backgroundColor: '#111827',
  },
  tabText: {
    color: '#374151',
    fontSize: 13,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 14,
  },
});
