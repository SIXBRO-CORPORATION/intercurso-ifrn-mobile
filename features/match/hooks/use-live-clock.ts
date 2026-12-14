import { useEffect, useState } from 'react';

const TICK_MS = 1000;

export function useLiveClock(clockSeconds: number, running: boolean): number {
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        setElapsed(0);
        if (!running) return;
        const startedAt = Date.now();
        const timer = setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / TICK_MS)), TICK_MS);
        return () => clearInterval(timer);
    }, [clockSeconds, running]);

    return clockSeconds + elapsed;
}
