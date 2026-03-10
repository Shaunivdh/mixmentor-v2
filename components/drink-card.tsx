import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useFavorites } from '@/contexts/FavoritesContext';
import type { Drink } from '@/types/drinks';

interface DrinkCardProps {
  drink: Drink;
  missing?: string[];
  onPress?: () => void;
}

export function DrinkCard({ drink, missing = [], onPress }: DrinkCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(drink.id);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{drink.name}</Text>
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={(event) => {
            event.stopPropagation();
            toggleFavorite(drink.id);
          }}>
          <Text style={styles.heart}>{favorite ? '♥' : '♡'}</Text>
        </Pressable>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {drink.description}
      </Text>

      {missing.length > 0 ? (
        <Text style={styles.meta} numberOfLines={1}>
          Missing: {missing.join(', ')}
        </Text>
      ) : (
        <Text style={styles.meta}>You can make this</Text>
      )}

      <Text style={styles.subMeta}>
        {drink.difficulty} • {drink.prepTime}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9fafb',
    borderColor: '#e5e7eb',
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
    padding: 12,
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  title: {
    color: '#111827',
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    marginRight: 8,
  },
  heart: {
    color: '#b91c1c',
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: '#374151',
    fontSize: 13,
    marginBottom: 6,
  },
  meta: {
    color: '#1f2937',
    fontSize: 12,
    marginBottom: 4,
  },
  subMeta: {
    color: '#6b7280',
    fontSize: 12,
  },
});
