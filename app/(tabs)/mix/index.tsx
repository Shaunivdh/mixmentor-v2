import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';

import { IngredientChip } from '@/components/ingredient-chip';
import { ALL_INGREDIENTS, INGREDIENT_CATEGORIES, QUICK_SELECT } from '@/data/drinks';

export default function MixScreen() {
  const router = useRouter();
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(INGREDIENT_CATEGORIES[0]?.name ?? 'Spirits');

  const suggestions = useMemo(() => {
    if (!search.trim()) {
      return [];
    }

    const query = search.toLowerCase();
    return ALL_INGREDIENTS.filter(
      (ingredient) =>
        ingredient.toLowerCase().includes(query) && !selectedIngredients.includes(ingredient)
    ).slice(0, 6);
  }, [search, selectedIngredients]);

  const activeCategoryItems =
    INGREDIENT_CATEGORIES.find((category) => category.name === activeCategory)?.items ?? [];

  const canAddCustom =
    search.trim().length > 0 &&
    !selectedIngredients.includes(search.trim()) &&
    !ALL_INGREDIENTS.some((ingredient) => ingredient.toLowerCase() === search.trim().toLowerCase());

  const toggleIngredient = (name: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const removeIngredient = (name: string) => {
    setSelectedIngredients((prev) => prev.filter((item) => item !== name));
  };

  const addCustomIngredient = () => {
    const value = search.trim();
    if (!value || selectedIngredients.includes(value)) {
      return;
    }

    setSelectedIngredients((prev) => [...prev, value]);
    setSearch('');
  };

  const findDrinks = () => {
    if (selectedIngredients.length === 0) {
      return;
    }

    router.push({
      pathname: '/mix/results',
      params: {
        ingredients: JSON.stringify(selectedIngredients),
      },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Mix Mentor</Text>
        <Text style={styles.subtitle}>What are we working with tonight?</Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={addCustomIngredient}
          placeholder="Search ingredients"
          style={styles.searchInput}
        />

        {suggestions.length > 0 || canAddCustom ? (
          <View style={styles.suggestionsCard}>
            {suggestions.map((suggestion) => (
              <Pressable
                key={suggestion}
                onPress={() => {
                  toggleIngredient(suggestion);
                  setSearch('');
                }}
                style={styles.suggestionRow}>
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </Pressable>
            ))}

            {canAddCustom ? (
              <Pressable onPress={addCustomIngredient} style={styles.suggestionRow}>
                <Text style={styles.customSuggestionText}>{`+ Add "${search.trim()}" as custom`}</Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}

        {selectedIngredients.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Your ingredients</Text>
            <View style={styles.rowWrap}>
              {selectedIngredients.map((ingredient) => (
                <IngredientChip
                  key={ingredient}
                  label={ingredient}
                  removable
                  selected
                  onPress={() => removeIngredient(ingredient)}
                />
              ))}
            </View>
          </View>
        ) : null}

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Quick add</Text>
          <View style={styles.rowWrap}>
            {QUICK_SELECT.map((ingredient) => (
              <IngredientChip
                key={ingredient}
                label={ingredient}
                selected={selectedIngredients.includes(ingredient)}
                onPress={() => toggleIngredient(ingredient)}
              />
            ))}
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryTabs}>
          {INGREDIENT_CATEGORIES.map((category) => (
            <Pressable
              key={category.name}
              onPress={() => setActiveCategory(category.name)}
              style={[styles.categoryTab, activeCategory === category.name ? styles.categoryTabActive : null]}>
              <Text
                style={[
                  styles.categoryTabText,
                  activeCategory === category.name ? styles.categoryTabTextActive : null,
                ]}>
                {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.rowWrap}>
          {activeCategoryItems.map((ingredient) => (
            <IngredientChip
              key={ingredient}
              label={ingredient}
              selected={selectedIngredients.includes(ingredient)}
              onPress={() => toggleIngredient(ingredient)}
            />
          ))}
        </View>
      </ScrollView>

      <Pressable
        disabled={selectedIngredients.length === 0}
        onPress={findDrinks}
        style={[
          styles.findButton,
          selectedIngredients.length > 0 ? styles.findButtonActive : styles.findButtonDisabled,
        ]}>
        <Text style={styles.findButtonText}>
          Find Drinks ({selectedIngredients.length} ingredient{selectedIngredients.length === 1 ? '' : 's'})
        </Text>
      </Pressable>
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
    paddingBottom: 120,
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
  searchInput: {
    backgroundColor: '#f3f4f6',
    borderColor: '#e5e7eb',
    borderRadius: 10,
    borderWidth: 1,
    fontSize: 16,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  suggestionsCard: {
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 8,
  },
  suggestionRow: {
    borderBottomColor: '#f3f4f6',
    borderBottomWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  suggestionText: {
    color: '#111827',
    fontSize: 14,
  },
  customSuggestionText: {
    color: '#1d4ed8',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    marginTop: 16,
  },
  sectionLabel: {
    color: '#6b7280',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryTabs: {
    marginTop: 18,
    marginBottom: 10,
  },
  categoryTab: {
    backgroundColor: '#f3f4f6',
    borderRadius: 999,
    marginRight: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryTabActive: {
    backgroundColor: '#111827',
  },
  categoryTabText: {
    color: '#374151',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryTabTextActive: {
    color: '#ffffff',
  },
  findButton: {
    borderRadius: 12,
    bottom: 16,
    left: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    position: 'absolute',
    right: 16,
  },
  findButtonActive: {
    backgroundColor: '#111827',
  },
  findButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  findButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
});
