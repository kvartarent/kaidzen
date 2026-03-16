import { Stack } from 'expo-router';
import { AppProvider } from '../context/AppContext';
import { COLORS } from '../data/colors';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.card },
          headerTintColor: COLORS.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: COLORS.bg },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="onboarding"
          options={{ headerShown: false, gestureEnabled: false }}
        />
        <Stack.Screen
          name="microstep"
          options={{ title: 'ВЫБЕРИ ШАГ', presentation: 'modal' }}
        />
        <Stack.Screen
          name="journal"
          options={{ title: 'ПУТЕВОЙ ДНЕВНИК' }}
        />
      </Stack>
    </AppProvider>
  );
}
