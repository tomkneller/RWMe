import { Platform } from 'react-native';
import { PROVIDER_GOOGLE } from 'react-native-maps';

export const useMapProvider = () => {
  // On web, we want to use the default provider since Google Maps
  // needs additional setup and configuration on web
  const provider = Platform.select({
    web: undefined,
    default: PROVIDER_GOOGLE,
  });

  return {
    provider,
    // Add any other map configuration options here
    options: {
      zoomEnabled: true,
      showsUserLocation: true,
      showsMyLocationButton: true,
    }
  };
};