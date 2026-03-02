import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import IMDbLogo from '../assets/imdb.svg'

type RatingProps = {
  value: number
  size?: 'sm' | 'md'
}

export default function Rating({ value, size = 'md' }: RatingProps) {
  const compact = size === 'sm'

  return (
    <View style={[styles.badge, compact && styles.badgeCompact]}>
      <IMDbLogo width={20} height={20} />
      <Text style={[styles.text, compact && styles.textCompact]}>{value.toFixed(1)}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    backgroundColor: '#FFF7ED',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
  },
  badgeCompact: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    fontWeight: '700',
    color: '#9A3412',
  },
  textCompact: {
    fontSize: 12,
  },
})
