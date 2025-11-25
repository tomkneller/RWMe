import { StyleSheet, View } from 'react-native';
import React from 'react';

// Web-specific MapView implementation
export default function MapView({ style, children, ...props }: any) {
  return (
    <View style={[styles.container, style]}>
      <div style={styles.webMapPlaceholder}>
        <p>Map functionality is currently in development for web platform.</p>
        <p>Please use our mobile app for the full map experience.</p>
      </div>
    </View>
  );
}

// Web-specific Marker implementation
export function Marker() {
  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webMapPlaceholder: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    backgroundColor: '#f5f5f5',
    padding: 20,
    textAlign: 'center',
  },
});