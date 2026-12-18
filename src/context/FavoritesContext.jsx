import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const FavoritesContext = createContext(null);
const FAVORITES_KEY = 'mg_realty_saved_properties';

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // ignore storage errors
    }
  }, [favoriteIds]);

  const isFavorite = useCallback((propertyId) => favoriteIds.includes(propertyId), [favoriteIds]);

  const toggleFavorite = useCallback((propertyId) => {
    let added = false;
    setFavoriteIds((prev) => {
      if (prev.includes(propertyId)) {
        added = false;
        return prev.filter((id) => id !== propertyId);
      }
      added = true;
      return [...prev, propertyId];
    });
    return added;
  }, []);

  return (
    <FavoritesContext.Provider value={{ favoriteIds, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
