import { Tabs } from 'expo-router';
import React from 'react';
import { Button, Image, Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import ProfileHeaderIcon from '../../components/ui/profileHeaderIcon';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerRight: () => <ProfileHeaderIcon />,
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        headerStyle: { backgroundColor: '#ffffff' },
        headerTitleStyle: { color: '#36454F' },
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            // Use a transparent background on iOS to show the blur effect
            position: 'absolute',
          },
          default: { backgroundColor: '#ffffff' },
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'RWMe',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="devtools"
        options={{
          title: 'Dev',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="userSettings"
        options={{
          headerShown: false,
          href: null,
          title: 'Settings',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: 'Profile',
          href: { pathname: '/(tabs)/profile' },
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.crop.circle" color={color} />,
          tabBarBadge: 2, //TODO: replace with number of pending requests
        }}
      />
      <Tabs.Screen
        name="createaccount"
        options={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
          href: null,
          title: 'Create Acc',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="pendingRequests"
        options={{
          href: null,
          title: 'Pending Invite Requests',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="loginScreen"
        options={{
          headerShown: false,
          tabBarStyle: { display: 'none' },
          title: 'Login',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
          href: null,
        }}
      />
      <Tabs.Screen
        name="createaroute"
        options={{
          headerShown: false,
          href: null,
          title: 'Create RT',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="mapview"
        options={{
          title: 'Map View',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="safari" color={color} />,
        }}
      />
    </Tabs>
  );
}
