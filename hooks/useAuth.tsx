import { useNetworkState } from 'expo-network';
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { queryClient } from '@/QueryClient';
import { authService } from '@/services/auth.service';
import { pushNotificationService } from '@/services/notification.service';
import type { User } from '@/types/user';
import { ApiError } from '@/types/api';
import { setSessionExpiredCallback } from '@/utils/http-client';
import { lastUserName } from '@/utils/storage';

async function syncPushTokenWithBackend() {
    try {
        if (!(await pushNotificationService.isEnabled())) return;

        const granted = await pushNotificationService.requestPermission();
        if (!granted) return;

        await pushNotificationService.registerDeviceToken();
    } catch (error) {
        console.warn('[push-notification] Falha ao registrar o device token:', error);
    }
}

interface AuthContextData {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isInitializing: boolean;
    expiredName: string | null;
    loginWithSuap: () => Promise<User>;
    logout: () => Promise<void>;
    refetch: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isInitializing, setIsInitializing] = useState(true);
    const [expiredName, setExpiredName] = useState<string | null>(null);

    const signIn = useCallback((userData: User) => {
        setUser(userData);
        setExpiredName(null);
        void lastUserName.set(userData.name);
        void syncPushTokenWithBackend();
    }, []);

    const fetchUser = useCallback(async () => {
        if (!(await authService.isAuthenticated())) {
            setUser(null);
            return;
        }

        try {
            signIn(await authService.getMe());
        } catch (error) {
            console.warn('[auth] Falha ao buscar usuário autenticado:', error);
            setUser(null);
            if (error instanceof ApiError && error.status === 401) {
                await authService.logout();
            }
        }
    }, [signIn]);

    const loginWithSuap = useCallback(async () => {
        setIsLoading(true);
        try {
            const userData = await authService.loginWithSuap();
            signIn(userData);
            void queryClient.invalidateQueries();
            return userData;
        } finally {
            setIsLoading(false);
        }
    }, [signIn]);

    const logout = useCallback(async () => {
        setIsLoading(true);
        try {
            try {
                await pushNotificationService.removeDeviceToken();
            } catch (error) {
                console.warn('[push-notification] Falha ao remover o device token:', error);
            }
            await authService.logout();
            await lastUserName.clear();
        } finally {
            setUser(null);
            setExpiredName(null);
            queryClient.clear();
            setIsLoading(false);
        }
    }, []);

    const refetch = useCallback(async () => {
        await fetchUser();
    }, [fetchUser]);

    useEffect(() => {
        setSessionExpiredCallback(() => {
            setUser(null);
            void lastUserName.get().then(setExpiredName);
        });
        return () => setSessionExpiredCallback(null);
    }, []);

    const network = useNetworkState();
    const online = network.isConnected !== false && network.isInternetReachable !== false;

    useEffect(() => {
        if (online && !user && !isInitializing) void fetchUser();
    }, [online]);

    useEffect(() => {
        (async () => {
            await authService.adoptColdStartCallback().catch(() => undefined);
            await fetchUser();
            setIsInitializing(false);
        })();
    }, [fetchUser]);

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                isInitializing,
                expiredName,
                loginWithSuap,
                logout,
                refetch,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}