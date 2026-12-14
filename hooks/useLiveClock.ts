import { useEffect, useState } from 'react';

interface ClockAnchor {
    seconds: number;
    running: boolean;
    syncedAt: number;
}

const clockAnchors = new Map<string, ClockAnchor>();

function computeClockAnchor(
    matchId: string,
    seconds: number,
    running: boolean,
    asOf: number
): ClockAnchor {
    const current = clockAnchors.get(matchId);

    if (current && current.seconds === seconds && current.running === running) {
        return current;
    }

    if (current && asOf < current.syncedAt) {
        return current;
    }

    const next: ClockAnchor = { seconds, running, syncedAt: asOf };
    clockAnchors.set(matchId, next);
    return next;
}

export function useLiveClock(matchId: string, seconds: number, running: boolean, asOf: number): number {

    const [anchor, setAnchor] = useState<ClockAnchor>(() =>
        computeClockAnchor(matchId, seconds, running, asOf)
    );

    useEffect(() => {
        setAnchor(computeClockAnchor(matchId, seconds, running, asOf));
    }, [matchId, seconds, running, asOf]);

    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        if (!anchor.running) return;
        setNow(Date.now());
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(interval);
    }, [anchor]);

    if (!anchor.running) return anchor.seconds;
    return anchor.seconds + Math.max(0, Math.floor((now - anchor.syncedAt) / 1000));
}
