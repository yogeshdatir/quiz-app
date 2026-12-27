import { useEffect, useState } from 'react';

export const useCountdown = (endsAt: string | null): number | null => {
  const [now, setNow] = useState<number>(Date.now);

  useEffect(() => {
    if (!endsAt) return; // practice mode has no timer

    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [endsAt]);

  if (!endsAt) return null;
  return Math.max(0, Math.ceil((Date.parse(endsAt) - now) / 1000));
};
