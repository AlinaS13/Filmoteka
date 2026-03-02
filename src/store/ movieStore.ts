import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createMMKV } from 'react-native-mmkv'
import { Movie } from '../types/movie'

const storage = createMMKV()

const zustandStorage = {
  getItem: (name: string) => {
    const value = storage.getString(name)
    return value ?? null
  },
  setItem: (name: string, value: string) => {
    storage.set(name, value)
  },
  removeItem: (name: string) => {
    storage.remove(name)
  },
}

interface MovieStore {
  watchlist: Movie[]
  watched: Movie[]
  favorites: Movie[]

  addToWatchlist: (movie: Movie) => void
  removeFromWatchlist: (id: number) => void

  addToWatched: (movie: Movie) => void
  removeFromWatched: (id: number) => void

  addToFavorites: (movie: Movie) => void
  removeFromFavorites: (id: number) => void

  isInWatchlist: (id: number) => boolean
  isWatched: (id: number) => boolean
  isFavorite: (id: number) => boolean
}

export const useMovieStore = create<MovieStore>()(
  persist(
    (set, get) => ({
      watchlist: [],
      watched: [],
      favorites: [],

      addToWatchlist: (movie) =>
        set((state) => ({
          watchlist: state.watchlist.find(m => m.id === movie.id)
            ? state.watchlist
            : [...state.watchlist, movie],
        })),

      removeFromWatchlist: (id) =>
        set((state) => ({
          watchlist: state.watchlist.filter(m => m.id !== id),
        })),

      addToWatched: (movie) =>
        set((state) => ({
          watched: state.watched.find(m => m.id === movie.id)
            ? state.watched
            : [...state.watched, movie],
        })),

      removeFromWatched: (id) =>
        set((state) => ({
          watched: state.watched.filter(m => m.id !== id),
        })),

      addToFavorites: (movie) =>
        set((state) => ({
          favorites: state.favorites.find(m => m.id === movie.id)
            ? state.favorites
            : [...state.favorites, movie],
        })),

      removeFromFavorites: (id) =>
        set((state) => ({
          favorites: state.favorites.filter(m => m.id !== id),
        })),

      isInWatchlist: (id) =>
        get().watchlist.some(m => m.id === id),

      isWatched: (id) =>
        get().watched.some(m => m.id === id),

      isFavorite: (id) =>
        get().favorites.some(m => m.id === id),
    }),
    {
      name: 'movie-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
)
