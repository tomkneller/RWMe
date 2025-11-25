import { Platform } from 'react-native';

export const useMapProvider = () => {
  return {
    provider: Platform.select({
      web: undefined, // undefined uses the default web provider
      default: 'google',
    }),
    options: Platform.select({
      web: {
        mapId: process.env.EXPO_PUBLIC_GOOGLE_MAPS_ID, // Your map ID from Google Cloud Console
      },
      default: {},
    }),
  };
};