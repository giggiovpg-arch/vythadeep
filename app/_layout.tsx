import './global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useCallback, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { QueryProvider } from '@/src/lib/query-provider';
import { supabase } from '@/src/lib/supabase';
import { useAuthStore } from '@/src/stores/auth.store';
import { ErrorBoundary } from '@/src/design/components/ErrorBoundary';
import { NetworkBanner } from '@/src/design/components/NetworkBanner';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        useAuthStore.getState().setSession(session);
        useAuthStore.getState().setUser(session.user);
      }
      useAuthStore.getState().setAuthReady();
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          useAuthStore.getState().setSession(session);
          useAuthStore.getState().setUser(session.user);
        } else {
          useAuthStore.getState().signOut();
        }
      },
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  useEffect(() => {
    onLayoutRootView();
  }, [onLayoutRootView]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: '#09090B' }}>
      <QueryProvider>
        <ErrorBoundary>
          <StatusBar style="light" />
          <NetworkBanner />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(app)" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="recovery-timeline" options={{ presentation: 'modal' }} />
            <Stack.Screen name="digital-twin" options={{ presentation: 'modal' }} />
            <Stack.Screen name="ble-pair" options={{ presentation: 'modal' }} />
            <Stack.Screen name="coach" options={{ presentation: 'modal' }} />
            <Stack.Screen name="workout-active" options={{ presentation: 'fullScreenModal' }} />
            <Stack.Screen name="run-active" options={{ presentation: 'fullScreenModal' }} />
            <Stack.Screen name="template-edit" options={{ presentation: 'modal' }} />
            <Stack.Screen name="exercise-picker" options={{ presentation: 'modal' }} />
          </Stack>
        </ErrorBoundary>
      </QueryProvider>
    </GestureHandlerRootView>
  );
}
