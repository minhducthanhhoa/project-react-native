import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'user_token';
const USER_KEY = 'user_data';

export const storage = {
    set: async (token: string, user: string): Promise<void> => {
        await AsyncStorage.setItem(TOKEN_KEY, token);
        await AsyncStorage.setItem(USER_KEY, user);
    },
    getToken: async (): Promise<string | null> => {
        return await AsyncStorage.getItem(TOKEN_KEY);
    },
    getUser: async (): Promise<string | null> => {
        return await AsyncStorage.getItem(USER_KEY);
    },
    clear: async (): Promise<void> => {
        await AsyncStorage.removeItem(TOKEN_KEY);
        await AsyncStorage.removeItem(USER_KEY);
    },
};