import { useEffect, useState } from 'react';

export type CountdownStatus = 'upcoming' | 'today' | 'passed';

export interface Countdown {
  status: CountdownStatus;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function compute(startISO: string, endISO: string): Countdown {
  const now = Date.now();
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();

  if (now >= start && now <= end) {
    return { status: 'today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (now > end) {
    return { status: 'passed', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = start - now;
  return {
    status: 'upcoming',
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function useCountdown(startISO: string, endISO: string): Countdown {
  const [value, setValue] = useState<Countdown>(() => compute(startISO, endISO));

  useEffect(() => {
    const id = window.setInterval(() => setValue(compute(startISO, endISO)), 1000);
    return () => window.clearInterval(id);
  }, [startISO, endISO]);

  return value;
}
