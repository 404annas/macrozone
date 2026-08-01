import { StatusBar } from "expo-status-bar";
import "../global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />

        {/* 
        NOTE: Expo Router auto-detects all files inside 'app/' folder as screens.
        No need to register every screen here. Only add <Stack.Screen> if you 
        want to override specific settings (like Title, Transitions, or Headers).
      */}
      </Stack>
    </>
  );
}
