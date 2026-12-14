import { ApiError, type ApiResponse } from '@/types/api';

const FIELD_LABELS: Record<string, string> = {
    name: 'Nome',
    modality_id: 'Modalidade',
    photo: 'Foto',
};

function fieldLabel(location: string): string {
    const field = location.split('.').pop() ?? location;
    return FIELD_LABELS[field] ?? field;
}

function rawFieldErrors(response: Pick<ApiResponse<unknown>, 'data'> | undefined): Record<string, string> | null {
    const errors = response?.data;
    if (!errors || typeof errors !== 'object' || Array.isArray(errors)) return null;

    const entries = Object.entries(errors as Record<string, unknown>).filter(
        (entry): entry is [string, string] => typeof entry[1] === 'string'
    );
    return entries.length > 0 ? Object.fromEntries(entries) : null;
}

export function validationMessage(response: Pick<ApiResponse<unknown>, 'data'> | undefined): string | null {
    const errors = rawFieldErrors(response);
    if (!errors) return null;

    const lines = Object.entries(errors).map(([location, message]) => `${fieldLabel(location)}: ${message}`);
    return lines.length > 0 ? lines.join('\n') : null;
}

export function fieldErrors(error: unknown): Record<string, string> | null {
    if (error instanceof ApiError && (error.code === 'VALIDATION_ERROR' || error.code === 'BUSINESS_ERROR')) {
        return rawFieldErrors(error.data);
    }
    return null;
}

// status 0 = a requisição nem chegou ao servidor (sem rede, servidor fora do ar).
export function isNetworkError(error: unknown): boolean {
    return error instanceof ApiError && error.status === 0;
}

export function friendlyErrorMessage(error: unknown, fallback: string): string {
    if (error instanceof ApiError) {
        if (error.status === 0) {
            return 'Sem conexão. Verifique sua internet e tente de novo.';
        }
        if (error.code === 'VALIDATION_ERROR' || error.code === 'BUSINESS_ERROR') {
            const details = validationMessage(error.data);
            if (details) return details;
        }
        if (error.status >= 500) {
            return 'O servidor não conseguiu concluir a operação. Tente de novo em instantes.';
        }
        if (error.message) {
            return error.message;
        }
    }
    return fallback;
}
