import { useState } from 'react';
import { Screen } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/providers/ToastProvider';
import { AuthFailedError } from '@/types/auth';
import { LogoutSheet } from '../../components/logout-sheet';
import { useYouSeason } from '../../hooks/use-you-season';
import { YouGlow } from './you-glow';
import { YouGuest } from './you-guest';
import { YouHeader } from './you-header';
import { YouSeason } from './you-season';
import { YouSkeleton } from './you-skeleton';
import { YouTitle } from './you-title';

export function YouScreen() {
    const { user, loginWithSuap, logout, isLoading } = useAuth();
    const toast = useToast();
    const [signingIn, setSigningIn] = useState(false);
    const [askingLogout, setAskingLogout] = useState(false);
    const season = useYouSeason(user);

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
            {user && <YouGlow />}
            <YouTitle onSettings={user ? () => setAskingLogout(true) : undefined} />
            {user ? (
                <>
                    <YouHeader user={user} firstSeason={season.firstSeason} />
                    <YouSeason season={season} />
                </>
            ) : signingIn ? (
                <YouSkeleton />
            ) : (
                <YouGuest onLogin={() => void login()} />
            )}
            <LogoutSheet
                visible={askingLogout && !!user}
                pending={isLoading}
                onConfirm={() => void confirmLogout()}
                onClose={() => setAskingLogout(false)}
            />
        </Screen>
    );
}
