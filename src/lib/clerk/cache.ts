import * as SecureStore from 'expo-secure-store';

const createTokenCache = () => {
  return {
    getToken: async (key: string) => {
      try {
        const item = await SecureStore.getItemAsync(key);
        if (item) {
          console.log(`${key} was used 🔐 \n`);
        } else {
          console.log('No values stored under key: ' + key);
        }
        return item;
      } catch (error) {
        console.error('secure store get item error: ', error);
        await SecureStore.deleteItemAsync(key);
        return null;
      }
    },
    saveToken: (key: string, token: string) => {
      return SecureStore.setItemAsync(key, token);
    },
  };
};

// SecureStore is not supported on web, use localStorage as a fallback
export const tokenCache =
  typeof window !== 'undefined' && window.localStorage
    ? {
        getToken: async (key: string) => {
          return window.localStorage.getItem(key);
        },
        saveToken: (key: string, token: string) => {
          return Promise.resolve(window.localStorage.setItem(key, token));
        },
      }
    : createTokenCache();
