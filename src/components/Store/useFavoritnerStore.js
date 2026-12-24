import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoritnerStore = create(
  persist(
    (set, get) => ({
      favoritner: [],

      avelacnelKamJanjel: (apranq) => {
        const arka = get().favoritner.some((item) => item.id === apranq.id);
        if (arka) {
          set({
            favoritner: get().favoritner.filter((item) => item.id !== apranq.id),
          });
        } else {
          set({
            favoritner: [...get().favoritner, apranq],
          });
        }
      },

      maqrելFavoritner: () => set({ favoritner: [] }),
    }),
    {
      name: 'list-am-favoritner',
    }
  )
);