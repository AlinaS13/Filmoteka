import React from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import { Surface, Text } from 'react-native-paper'
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons'
import { Movie } from '../types/movie'
import Poster from './Poster'
import Rating from './Rating'
import { appColors } from '../constants/theme'

type Props = {
  movie: Movie
  onPress: () => void
  rightSlot?: React.ReactNode
}

export default function MovieCard({ movie, onPress, rightSlot }: Props) {
  return (
    <Pressable style={styles.pressable} onPress={onPress}>
      <Surface style={styles.card} elevation={1}>
        <View style={styles.row}>
          <Poster
            path={movie.poster_path}
            height={170}
            resizeMode="cover"
            containerStyle={styles.posterContainer}
            imageStyle={styles.posterImage}
          />

          <View style={styles.content}>
            <Text variant="titleMedium" numberOfLines={1} style={styles.title}>
              {movie.title}
            </Text>

            <View style={styles.metaRow}>
            <Rating value={movie.vote_average} size="sm" />
              <Text style={styles.dot}>•</Text>
              <Text style={styles.metaText}>{movie.release_date?.slice(0, 4) || 'N/A'}</Text>
            </View>

            <Text numberOfLines={3} style={styles.overview}>
              {movie.overview || 'No description yet.'}
            </Text>

            <View style={styles.footerRow}>
              <View style={styles.detailsPill}>
                <MaterialCommunityIcons name="movie-open-outline" size={16} color={appColors.primary} />
                <Text style={styles.detailsText}>Details</Text>
              </View>
              {rightSlot}
            </View>
          </View>
        </View>
      </Surface>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  pressable: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'stretch',
  },
  posterContainer: {
    width: 112,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
  },
  posterImage: {
    borderRadius: 14,
  },
  content: {
    flex: 1,
    gap: 10,
  },
  title: {
    color: '#0F172A',
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    color: '#94A3B8',
  },
  metaText: {
    color: '#475569',
  },
  overview: {
    color: '#475569',
    lineHeight: 20,
  },
  footerRow: {
    marginTop: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#ECFEFF',
  },
  detailsText: {
    color: appColors.primary,
    fontWeight: '600',
  },
})
