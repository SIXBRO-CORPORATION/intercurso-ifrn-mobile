import { createContext } from 'react';
import type { LoginReason } from './login-reasons';

export type LoginAction = () => Promise<void> | void;

export type RequireAuth = (reason: LoginReason, run: LoginAction, originId?: string) => void;

export type LoginRequestContextValue = {
    requireAuth: RequireAuth;
    busyOriginId: string | null;
};

export const LoginRequestContext = createContext<LoginRequestContextValue | null>(null);
