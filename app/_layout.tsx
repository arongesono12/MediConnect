import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ClerkProvider, useAuth } from '@clerk/clerk-expo';
import { tokenCache } from '@/lib/clerk/cache';
import { useAppStore } from '@/store/appStore';

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error(
    'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env'
  );
}

function InitialLayout() {
  const { isLoaded, isSignedIn } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const { user } = useAppStore();
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isReady && isLoaded) {
        setIsReady(true);
      }
    }, 5000);

    if (!isLoaded) {
      return () => clearTimeout(timer);
    }

    const inAuthGroup = segments[0] === '(auth)';
    
    if (isSignedIn && inAuthGroup) {
      if (user?.role === 'pharmacist') {
        router.replace('/(pharmacist)');
      } else {
        router.replace('/(client)');
      }
    } else if (!isSignedIn && !inAuthGroup) {
      router.replace('/(auth)/login');
    }
    
    setIsReady(true);
    return () => clearTimeout(timer);
  }, [isSignedIn, segments, isLoaded, user, router]);

  if (!isLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.loadingText}>Cargando...</Text>
      </View>
    );
  }

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#10B981" />
        <Text style={styles.loadingText}>Preparando aplicación...</Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(client)" options={{ headerShown: false }} />
        <Stack.Screen name="(pharmacist)" options={{ headerShown: false }} />
        <Stack.Screen
          name="medicine/[id]"
          options={{ presentation: 'card', headerShown: false }}
        />
        <Stack.Screen
          name="pharmacy/[id]"
          options={{ presentation: 'card', headerShown: false }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey!}>
      <InitialLayout />
    </ClerkProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
});
