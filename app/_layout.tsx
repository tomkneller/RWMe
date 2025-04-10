import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack, router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useContext, useEffect } from 'react';
import 'react-native-reanimated';
import { AuthProvider, AuthContext } from './AuthContext';
import { useColorScheme } from '@/hooks/useColorScheme';
import { BackHandler } from 'react-native';
import { UnitProvider } from '../contexts/UnitContext';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

// Wrap your app in _layout.js or App.js
// 
// export default function RootLayout() {
//   return <UnitProvider>...</UnitProvider>;
// }

function NavigationHandler({ loaded }: any) {
  const { user, isLoading, isAuthenticated } = useContext(AuthContext);

  useEffect(() => {
    if (loaded && !isLoading) { // Ensure isLoading is false.
      SplashScreen.hideAsync();
      if (!isAuthenticated) {
        router.replace('/loginScreen');
      }
    }

    const backAction = () => {
      if (!isAuthenticated && !isLoading) { // Only handle back button when not logged in and not loading
        return true; // Prevent default back button behavior
      }
      return false; // Allow default back button behavior
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();

  }, [loaded, user, isLoading]);

  return null; // This component doesn't render anything
}


export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <UnitProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AuthProvider>

          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <NavigationHandler loaded={loaded} />
          <StatusBar style="auto" />

        </AuthProvider>
      </ThemeProvider>
    </UnitProvider>
  );
}
