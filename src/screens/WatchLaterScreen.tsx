import React from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons'
import MovieCard from '../components/MovieCard'
import { useWatchLaterStore } from '../store/useWatchLaterStore'
import { RootStackParamList } from '../types/navigation'
import { Movie } from '../types/movie'
import { appColors } from '../constants/theme'

type NavigationProp = NativeStackNavigationProp<RootStackParamList>

export default function WatchLaterScreen() {
  const navigation = useNavigation<NavigationProp>()
  const watchLater = useWatchLaterStore((s) => s.watchLater)

  return (
    <FlatList<Movie>
      data={watchLater}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <MovieCard movie={item} onPress={() => navigation.navigate('MovieDetails', { movieId: item.id, movieTitle: item.title })} />
      )}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <Text variant="titleLarge" style={styles.title}>
          Watch Later
        </Text>
      }
      ListEmptyComponent={
        <View style={styles.emptyBox}>
          <MaterialCommunityIcons name="bookmark-outline" size={40} color="#94A3B8" />
          <Text style={styles.emptyText}>Your watch later list is empty.</Text>
          <Text style={styles.emptyHint}>Open any movie and add it to your list.</Text>
        </View>
      }
      showsVerticalScrollIndicator={false}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingTop: 30,
    paddingBottom: 24,
    backgroundColor: appColors.background,
    flexGrow: 1,
  },
  title: {
    marginBottom: 14,
    color: '#0F172A',
    fontWeight: '700',
  },
  emptyBox: {
    marginTop: 60,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
  emptyHint: {
    color: '#64748B',
  },
})
