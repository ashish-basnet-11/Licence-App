import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LanguageProvider } from '../context/LanguageContext';
import '../global.css';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="home" />
        <Stack.Screen name="quiz" />
        <Stack.Screen name="trial-placeholder" />
      </Stack>
      <StatusBar style="auto" />
    </LanguageProvider>
  );
}
