import { useEffect, useRef, useState } from 'react';

const UPDATED_MS = 2000;

export type ConnectionNotice = 'offline' | 'updated' | null;

// Sem rede: "offline". Quando a rede volta ou a pessoa puxa para atualizar: "updated" por 2 s, depois nada.
export function useConnectionNotice(offline: boolean, refreshedAt: number): ConnectionNotice {
    const [updated, setUpdated] = useState(false);
    const wasOffline = useRef(offline);
    const lastRefresh = useRef(refreshedAt);

    useEffect(() => {
        const reconnected = wasOffline.current && !offline;
        const refreshed = refreshedAt !== lastRefresh.current && !offline;
        wasOffline.current = offline;
        lastRefresh.current = refreshedAt;
        if (!reconnected && !refreshed) return;
        setUpdated(true);
        const timer = setTimeout(() => setUpdated(false), UPDATED_MS);
        return () => clearTimeout(timer);
    }, [offline, refreshedAt]);

    if (offline) return 'offline';
    return updated ? 'updated' : null;
}
