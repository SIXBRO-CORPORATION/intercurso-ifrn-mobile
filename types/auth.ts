export interface AuthCallbackParams {
    token?: string;
    refresh_token?: string;
    erro?: string;
    [key: string]: string | undefined;
}

export type AuthFailureCode = 'login_falhou' | 'state_invalido' | 'sem_token';

export class AuthCancelledError extends Error {
    constructor(message = 'Login cancelado pelo usuário') {
        super(message);
        this.name = 'AuthCancelledError';
    }
}

export class AuthFailedError extends Error {
    readonly code: AuthFailureCode;

    constructor(code: AuthFailureCode) {
        super(`Login com o SUAP falhou: ${code}`);
        this.name = 'AuthFailedError';
        this.code = code;
    }
}
