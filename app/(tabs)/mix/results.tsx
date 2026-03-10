import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { DrinkCard } from '@/components/drink-card';
import { matchDrinks } from '@/data/drinks';
import type { DrinkMatch } from '@/types/drinks';

export default function ResultsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ ingredients?: string }>();

  const ingredients = useMemo(() => {
    if (!params.ingredients) {
      return [];
    }

    try {
      const parsed = JSON.parse(params.ingredients);
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }, [params.ingredients]);

  const results = useMemo(() => matchDrinks(ingredients), [ingredients]);

  const exact = results.filter((result) => result.missing.length === 0);
  const missingOne = results.filter((result) => result.missing.length === 1);
  const missingTwo = results.filter((result) => result.missing.length === 2);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Your Drinks</Text>
      <Text style={styles.subtitle}>{results.length} matches found</Text>

      {results.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No matches yet</Text>
          <Text style={styles.emptyText}>Try adding more ingredients to find cocktails you can make.</Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Back to Mix</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <ResultsSection title="Ready to make" items={exact} />
          <ResultsSection title="Almost there (missing 1)" items={missingOne} />
          <ResultsSection title="Close (missing 2)" items={missingTwo} />
        </>
      )}
    </ScrollView>
  );
}

function ResultsSection({ title, items }: { title: string; items: DrinkMatch[] }) {
  const router = useRouter();

  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item) => (
        <DrinkCard
          key={item.drink.id}
          drink={item.drink}
          missing={item.missing}
          onPress={() => router.push(`/mix/drink/${item.drink.id}`)}
        />
      ))}
    </View>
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
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: '#6b7280',
    fontSize: 13,
    marginBottom: 16,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderColor: '#e5e7eb',
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
  },
  emptyTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 14,
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#111827',
    borderRadius: 8,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  backButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#374151',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
});
