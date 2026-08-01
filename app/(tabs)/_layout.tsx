import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

// Tailwind CSS theme se bilkul match karne wale native colors
const colors = {
  background: '#00112d',       // Aapka Tailwind bg color
  surface: '#2a2a4a',          // Border top color
  primary: '#4fc3f7',          // Active icon color (light blue)
  textSecondary: '#a0a0b0',    // Inactive icon color
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // Bottom tab bar ki native styling yahan apply hogi
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.surface,
          borderTopWidth: 1,
          elevation: 0, // Android shadow ko remove karne ke liye
          shadowOpacity: 0, // iOS shadow ko remove karne ke liye
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='home' size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='add-meal'
        options={{
          title: 'Add Meal',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='add-circle' size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='meals'
        options={{
          title: 'All Meals',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='list' size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}