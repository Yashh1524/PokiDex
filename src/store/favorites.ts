import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoriteStore {
    favorites: string[]; // Store pokemon names
    addFavorite: (name: string) => void;
    removeFavorite: (name: string) => void;
    isFavorite: (name: string) => boolean;
}

export const useFavoriteStore = create<FavoriteStore>()(
    persist(
        (set, get) => ({
            favorites: [],
            addFavorite: (name) =>
                set((state) => ({ favorites: [...state.favorites, name] })),
            removeFavorite: (name) =>
                set((state) => ({
                    favorites: state.favorites.filter((fav) => fav !== name),
                })),
            isFavorite: (name) => get().favorites.includes(name),
        }),
        {
            name: "pokemon-favorites",
        }
    )
);
