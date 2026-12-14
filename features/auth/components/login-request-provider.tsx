import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ApiError } from '@/types/api';
import { AuthFailedError } from '@/types/auth';
import { useOffline } from '../hooks/use-offline';
import { LoginRequestContext, type LoginAction, type RequireAuth } from '../login-request-context';
import type { LoginReason } from '../login-reasons';
import { LoginRequestSheet, type LoginRequestMode } from './login-request-sheet';

type PendingRequest = {
    reason: LoginReason;
    run: LoginAction;
    originId?: string;
    retried: boolean;
};

export function LoginRequestProvider({ children }: { children: ReactNode }) {
    const { user, expiredName, loginWithSuap } = useAuth();
    const offline = useOffline();
    const [request, setRequest] = useState<PendingRequest | null>(null);
    const [mode, setMode] = useState<LoginRequestMode>('ask');
    const [visible, setVisible] = useState(false);
    const [busyOriginId, setBusyOriginId] = useState<string | null>(null);
    const suapOpen = useRef(false);

    const ask = useCallback(
        (next: PendingRequest, nextMode: LoginRequestMode) => {
            if (suapOpen.current) return;
            setRequest(next);
            setMode(nextMode);
            setVisible(true);
        },
        [],
    );

    const execute = useCallback(
        async (pending: PendingRequest) => {
            setBusyOriginId(pending.originId ?? null);
            try {
                await pending.run();
            } catch (error) {
                if (error instanceof ApiError && error.status === 401 && !pending.retried) {
                    ask({ ...pending, retried: true }, 'expired');
                    return;
                }
                throw error;
            } finally {
                setBusyOriginId(null);
            }
        },
        [ask],
    );

    const requireAuth = useCallback<RequireAuth>(
        (reason, run, originId) => {
            const pending = { reason, run, originId, retried: false };
            if (user) {
                void execute(pending).catch(() => undefined);
                return;
            }
            ask(pending, expiredName ? 'expired' : 'ask');
        },
        [user, expiredName, execute, ask],
    );

    const close = useCallback(() => setVisible(false), []);

    const login = useCallback(async () => {
        if (!request || offline || suapOpen.current) return;
        const pending = request;
        suapOpen.current = true;
        setVisible(false);
        setBusyOriginId(pending.originId ?? null);
        try {
            await loginWithSuap();
        } catch (error) {
            suapOpen.current = false;
            setBusyOriginId(null);
            if (error instanceof AuthFailedError) {
                setMode('failed');
                setVisible(true);
                return;
            }
            setRequest(null);
            return;
        }
        suapOpen.current = false;
        setRequest(null);
        await execute(pending).catch(() => undefined);
    }, [request, offline, loginWithSuap, execute]);

    const value = useMemo(() => ({ requireAuth, busyOriginId }), [requireAuth, busyOriginId]);

    return (
        <LoginRequestContext.Provider value={value}>
            {children}
            <LoginRequestSheet
                visible={visible}
                reason={request?.reason ?? null}
                mode={mode}
                expiredName={expiredName}
                offline={offline}
                originId={request?.originId}
                onLogin={() => void login()}
                onClose={close}
            />
        </LoginRequestContext.Provider>
    );
}
