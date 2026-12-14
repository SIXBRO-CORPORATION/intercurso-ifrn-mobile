import { useContext } from 'react';
import { LoginRequestContext, type LoginRequestContextValue } from '../login-request-context';

export function useLoginRequest(): LoginRequestContextValue {
    const context = useContext(LoginRequestContext);
    if (!context) throw new Error('useLoginRequest must be used within LoginRequestProvider');
    return context;
}
