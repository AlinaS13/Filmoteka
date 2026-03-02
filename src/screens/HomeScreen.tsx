import React, { useMemo, useState } from 'react'
import { ActivityIndicator, FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from '../types/navigation'
import { useMoviesByCategory } from '../hooks/useMovies'
import { MovieCategory } from '../api/movies.api'
import { Movie } from '../types/movie'
import MovieCard from '../components/MovieCard'
import { appColors } from '../constants/theme'
import MoviePulseLogo from '../assets/moviepulse-logo.svg'
import PulseHearth from '../assets/pulse-heart.svg'

type NavigationProp = NativeStackNavigationProp<RootStackParamList>

const HEADER_GRADIENT = ['#ECFEFF', '#E2E8F0']

const HOME_TABS: Array<{ key: MovieCategory; label: string; title: string }> = [
  { key: 'now_playing', label: 'Now Playing', title: 'Now Playing' },
  { key: 'popular', label: 'Popular', title: 'Popular' },
  { key: 'top_rated', label: 'Top Rated', title: 'Top Rated' },
  { key: 'upcoming', label: 'Upcoming', title: 'Upcoming' },
]

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>()
  const [activeTab, setActiveTab] = useState<MovieCategory>('now_playing')
  const { data = [], isLoading, isError, refetch, isFetching } = useMoviesByCategory(activeTab)

  const activeTabMeta = useMemo(
    () => HOME_TABS.find((tab) => tab.key === activeTab) ?? HOME_TABS[0],
    [activeTab],
  )

  const openMovie = (movieId: number, movieTitle: string) => {
    navigation.navigate('MovieDetails', { movieId, movieTitle })
  }

  const showCategoryLoader = isLoading && data.length === 0
  const showCategoryError = isError && data.length === 0

  const renderHeader = () => (
    <View style={styles.heroWrap}>
      <View style={styles.heroCard}>
        <View style={styles.logoRow}>
          <MoviePulseLogo width={68} height={68} />
          <View style={styles.logoTextWrap}>
            <Text style={styles.brandTitle}>MoviePulse</Text>
           <View style={styles.brandSubtitle}>
            <Text>Cinema Rhythm </Text>
            <PulseHearth width={20} height={20} />
            <Text> Every Day</Text>
           </View>
          </View>
        </View>
        <Text style={styles.heroSubtitle}>
          Switch tabs to browse different movie categories in one place.
        </Text>

        <View style={styles.heroStatsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>20</Text>
            <Text style={styles.statLabel}>Movies</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{activeTabMeta.title}</Text>
            <Text style={styles.statLabel}>Category</Text>
          </View>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
        {HOME_TABS.map((tab) => {
          const isActive = tab.key === activeTab

          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
            >
              <Text style={[styles.tabButtonText, isActive && styles.tabButtonTextActive]}>{tab.label}</Text>
            </Pressable>
          )
        })}
      </ScrollView>
    </View>
  )

  return (
    <FlatList<Movie>
      data={showCategoryLoader || showCategoryError ? [] : data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <MovieCard movie={item} onPress={() => openMovie(item.id, item.title)} />}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={
        showCategoryLoader ? (
          <View style={styles.categoryStateWrap}>
            <ActivityIndicator size="large" color={appColors.primary} />
          </View>
        ) : showCategoryError ? (
          <View style={styles.categoryStateWrap}>
            <Text variant="titleMedium">Failed to load this category</Text>
            <Text onPress={() => refetch()} style={styles.retryText}>
              Tap to retry
            </Text>
          </View>
        ) : null
      }
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isFetching && !showCategoryLoader} onRefresh={refetch} tintColor={appColors.primary} />}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    backgroundColor: appColors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: appColors.background,
  },
  retryText: {
    marginTop: 10,
    color: appColors.primary,
    fontWeight: '600',
  },
  categoryStateWrap: {
    paddingTop: 36,
    alignItems: 'center',
  },
  heroWrap: {
    paddingTop: 14,
    paddingBottom: 16,
  },
  heroCard: {
    backgroundColor: HEADER_GRADIENT[0],
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#CCFBF1',
    marginBottom: 16,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  logoTextWrap: {
    flex: 1,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  brandSubtitle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    color: '#475569',
    fontWeight: '600',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#0F766E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 10,
  },
  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  heroTitle: {
    color: '#0F172A',
    fontWeight: '700',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: '#334155',
    lineHeight: 21,
  },
  heroStatsRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 12,
  },
  statDivider: {
    width: 1,
    height: 26,
    backgroundColor: '#E2E8F0',
  },
  tabsRow: {
    gap: 10,
    paddingBottom: 10,
  },
  tabButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  tabButtonActive: {
    backgroundColor: appColors.primary,
    borderColor: appColors.primary,
  },
  tabButtonText: {
    color: '#334155',
    fontWeight: '600',
  },
  tabButtonTextActive: {
    color: '#FFFFFF',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    color: '#0F172A',
    fontWeight: '700',
  },
})
