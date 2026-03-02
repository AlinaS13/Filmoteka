import { MD3LightTheme } from 'react-native-paper'
import { DefaultTheme as NavigationDefaultTheme } from '@react-navigation/native'

export const appColors = {
  primary: '#0F766E',
  secondary: '#F59E0B',
  accent: '#0EA5E9',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  muted: '#64748B',
  border: '#E2E8F0',
  success: '#16A34A',
  danger: '#DC2626',
}

export const appTheme = {
  ...MD3LightTheme,
  roundness: 16,
  colors: {
    ...MD3LightTheme.colors,
    primary: appColors.primary,
    secondary: appColors.secondary,
    background: appColors.background,
    surface: appColors.surface,
    onSurface: appColors.text,
    onBackground: appColors.text,
    outline: appColors.border,
  },
}

export const navigationTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    primary: appColors.primary,
    background: appColors.background,
    card: appColors.surface,
    text: appColors.text,
    border: appColors.border,
    notification: appColors.secondary,
  },
}

export const appSpacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
}

export const appRadius = {
  sm: 10,
  md: 16,
  lg: 22,
}
