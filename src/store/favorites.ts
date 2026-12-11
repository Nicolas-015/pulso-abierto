import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
type FavoritesState = { favoriteIds: string[]; toggleFavorite: (id: string) => void };
export const useFavoritesStore = create<FavoritesState>()(persist((set) => ({
  favoriteIds: [],
  toggleFavorite: (id) => set((state) => ({ favoriteIds: state.favoriteIds.includes(id) ? state.favoriteIds.filter((item) => item !== id) : [...state.favoriteIds, id] })),
}), { name: 'pulso-abierto-favorites', storage: createJSONStorage(() => localStorage), partialize: (state) => ({ favoriteIds: state.favoriteIds }) }));
