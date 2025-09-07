import { useEffect } from 'react';
import { registerRootComponent } from 'expo';
import { Slot } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { setupDatabase } from './db/videoDB'; // DB setup fonksiyonunu al
import 'nativewind/css';

const queryClient = new QueryClient();

export default function App() {
  useEffect(() => {
    setupDatabase().catch(console.error); // app ilk açıldığında tabloyu kur
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <Slot />
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}

registerRootComponent(App);

