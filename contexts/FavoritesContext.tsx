import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'mixmentor:favorites-state:v1';

export interface Collection {
  id: string;
  name: string;
  drinkIds: string[];
}

interface PersistedState {
  favorites: string[];
  collections: Collection[];
}

interface FavoritesState extends PersistedState {
  hydrated: boolean;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  createCollection: (name: string) => void;
  addToCollection: (collectionId: string, drinkId: string) => void;
  removeFromCollection: (collectionId: string, drinkId: string) => void;
}

const DEFAULT_COLLECTIONS: Collection[] = [
  { id: 'date-night', name: 'Date Night', drinkIds: [] },
  { id: 'party', name: 'Party Drinks', drinkIds: [] },
  { id: 'summer', name: 'Summer Favorites', drinkIds: [] },
];

const FavoritesContext = createContext<FavoritesState | null>(null);

export function useFavorites(): FavoritesState {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return ctx;
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [collections, setCollections] = useState<Collection[]>(DEFAULT_COLLECTIONS);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw || !active) {
          return;
        }

        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (Array.isArray(parsed.favorites)) {
          setFavorites(parsed.favorites.filter((item): item is string => typeof item === 'string'));
        }

        if (Array.isArray(parsed.collections)) {
          setCollections(
            parsed.collections
              .filter((item): item is Collection => {
                return (
                  Boolean(item) &&
                  typeof item.id === 'string' &&
                  typeof item.name === 'string' &&
                  Array.isArray(item.drinkIds)
                );
              })
              .map((item) => ({
                ...item,
                drinkIds: item.drinkIds.filter((drinkId): drinkId is string => typeof drinkId === 'string'),
              }))
          );
        }
      } catch {
        // Fall back to defaults when persistence data is invalid.
      } finally {
        if (active) {
          setHydrated(true);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const payload: PersistedState = { favorites, collections };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {
      // Ignore write failures to keep app usable in low-storage conditions.
    });
  }, [favorites, collections, hydrated]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]));
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const createCollection = useCallback((name: string) => {
    setCollections((prev) => [
      ...prev,
      {
        id: `${Date.now()}`,
        name,
        drinkIds: [],
      },
    ]);
  }, []);

  const addToCollection = useCallback((collectionId: string, drinkId: string) => {
    setCollections((prev) =>
      prev.map((collection) =>
        collection.id === collectionId && !collection.drinkIds.includes(drinkId)
          ? { ...collection, drinkIds: [...collection.drinkIds, drinkId] }
          : collection
      )
    );
  }, []);

  const removeFromCollection = useCallback((collectionId: string, drinkId: string) => {
    setCollections((prev) =>
      prev.map((collection) =>
        collection.id === collectionId
          ? {
              ...collection,
              drinkIds: collection.drinkIds.filter((id) => id !== drinkId),
            }
          : collection
      )
    );
  }, []);

  const value = useMemo(
    () => ({
      hydrated,
      favorites,
      collections,
      toggleFavorite,
      isFavorite,
      createCollection,
      addToCollection,
      removeFromCollection,
    }),
    [hydrated, favorites, collections, toggleFavorite, isFavorite, createCollection, addToCollection, removeFromCollection]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
