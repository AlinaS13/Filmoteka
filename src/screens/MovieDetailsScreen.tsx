import React from 'react'
import { ActivityIndicator, Linking, Pressable, StyleSheet, View } from 'react-native'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { Button, Chip, Text } from 'react-native-paper'
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons'
import { WebView } from 'react-native-webview'
import Animated, {
  Extrapolation,
  FadeInDown,
  interpolate,
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { RootStackParamList } from '../types/navigation'
import { MovieVideo } from '../types/movie'
import Rating from '../components/Rating'
import { useMovieDetails, useMovieVideos } from '../hooks/useMovies'
import { useWatchLaterStore } from '../store/useWatchLaterStore'
import { useMoviesStore } from '../store/useMoviesStore'
import { appColors } from '../constants/theme'
import { getImageUrl } from '../utils/image'
import ActorCard from '../components/ActorCard'
import SimilarFilmList from '../components/SimilarFifmList'

type DetailsRoute = RouteProp<RootStackParamList, 'MovieDetails'>
type NavigationProp = NativeStackNavigationProp<RootStackParamList>

const HERO_MAX_HEIGHT = 280
const HERO_MIN_HEIGHT = 104
const HERO_COLLAPSE_RANGE = HERO_MAX_HEIGHT - HERO_MIN_HEIGHT
const PLAYER_IDENTITY = 'https://filmoteka.app'

const getVideoExternalUrl = (video: MovieVideo) => {
  if (video.site === 'YouTube') {
    return `https://www.youtube.com/watch?v=${video.key}`
  }

  if (video.site === 'Vimeo') {
    return `https://vimeo.com/${video.key}`
  }

  return null
}

const getVideoEmbedUrl = (video: MovieVideo) => {
  if (video.site === 'YouTube') {
    return `https://www.youtube.com/embed/${video.key}?playsinline=1&autoplay=0&controls=1&modestbranding=1&rel=0&origin=${encodeURIComponent(
      PLAYER_IDENTITY,
    )}&widget_referrer=${encodeURIComponent(PLAYER_IDENTITY)}`
  }

  if (video.site === 'Vimeo') {
    return `https://player.vimeo.com/video/${video.key}`
  }

  return null
}

export default function MovieDetailsScreen() {
  const route = useRoute<DetailsRoute>()
  const navigation = useNavigation<NavigationProp>()
  const insets = useSafeAreaInsets()
  const { movieId, movieTitle } = route.params

  const scrollY = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y
  })

  const headerContainerStyle = useAnimatedStyle(() => {
    const progress = interpolate(scrollY.value, [10, 120], [0, 1], Extrapolation.CLAMP)

    return {
      backgroundColor: interpolateColor(progress, [0, 1], ['rgba(255,255,255,0.12)', 'rgba(255,255,255,0.96)']),
      borderColor: interpolateColor(progress, [0, 1], ['rgba(226,232,240,0)', 'rgba(226,232,240,1)']),
      shadowOpacity: progress * 0.09,
    }
  })

  const headerTitleStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollY.value, [78, 160], [0, 1], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, [78, 160], [7, 0], Extrapolation.CLAMP),
        },
      ],
    }
  })

  const heroContainerStyle = useAnimatedStyle(() => {
    return {
      height: interpolate(scrollY.value, [0, HERO_COLLAPSE_RANGE], [HERO_MAX_HEIGHT, HERO_MIN_HEIGHT], Extrapolation.CLAMP),
      borderRadius: interpolate(scrollY.value, [0, HERO_COLLAPSE_RANGE], [24, 14], Extrapolation.CLAMP),
    }
  })

  const heroImageStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(scrollY.value, [-120, 0, HERO_COLLAPSE_RANGE], [-34, 0, -58], Extrapolation.CLAMP),
        },
        {
          scale: interpolate(scrollY.value, [-120, 0], [1.16, 1], Extrapolation.CLAMP),
        },
      ],
    }
  })

  const heroOverlayStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollY.value, [0, HERO_COLLAPSE_RANGE], [0.24, 0.5], Extrapolation.CLAMP),
    }
  })

  const heroTextStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(scrollY.value, [0, 90], [1, 0], Extrapolation.CLAMP),
      transform: [
        {
          translateY: interpolate(scrollY.value, [0, 90], [0, -12], Extrapolation.CLAMP),
        },
      ],
    }
  })

  const { data: movie, isLoading, isError, refetch } = useMovieDetails(movieId)
  const {
    data: videos = [],
    isLoading: isVideosLoading,
    isError: isVideosError,
    refetch: refetchVideos,
  } = useMovieVideos(movieId)

  const addToWatchLater = useWatchLaterStore((s) => s.addToWatchLater)
  const removeFromWatchLater = useWatchLaterStore((s) => s.removeFromWatchLater)
  const inWatchLater = useWatchLaterStore((s) => s.watchLater.some((item) => item.id === movieId))

  const addToWatched = useMoviesStore((s) => s.addToWatched)
  const removeFromWatched = useMoviesStore((s) => s.removeFromWatched)
  const alreadyWatched = useMoviesStore((s) => s.watched.some((item) => item.id === movieId))

  const officialTrailer =
    videos.find((video) => video.site === 'YouTube' && video.type === 'Trailer' && video.official && Boolean(video.key)) ??
    videos.find((video) => video.site === 'YouTube' && video.type === 'Trailer' && Boolean(video.key)) ??
    videos.find((video) => (video.site === 'YouTube' || video.site === 'Vimeo') && video.type === 'Trailer' && Boolean(video.key)) ??
    null

  const trailerEmbedUrl = officialTrailer ? getVideoEmbedUrl(officialTrailer) : null
  const trailerWebViewSource =
    trailerEmbedUrl && officialTrailer
      ? officialTrailer.site === 'YouTube'
        ? { uri: trailerEmbedUrl, headers: { Referer: PLAYER_IDENTITY } }
        : { uri: trailerEmbedUrl }
      : null

  const handleVideoPress = (video: MovieVideo) => {
    const videoUrl = getVideoExternalUrl(video)
    if (!videoUrl) {
      return
    }

    Linking.openURL(videoUrl).catch(() => undefined)
  }

  const title = movie?.title ?? movieTitle ?? 'Movie details'

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={appColors.primary} />
      </View>
    )
  }

  if (isError || !movie) {
    return (
      <View style={styles.center}>
        <Text variant="titleMedium">Could not load movie details.</Text>
        <Text style={styles.retryText} onPress={() => refetch()}>
          Try again
        </Text>
      </View>
    )
  }

  const heroImage = getImageUrl(movie.backdrop_path ?? movie.poster_path)
  return (
    <View style={styles.screen}>
      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 10 }]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(320)} style={[styles.heroWrap, heroContainerStyle]}>
          <Animated.Image source={{ uri: heroImage }} style={[styles.heroImage, heroImageStyle]} resizeMode="cover" />
          <Animated.View style={[styles.heroOverlay, heroOverlayStyle]} />

          <Animated.View style={[styles.heroInfo, heroTextStyle]}>
            <Text style={styles.heroKicker}>FEATURE PICK</Text>
            <Text numberOfLines={2} style={styles.heroTitle}>
              {movie.title}
            </Text>
            <View style={styles.heroMetaRow}>
              <Rating value={movie.vote_average} />
              <Chip compact style={styles.heroChip}>
                {movie.release_date?.slice(0, 4) || 'N/A'}
              </Chip>
            </View>
          </Animated.View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(80).duration(360)} style={styles.infoBlock}>
          <Text variant="headlineSmall" style={styles.title}>
            {movie.title}
          </Text>

          <View style={styles.metaRow}>
            <Rating value={movie.vote_average} />
            <Chip icon="calendar-month" style={styles.chip}>
              {movie.release_date?.slice(0, 4) || 'N/A'}
            </Chip>
            {movie.runtime ? (
              <Chip icon="clock-outline" style={styles.chip}>
                {movie.runtime} min
              </Chip>
            ) : null}
          </View>

          {movie.genres?.length ? (
            <View style={styles.genresRow}>
              {movie.genres.slice(0, 4).map((genre) => (
                <Chip key={genre.id} compact style={styles.genreChip}>
                  {genre.name}
                </Chip>
              ))}
            </View>
          ) : null}

          <Text style={styles.overview}>{movie.overview || 'No overview available.'}</Text>

          <View style={styles.noteRow}>
            <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color={appColors.secondary} />
            <Text style={styles.noteText}>Save films for later and track watched titles in dedicated tabs.</Text>
          </View>
          <View style={styles.actionsRow}>
            <Button
              mode={inWatchLater ? 'contained-tonal' : 'contained'}
              icon={inWatchLater ? 'bookmark-remove-outline' : 'bookmark-plus-outline'}
              onPress={() => (inWatchLater ? removeFromWatchLater(movie.id) : addToWatchLater(movie))}
              style={styles.actionBtn}
            >
              {inWatchLater ? 'Remove Later' : 'Watch Later'}
            </Button>

            <Button
              mode={alreadyWatched ? 'contained-tonal' : 'outlined'}
              icon={alreadyWatched ? 'check-circle-outline' : 'eye-check-outline'}
              onPress={() => (alreadyWatched ? removeFromWatched(movie.id) : addToWatched(movie))}
              style={styles.actionBtn}
            >
              {alreadyWatched ? 'Unmark Watched' : 'Mark Watched'}
            </Button>
          </View>

          <View style={styles.videoSection}>
            <Text variant="titleLarge" style={styles.videoTitle}>
              Trailer
            </Text>

            {isVideosLoading ? (
              <View style={styles.videoLoaderWrap}>
                <ActivityIndicator size="small" color={appColors.primary} />
              </View>
            ) : isVideosError ? (
              <View style={styles.videoErrorWrap}>
                <Text style={styles.videoErrorText}>Could not load videos.</Text>
                <Text style={styles.videoRetryText} onPress={() => refetchVideos()}>
                  Retry
                </Text>
              </View>
            ) : trailerWebViewSource && officialTrailer ? (
              <View style={styles.videoPlayerWrap}>
                <View style={styles.videoPlayer}>
                  <WebView
                    source={trailerWebViewSource}
                    scrollEnabled={false}
                    allowsFullscreenVideo
                    javaScriptEnabled
                    domStorageEnabled
                  />
                </View>
                <Text numberOfLines={1} style={styles.videoName}>
                  {officialTrailer.name}
                </Text>
                <Pressable style={styles.videoOpenBtn} onPress={() => handleVideoPress(officialTrailer)}>
                  <MaterialCommunityIcons name="open-in-new" size={16} color={appColors.primary} />
                  <Text style={styles.videoOpenBtnText}>Open in YouTube</Text>
                </Pressable>
              </View>
            ) : (
              <Text style={styles.videoEmptyText}>Official trailer not available for this movie.</Text>
            )}
          </View>

          <ActorCard />

          <SimilarFilmList />
        </Animated.View>
      </Animated.ScrollView>

      <View pointerEvents="box-none" style={[styles.headerOverlayContainer, { paddingTop: insets.top + 8 }]}> 
        <Animated.View style={[styles.headerRow, headerContainerStyle]}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
            <MaterialCommunityIcons name="arrow-left" size={20} color="#0F172A" />
          </Pressable>

          <Animated.View style={[styles.headerTitleWrap, headerTitleStyle]}>
            <Text numberOfLines={1} style={styles.headerTitle}>
              {title}
            </Text>
            <Text style={styles.headerSubtitle}>Movie Details</Text>
          </Animated.View>

          <View style={styles.headerRightBadge}>
            <MaterialCommunityIcons name="movie-open-star" size={16} color="#0F766E" />
          </View>
        </Animated.View>
        </View>
      </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: appColors.background,
  },
  headerOverlayContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#020617',
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 0,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
  },
  headerTitleWrap: {
    flex: 1,
  },
  headerTitle: {
    color: '#0F172A',
    fontWeight: '700',
    fontSize: 14,
  },
  headerSubtitle: {
    color: '#64748B',
    fontSize: 11,
  },
  headerRightBadge: {
    width: 34,
    height: 34,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ECFEFF',
    borderWidth: 1,
    borderColor: '#A5F3FC',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  heroWrap: {
    marginTop: 2,
    overflow: 'hidden',
    backgroundColor: '#CBD5E1',
    marginBottom: 10,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#020617',
  },
  heroInfo: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    gap: 8,
  },
  heroKicker: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(15,118,110,0.92)',
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '800',
  },
  heroMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroChip: {
    backgroundColor: 'rgba(255,255,255,0.88)',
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
  infoBlock: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
  title: {
    color: '#0F172A',
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    backgroundColor: '#F1F5F9',
  },
  genresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genreChip: {
    backgroundColor: '#ECFEFF',
  },
  overview: {
    color: '#334155',
    lineHeight: 22,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,  
  },
  actionBtn: {
    borderRadius: 999,
    width: "45%",


  },
  noteRow: {
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    padding: 10,
  },
  noteText: {
    flex: 1,
    color: '#9A3412',
  },
  videoSection: {
    marginTop: 6,
    gap: 10,
  },
  videoTitle: {
    color: '#0F172A',
    fontWeight: '700',
  },
  videoLoaderWrap: {
    paddingVertical: 8,
    alignItems: 'flex-start',
  },
  videoErrorWrap: {
    gap: 4,
  },
  videoErrorText: {
    color: '#B91C1C',
  },
  videoRetryText: {
    color: appColors.primary,
    fontWeight: '600',
  },
  videoPlayerWrap: {
    gap: 8,
  },
  videoPlayer: {
    height: 210,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#020617',
  },
  videoName: {
    color: '#0F172A',
    fontWeight: '600',
  },
  videoMeta: {
    color: '#64748B',
    fontSize: 12,
  },
  videoOpenBtn: {
    marginTop: 2,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    borderRadius: 999,
    backgroundColor: '#F0F9FF',
  },
  videoOpenBtnText: {
    color: appColors.primary,
    fontWeight: '600',
  },
  videoEmptyText: {
    color: '#64748B',
  },
})
