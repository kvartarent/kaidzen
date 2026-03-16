import { Stack } from 'expo-router';
import { AppProvider } from '../context/AppContext';
import { COLORS } from '../data/colors';

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.bg },
          headerTintColor: COLORS.text,
          headerTitleStyle: { fontWeight: '600' },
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
          options={{ title: 'Выбери микрошаг', presentation: 'modal' }}
        />
        <Stack.Screen
          name="journal"
          options={{ title: 'Дневник смыслов' }}
        />
      </Stack>
    </AppProvider>
  );
}
