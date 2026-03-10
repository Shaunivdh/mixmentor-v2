import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';

import { DrinkCard } from '@/components/drink-card';
import { useFavorites } from '@/contexts/FavoritesContext';
import { DRINKS } from '@/data/drinks';

export default function SavedScreen() {
  const router = useRouter();
  const { favorites, collections, createCollection, hydrated } = useFavorites();
  const [tab, setTab] = useState<'favorites' | 'collections'>('favorites');
  const [creatingCollection, setCreatingCollection] = useState(false);
  const [collectionName, setCollectionName] = useState('');

  const favoriteDrinks = useMemo(
    () => DRINKS.filter((drink) => favorites.includes(drink.id)),
    [favorites]
  );

  const handleCreateCollection = () => {
    const trimmed = collectionName.trim();
    if (!trimmed) {
      return;
    }

    createCollection(trimmed);
    setCollectionName('');
    setCreatingCollection(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Saved</Text>

      {!hydrated ? <Text style={styles.hydrating}>Loading saved items...</Text> : null}

      <View style={styles.tabRow}>
        <Pressable
          onPress={() => setTab('favorites')}
          style={[styles.tabButton, tab === 'favorites' ? styles.tabButtonActive : null]}>
          <Text style={[styles.tabButtonText, tab === 'favorites' ? styles.tabButtonTextActive : null]}>
            Favorites
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('collections')}
          style={[styles.tabButton, tab === 'collections' ? styles.tabButtonActive : null]}>
          <Text style={[styles.tabButtonText, tab === 'collections' ? styles.tabButtonTextActive : null]}>
            Collections
          </Text>
        </Pressable>
      </View>

      {tab === 'favorites' ? (
        favoriteDrinks.length === 0 ? (
          <EmptyState text="Tap the heart on any drink to save it here." />
        ) : (
          favoriteDrinks.map((drink) => (
            <DrinkCard key={drink.id} drink={drink} onPress={() => router.push(`/mix/drink/${drink.id}`)} />
          ))
        )
      ) : (
        <View>
          {collections.map((collection) => {
            const drinkCount = DRINKS.filter((drink) => collection.drinkIds.includes(drink.id)).length;
            return (
              <View key={collection.id} style={styles.collectionCard}>
                <Text style={styles.collectionName}>{collection.name}</Text>
                <Text style={styles.collectionMeta}>
                  {drinkCount} drink{drinkCount === 1 ? '' : 's'}
                </Text>
              </View>
            );
          })}

          {creatingCollection ? (
            <View style={styles.newCollectionRow}>
              <TextInput
                autoFocus
                value={collectionName}
                onChangeText={setCollectionName}
                onSubmitEditing={handleCreateCollection}
                placeholder="Collection name"
                style={styles.input}
              />
              <Pressable style={styles.addButton} onPress={handleCreateCollection}>
                <Text style={styles.addButtonText}>Add</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable style={styles.createButton} onPress={() => setCreatingCollection(true)}>
              <Text style={styles.createButtonText}>New Collection</Text>
            </Pressable>
          )}
        </View>
      )}
    </ScrollView>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyText}>{text}</Text>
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
    fontSize: 28,
    fontWeight: '700',
  },
  hydrating: {
    color: '#6b7280',
    fontSize: 13,
    marginTop: 8,
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: 14,
    marginTop: 14,
  },
  tabButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 999,
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tabButtonActive: {
    backgroundColor: '#111827',
  },
  tabButtonText: {
    color: '#374151',
    fontSize: 13,
    fontWeight: '600',
  },
  tabButtonTextActive: {
    color: '#ffffff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyText: {
    color: '#6b7280',
    fontSize: 14,
    textAlign: 'center',
  },
  collectionCard: {
    backgroundColor: '#f9fafb',
    borderColor: '#e5e7eb',
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
    padding: 12,
  },
  collectionName: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
  collectionMeta: {
    color: '#6b7280',
    fontSize: 12,
    marginTop: 4,
  },
  newCollectionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 8,
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderColor: '#d1d5db',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    marginRight: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  addButton: {
    backgroundColor: '#111827',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  createButton: {
    alignItems: 'center',
    borderColor: '#9ca3af',
    borderRadius: 10,
    borderStyle: 'dashed',
    borderWidth: 1,
    marginTop: 8,
    paddingVertical: 12,
  },
  createButtonText: {
    color: '#4b5563',
    fontWeight: '600',
  },
});
