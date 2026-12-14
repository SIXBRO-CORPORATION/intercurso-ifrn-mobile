import type { RequireAuth } from '../login-request-context';
import { useLoginRequest } from './use-login-request';

export function useRequireAuth(): RequireAuth {
    return useLoginRequest().requireAuth;
}
