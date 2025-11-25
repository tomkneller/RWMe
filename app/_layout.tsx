import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useContext, useEffect } from 'react';
import 'react-native-reanimated';
import { AuthProvider, AuthContext } from './AuthContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { View } from 'react-native';
import { UnitProvider } from '../contexts/UnitContext';
import { ThemedText } from '../components/ThemedText';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const { isLoading, isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    const initNav = async () => {
      try {
        if (!isLoading && !isAuthenticated) {
          console.log('Not authenticated, redirecting to login');
          await router.replace('/login');
        }
      } catch (error) {
        console.error('Navigation error:', error);
      }
    };

    initNav();
  }, [isLoading, isAuthenticated]);

  // Show loading state
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ThemedText>Loading...</ThemedText>
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        // Authenticated stack
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      ) : (
        // Auth stack
        <>
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)/createaccount" options={{ headerShown: false }} />
        </>
      )}
      <Stack.Screen name="+not-found" options={{ title: 'Oops!' }} />
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync()
        .catch(error => console.error('Error hiding splash screen:', error));
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <UnitProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AuthProvider>
          <RootLayoutNav />
          <StatusBar style="auto" />
        </AuthProvider>
      </ThemeProvider>
    </UnitProvider>
  );
}

