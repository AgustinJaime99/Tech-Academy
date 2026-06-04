"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  favorites: string[];
  history: string[]; // course ids, most-recent first
  toggleFavorite: (courseId: string) => void;
  isFavorite: (courseId: string) => boolean;
  addToHistory: (courseId: string) => void;
  clearHistory: () => void;
}

const MAX_HISTORY = 12;

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      favorites: [],
      history: [],
      toggleFavorite: (courseId) =>
        set((state) => ({
          favorites: state.favorites.includes(courseId)
            ? state.favorites.filter((id) => id !== courseId)
            : [...state.favorites, courseId],
        })),
      isFavorite: (courseId) => get().favorites.includes(courseId),
      addToHistory: (courseId) =>
        set((state) => ({
          history: [
            courseId,
            ...state.history.filter((id) => id !== courseId),
          ].slice(0, MAX_HISTORY),
        })),
      clearHistory: () => set({ history: [] }),
    }),
    { name: "cf-user-store" },
  ),
);
