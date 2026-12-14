import { useState } from 'react';
import { Screen } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/providers/ToastProvider';
import { AuthFailedError } from '@/types/auth';
import { LogoutSheet } from '../../components/logout-sheet';
import { YouGuest } from './you-guest';
import { YouHeader } from './you-header';
import { YouSkeleton } from './you-skeleton';
import { YouTitle } from './you-title';

export function YouScreen() {
    const { user, loginWithSuap, logout, isLoading } = useAuth();
    const toast = useToast();
    const [signingIn, setSigningIn] = useState(false);
    const [askingLogout, setAskingLogout] = useState(false);

    const login = async () => {
        setSigningIn(true);
        try {
            await loginWithSuap();
        } catch (error) {
            if (error instanceof AuthFailedError) {
                toast.error('O SUAP não confirmou sua conta. Tente de novo em instantes.');
            }
        } finally {
            setSigningIn(false);
        }
    };

    const confirmLogout = async () => {
        await logout();
        setAskingLogout(false);
    };

    return (
        <Screen>
            <YouTitle onSettings={user ? () => setAskingLogout(true) : undefined} />
            {user ? <YouHeader user={user} /> : signingIn ? <YouSkeleton /> : <YouGuest onLogin={() => void login()} />}
            <LogoutSheet
                visible={askingLogout && !!user}
                pending={isLoading}
                onConfirm={() => void confirmLogout()}
                onClose={() => setAskingLogout(false)}
            />
        </Screen>
    );
}
