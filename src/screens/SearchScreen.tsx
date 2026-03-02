import React, { useMemo, useState } from 'react'
import { ActivityIndicator, FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons'
import MovieCard from '../components/MovieCard'
import { useMovieSearch } from '../hooks/useMovies'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { RootStackParamList } from '../types/navigation'
import { Movie } from '../types/movie'
import { appColors } from '../constants/theme'

type NavigationProp = NativeStackNavigationProp<RootStackParamList>

export default function SearchScreen() {
  const [query, setQuery] = useState('')
  const navigation = useNavigation<NavigationProp>()

  const debouncedQuery = useDebouncedValue(query, 450)
  const normalized = debouncedQuery.trim()

  const { data = [], isLoading, isFetching, isError, refetch } = useMovieSearch(normalized)

  const shouldShowHint = normalized.length < 2

  const emptyText = useMemo(() => {
    if (shouldShowHint) {
      return 'Type at least 2 characters to search movies.'
    }
    return 'No movies found. Try another title.'
  }, [shouldShowHint])

  return (
    <View style={styles.container}>
        <Text style={styles.searchTitle}>Search Movies</Text>
      <View style={styles.searchBar}>
        <MaterialCommunityIcons name="magnify" size={20} color={appColors.muted} />
        <TextInput
          style={styles.input}
          placeholder="Search by title..."
          placeholderTextColor="#94A3B8"
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />

        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <MaterialCommunityIcons name="close-circle" size={20} color="#94A3B8" />
          </Pressable>
        ) : null}

        {isFetching ? <ActivityIndicator size="small" color={appColors.primary} /> : null}
      </View>

      {isError ? (
        <View style={styles.emptyBlock}>
          <MaterialCommunityIcons name="alert-circle-outline" size={36} color="#F97316" />
          <Text style={styles.emptyText}>Search failed. Check connection and try again.</Text>
          <Text onPress={() => refetch()} style={styles.retryText}>
            Retry
          </Text>
        </View>
      ) : isLoading && normalized.length > 1 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={appColors.primary} />
        </View>
      ) : (
        <FlatList<Movie>
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate('MovieDetails', { movieId: item.id, movieTitle: item.title })}
            />
          )}
          ListHeaderComponent={
            <Text variant="titleLarge" style={styles.headerTitle}>
              {normalized.length > 1 ? `Search Results (${data.length})` : ''}
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.emptyBlock}>
              <MaterialCommunityIcons name="movie-search-outline" size={36} color="#94A3B8" />
              <Text style={styles.emptyText}>{emptyText}</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.background,
    paddingHorizontal: 16,
    paddingTop:30,
  },
searchTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 18,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    color: '#0F172A',
    paddingVertical: 12,
  },
  headerTitle: {
    marginTop: 18,
    marginBottom: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyBlock: {
    marginTop: 40,
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
  },
  retryText: {
    marginTop: 4,
    color: appColors.primary,
    fontWeight: '700',
  },
})
