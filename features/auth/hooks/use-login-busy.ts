import { useLoginRequest } from './use-login-request';

export function useLoginBusy(originId: string): boolean {
    return useLoginRequest().busyOriginId === originId;
}
