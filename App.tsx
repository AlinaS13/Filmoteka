import React from 'react'
import { StyleSheet } from 'react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider as PaperProvider } from 'react-native-paper'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { RootNavigator } from './src/navigation/RootNavigator'
import { appTheme } from './src/constants/theme'

const queryClient = new QueryClient()
const renderPaperIcon = ({
  name,
  color,
  size,
  testID,
}: {
  name: unknown
  color?: string
  size: number
  testID?: string
}) => (
  <MaterialDesignIcons name={String(name) as any} color={color} size={size} testID={testID} />
)

const paperSettings = { icon: renderPaperIcon }

export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <PaperProvider theme={appTheme} settings={paperSettings}>
            <RootNavigator />
          </PaperProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  root: { flex: 1 },
})
