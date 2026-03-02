import React from 'react'
import { Image, ImageResizeMode, ImageStyle, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { getImageUrl } from '../utils/image'

type PosterProps = {
  path: string | null
  height?: number
  resizeMode?: ImageResizeMode
  imageStyle?: StyleProp<ImageStyle>
  containerStyle?: StyleProp<ViewStyle>
}

export default function Poster({ path, height = 220, resizeMode = 'cover', imageStyle, containerStyle }: PosterProps) {
  return (
    <View style={[styles.container, { height }, containerStyle]}>
      <Image source={{ uri: getImageUrl(path) }} style={[styles.image, imageStyle]} resizeMode={resizeMode} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
})
