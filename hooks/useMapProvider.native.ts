import { Platform } from 'react-native';
import { PROVIDER_GOOGLE } from 'react-native-maps';

export const useMapProvider = () => {
  return {
    provider: PROVIDER_GOOGLE,
    options: {},
  };
};