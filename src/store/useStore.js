import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persist, createJSONStorage } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      favorites: [],
      wishlist: [],
      theme: "dark",

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        })),

      addFavorite: (movie) =>
        set((state) => {
          const isAlreadyFav = state.favorites.some((m) => m.id === movie.id);
          if (isAlreadyFav) return state;
          return { favorites: [...state.favorites, movie] };
        }),

      addToWishlist: (movie) =>
        set((state) => {
          const isAlreadyInWishlist = state.wishlist.some(
            (m) => m.id === movie.id,
          );
          if (isAlreadyInWishlist) return state;
          return { wishlist: [...state.wishlist, movie] };
        }),

      removeFromWishlist: (movieId) =>
        set((state) => ({
          wishlist: state.wishlist.filter((m) => m.id !== movieId),
        })),
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
