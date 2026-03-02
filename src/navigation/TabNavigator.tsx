import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import MaterialCommunityIcons from '@react-native-vector-icons/material-design-icons'
import HomeScreen from '../screens/HomeScreen'
import SearchScreen from '../screens/SearchScreen'
import WatchLaterScreen from '../screens/WatchLaterScreen'
import WatchedScreen from '../screens/WatchedScreen'
import { TabParamList } from '../types/navigation'
import { appColors } from '../constants/theme'

const Tab = createBottomTabNavigator<TabParamList>()

const sharedOptions = {
  headerShown: false,
  animation: 'shift' as const,
  tabBarActiveTintColor: appColors.primary,
  tabBarInactiveTintColor: '#94A3B8',
  tabBarStyle: {
    height: 68,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  tabBarLabelStyle: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
}

const HomeIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialCommunityIcons name="home-variant-outline" size={size} color={color} />
)

const SearchIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialCommunityIcons name="magnify" size={size} color={color} />
)

const WatchLaterIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialCommunityIcons name="bookmark-outline" size={size} color={color} />
)

const WatchedIcon = ({ color, size }: { color: string; size: number }) => (
  <MaterialCommunityIcons name="eye-check-outline" size={size} color={color} />
)

export default function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={sharedOptions}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Home', tabBarIcon: HomeIcon }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ title: 'Search', tabBarIcon: SearchIcon }} />
      <Tab.Screen
        name="WatchLater"
        component={WatchLaterScreen}
        options={{ title: 'Later', tabBarIcon: WatchLaterIcon }}
      />
      <Tab.Screen name="Watched" component={WatchedScreen} options={{ title: 'Watched', tabBarIcon: WatchedIcon }} />
    </Tab.Navigator>
  )
}
