import { useEffect, useState } from "react";

export function useCountdown(targetDate: Date) {
    const [now, setNow] = useState<number | null>(null);

    useEffect(() => {
        setNow(Date.now());
        const id = window.setInterval(() => setNow(Date.now()), 1000);
        return () => window.clearInterval(id);
    }, []);

    if (now === null) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };
    }

    const diffMs = Math.max(0, targetDate.getTime() - now);
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds, done: diffMs === 0 };
}

export function formatTwoDigits(value: number) {
    return String(value).padStart(2, "0");
}
