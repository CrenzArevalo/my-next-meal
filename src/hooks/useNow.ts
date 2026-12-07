import { useEffect, useState } from 'react';

/** Current time, refreshed every second (drives the live clock and the since-last-meal timer). */
export function useNow(): Date {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return now;
}
