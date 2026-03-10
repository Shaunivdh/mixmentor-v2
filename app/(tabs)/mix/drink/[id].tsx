import { useMemo } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { DRINKS } from '@/data/drinks';
import { useFavorites } from '@/contexts/FavoritesContext';

export default function DrinkDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();

  const drink = useMemo(() => DRINKS.find((item) => item.id === id), [id]);

  if (!drink) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFound}>Drink not found.</Text>
      </View>
    );
  }

  const favorite = isFavorite(drink.id);

  const onShare = async () => {
    try {
      await Share.share({
        title: drink.name,
        message: `${drink.name}: ${drink.description}`,
      });
    } catch {
      Alert.alert('Unable to share', 'Please try again.');
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: drink.name }} />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.headerButton}>
            <Text style={styles.headerButtonText}>Back</Text>
          </Pressable>
          <View style={styles.headerActions}>
            <Pressable onPress={onShare} style={styles.headerButton}>
              <Text style={styles.headerButtonText}>Share</Text>
            </Pressable>
            <Pressable onPress={() => toggleFavorite(drink.id)} style={styles.headerButton}>
              <Text style={styles.headerButtonText}>{favorite ? 'Unfavorite' : 'Favorite'}</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.name}>{drink.name}</Text>
        <Text style={styles.description}>{drink.description}</Text>

        <Text style={styles.meta}>
          {drink.prepTime} • {drink.glass} • {drink.difficulty}
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          {drink.ingredients.map((ingredient) => (
            <View key={`${drink.id}-${ingredient.name}`} style={styles.listRow}>
              <Text style={styles.rowTitle}>{ingredient.name}</Text>
              <Text style={styles.rowValue}>{ingredient.amount ?? ''}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          {drink.instructions.map((step, index) => (
            <Text key={`${drink.id}-step-${index}`} style={styles.instructionText}>
              {index + 1}. {step}
            </Text>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Garnish</Text>
          <Text style={styles.bodyText}>{drink.garnish}</Text>
        </View>

        {drink.tips ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Bartender&apos;s Tip</Text>
            <Text style={styles.bodyText}>{drink.tips}</Text>
          </View>
        ) : null}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  centered: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  notFound: {
    color: '#6b7280',
    fontSize: 16,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    backgroundColor: '#f3f4f6',
    borderColor: '#d1d5db',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  headerButtonText: {
    color: '#111827',
    fontSize: 12,
    fontWeight: '600',
  },
  name: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
  },
  description: {
    color: '#374151',
    fontSize: 14,
    marginTop: 6,
  },
  meta: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 8,
  },
  section: {
    borderColor: '#e5e7eb',
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 16,
    padding: 12,
  },
  sectionTitle: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  rowTitle: {
    color: '#111827',
    flex: 1,
    fontSize: 14,
  },
  rowValue: {
    color: '#374151',
    fontSize: 14,
    marginLeft: 8,
  },
  instructionText: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  bodyText: {
    color: '#374151',
    fontSize: 14,
    lineHeight: 20,
  },
});
