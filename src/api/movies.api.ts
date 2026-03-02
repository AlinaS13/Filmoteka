import { apiClient } from './client'
import { MovieResponse, Movie, MovieCast, MovieVideosResponse, MovieVideo } from '../types/movie'

export type MovieCategory = 'now_playing' | 'popular' | 'top_rated' | 'upcoming'

const CATEGORY_ENDPOINT: Record<MovieCategory, string> = {
  now_playing: '/movie/now_playing',
  popular: '/movie/popular',
  top_rated: '/movie/top_rated',
  upcoming: '/movie/upcoming',
}

export const getMoviesByCategory = async (category: MovieCategory): Promise<Movie[]> => {
  const { data } = await apiClient.get<MovieResponse>(CATEGORY_ENDPOINT[category])
  return data.results
}

export const getPopularMovies = async (): Promise<Movie[]> => {
  const { data } = await apiClient.get<MovieResponse>('/movie/popular')
  return data.results
}

export const getMovieDetails = async (id: number): Promise<Movie> => {
  const { data } = await apiClient.get<Movie>(`/movie/${id}`)
  return data
}

export const getMovieVideos = async (id: number): Promise<MovieVideo[]> => {
  const { data } = await apiClient.get<MovieVideosResponse>(`/movie/${id}/videos`)
  return data.results
}

export const searchMovies = async (query: string): Promise<Movie[]> => {
  const { data } = await apiClient.get<MovieResponse>('/search/movie', {
    params: { query },
  })
  return data.results
}

export const getTrendingMovies = async (): Promise<Movie[]> => {
  const { data } = await apiClient.get<MovieResponse>('/trending/movie/week')
  return data.results
}
export const getCredits = async (id: number): Promise<MovieCast> => {
  const { data } = await apiClient.get(`/movie/${id}/credits`)
  return data
}

export const getSimilarMovies = async (id: number): Promise<Movie[]> => {
  const { data } = await apiClient.get<MovieResponse>(`/movie/${id}/similar`)
  return data.results
}