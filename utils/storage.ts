import * as SecureStore from 'expo-secure-store';

const KEYS = {
    ACCESS_TOKEN: 'access_token',
    REFRESH_TOKEN: 'refresh_token',
    PUSH_NOTIFICATIONS_ENABLED: 'push_notifications_enabled',
    PUSH_CLEANUP_PENDING: 'push_cleanup_pending',
    LAST_USER_NAME: 'last_user_name',
} as const;

export const tokenManager = {
    getAccessToken: (): Promise<string | null> => {
        return SecureStore.getItemAsync(KEYS.ACCESS_TOKEN);
    },

    getRefreshToken: (): Promise<string | null> => {
        return SecureStore.getItemAsync(KEYS.REFRESH_TOKEN);
    },

    setTokens: async (accessToken: string, refreshToken: string): Promise<void> => {
        await Promise.all([
            SecureStore.setItemAsync(KEYS.ACCESS_TOKEN, accessToken),
            SecureStore.setItemAsync(KEYS.REFRESH_TOKEN, refreshToken),
        ]);
    },

    clearTokens: async (): Promise<void> => {
        await Promise.all([
            SecureStore.deleteItemAsync(KEYS.ACCESS_TOKEN),
            SecureStore.deleteItemAsync(KEYS.REFRESH_TOKEN),
        ]);
    },

    hasTokens: async (): Promise<boolean> => {
        const [accessToken, refreshToken] = await Promise.all([
            SecureStore.getItemAsync(KEYS.ACCESS_TOKEN),
            SecureStore.getItemAsync(KEYS.REFRESH_TOKEN),
        ]);

        return !!(accessToken && refreshToken);
    },
};

export const pushPreference = {
    isEnabled: async (): Promise<boolean> => {
        const value = await SecureStore.getItemAsync(KEYS.PUSH_NOTIFICATIONS_ENABLED);
        return value !== 'false';
    },

    setEnabled: (enabled: boolean): Promise<void> => {
        return SecureStore.setItemAsync(KEYS.PUSH_NOTIFICATIONS_ENABLED, String(enabled));
    },
    
    isCleanupPending: async (): Promise<boolean> => {
        const value = await SecureStore.getItemAsync(KEYS.PUSH_CLEANUP_PENDING);
        return value === 'true';
    },

    setCleanupPending: (pending: boolean): Promise<void> => {
        return SecureStore.setItemAsync(KEYS.PUSH_CLEANUP_PENDING, String(pending));
    },
};

export const lastUserName = {
    get: (): Promise<string | null> => {
        return SecureStore.getItemAsync(KEYS.LAST_USER_NAME);
    },

    set: (name: string): Promise<void> => {
        return SecureStore.setItemAsync(KEYS.LAST_USER_NAME, name);
    },

    clear: (): Promise<void> => {
        return SecureStore.deleteItemAsync(KEYS.LAST_USER_NAME);
    },
};
