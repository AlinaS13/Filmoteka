import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createMMKV } from 'react-native-mmkv'
import { Movie } from '../types/movie'

const storage = createMMKV({ id: 'filmoteka-watched' })

const zustandStorage = {
  getItem: (name: string) => storage.getString(name) ?? null,
  setItem: (name: string, value: string) => storage.set(name, value),
  removeItem: (name: string) => storage.remove(name),
}

type MoviesState = {
  watched: Movie[]
  addToWatched: (movie: Movie) => void
  removeFromWatched: (movieId: number) => void
  isWatched: (movieId: number) => boolean
}

export const useMoviesStore = create<MoviesState>()(
  persist(
    (set, get) => ({
      watched: [],
      addToWatched: (movie) =>
        set((state) => ({
          watched: state.watched.some((m) => m.id === movie.id)
            ? state.watched
            : [movie, ...state.watched],
        })),
      removeFromWatched: (movieId) =>
        set((state) => ({
          watched: state.watched.filter((movie) => movie.id !== movieId),
        })),
      isWatched: (movieId) => get().watched.some((movie) => movie.id === movieId),
    }),
    {
      name: 'watched-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
)
