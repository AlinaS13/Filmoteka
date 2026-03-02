import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createMMKV } from 'react-native-mmkv'
import { Movie } from '../types/movie'

const storage = createMMKV({ id: 'filmoteka-watch-later' })

const zustandStorage = {
  getItem: (name: string) => storage.getString(name) ?? null,
  setItem: (name: string, value: string) => storage.set(name, value),
  removeItem: (name: string) => storage.remove(name),
}

type WatchLaterState = {
  watchLater: Movie[]
  addToWatchLater: (movie: Movie) => void
  removeFromWatchLater: (movieId: number) => void
  isInWatchLater: (movieId: number) => boolean
}

export const useWatchLaterStore = create<WatchLaterState>()(
  persist(
    (set, get) => ({
      watchLater: [],
      addToWatchLater: (movie) =>
        set((state) => ({
          watchLater: state.watchLater.some((m) => m.id === movie.id)
            ? state.watchLater
            : [movie, ...state.watchLater],
        })),
      removeFromWatchLater: (movieId) =>
        set((state) => ({
          watchLater: state.watchLater.filter((movie) => movie.id !== movieId),
        })),
      isInWatchLater: (movieId) => get().watchLater.some((movie) => movie.id === movieId),
    }),
    {
      name: 'watch-later-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
)
