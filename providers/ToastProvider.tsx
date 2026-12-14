import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Toast, type ToastTone } from '@/components/ui/toast';
import { motion, spacing } from '@/theme';
import { setToastCallback } from '@/utils/http-client';

type UndoOptions = {
    message: string;
    // Roda só se a pessoa tocar em "Desfazer" antes de a barra acabar.
    onUndo: () => void;
    // Roda quando a janela de desfazer fecha sem desfazer (expirou ou foi substituída por outro toast).
    onCommit?: () => void;
};

type ToastState = {
    id: number;
    message: string;
    tone: ToastTone;
    undo?: UndoOptions;
};

type ToastContextValue = {
    success: (message: string) => void;
    error: (message: string) => void;
    info: (message: string) => void;
    undo: (options: UndoOptions) => void;
};

const MESSAGE_MS = 3000;
// Altura do conteúdo da barra de abas: o toast flutua logo acima dela.
const TAB_BAR_CONTENT = 54;

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
    const insets = useSafeAreaInsets();
    const [current, setCurrent] = useState<ToastState | null>(null);
    const currentRef = useRef<ToastState | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const nextId = useRef(0);

    // Fecha o toast atual. Um desfazer que não foi tocado é confirmado aqui, uma única vez.
    const settle = useCallback(() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = null;
        const settled = currentRef.current;
        currentRef.current = null;
        settled?.undo?.onCommit?.();
    }, []);

    const show = useCallback(
        (message: string, tone: ToastTone, undo?: UndoOptions) => {
            settle();
            nextId.current += 1;
            const toast: ToastState = { id: nextId.current, message, tone, undo };
            currentRef.current = toast;
            setCurrent(toast);
            timerRef.current = setTimeout(
                () => {
                    settle();
                    setCurrent((visible) => (visible?.id === toast.id ? null : visible));
                },
                undo ? motion.undoMs : MESSAGE_MS
            );
        },
        [settle]
    );

    const handleUndo = useCallback(() => {
        const toast = currentRef.current;
        if (!toast?.undo) return;
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = null;
        currentRef.current = null;
        setCurrent(null);
        toast.undo.onUndo();
    }, []);

    useEffect(() => {
        setToastCallback((message, type) => show(message, type));
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [show]);

    const value = useMemo<ToastContextValue>(
        () => ({
            success: (message) => show(message, 'success'),
            error: (message) => show(message, 'error'),
            info: (message) => show(message, 'info'),
            undo: (options) => show(options.message, 'neutral', options),
        }),
        [show]
    );

    return (
        <ToastContext.Provider value={value}>
            {children}
            <View
                pointerEvents="box-none"
                style={[styles.host, { bottom: insets.bottom + TAB_BAR_CONTENT + spacing.s12 }]}
            >
                {current && (
                    <Toast
                        key={current.id}
                        message={current.message}
                        tone={current.tone}
                        action={current.undo ? { label: 'Desfazer', onPress: handleUndo } : undefined}
                        countdownMs={current.undo ? motion.undoMs : undefined}
                    />
                )}
            </View>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast precisa estar dentro de ToastProvider');
    return context;
}

const styles = StyleSheet.create({
    host: {
        position: 'absolute',
        left: spacing.s8,
        right: spacing.s8,
    },
});
