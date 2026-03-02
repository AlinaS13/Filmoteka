import { keepPreviousData, useQuery } from '@tanstack/react-query'
import {
  getCredits,
  getMovieDetails,
  getMoviesByCategory,
  getMovieVideos,
  getSimilarMovies,
  getTrendingMovies,
  MovieCategory,
  searchMovies,
} from '../api/movies.api'

export function useTrendingMovies() {
  return useQuery({
    queryKey: ['trendingMovies'],
    queryFn: getTrendingMovies,
    staleTime: 1000 * 60 * 10,
  })
}

export function useMoviesByCategory(category: MovieCategory) {
  return useQuery({
    queryKey: ['moviesByCategory', category],
    queryFn: () => getMoviesByCategory(category),
    staleTime: 1000 * 60 * 10,
  })
}

export function useMovieDetails(movieId: number) {
  return useQuery({
    queryKey: ['movieDetails', movieId],
    queryFn: () => getMovieDetails(movieId),
    enabled: Boolean(movieId),
  })
}

export function useMovieVideos(movieId: number) {
  return useQuery({
    queryKey: ['movieVideos', movieId],
    queryFn: () => getMovieVideos(movieId),
    enabled: Boolean(movieId),
  })
}

export function useMovieSearch(query: string) {
  const normalized = query.trim()

  return useQuery({
    queryKey: ['movieSearch', normalized],
    queryFn: () => searchMovies(normalized),
    enabled: normalized.length > 1,
    placeholderData: keepPreviousData,
  })
}

export function useMovieCredits(movieId: number) {
  return useQuery({
    queryKey: ['movieCredits', movieId],
    queryFn: () => getCredits(movieId),
    enabled: Boolean(movieId),
  })
}

export function useSimilarMovies(movieId: number) {
  return useQuery({
    queryKey: ['similarMovies', movieId],
    queryFn: () => getSimilarMovies(movieId),
    enabled: Boolean(movieId),
  })
}