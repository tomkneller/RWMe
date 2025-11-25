import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

class Storage {
    async setItem(key: string, value: string) {
        try {
            if (Platform.OS === 'web') {
                localStorage.setItem(key, value);
            } else {
                await SecureStore.setItemAsync(key, value);
            }
        } catch (error) {
            console.error('Storage setItem error:', error);
            throw error;
        }
    }

    async getItem(key: string) {
        try {
            if (Platform.OS === 'web') {
                return localStorage.getItem(key);
            } else {
                return await SecureStore.getItemAsync(key);
            }
        } catch (error) {
            console.error('Storage getItem error:', error);
            throw error;
        }
    }

    async removeItem(key: string) {
        try {
            if (Platform.OS === 'web') {
                localStorage.removeItem(key);
            } else {
                await SecureStore.deleteItemAsync(key);
            }
        } catch (error) {
            console.error('Storage removeItem error:', error);
            throw error;
        }
    }
}

export const storage = new Storage();