import { useEffect, useState } from 'react';
import type { Attempt } from '@/types';

export const useAttempts = () => {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async (): Promise<void> => {
      try {
        const res = await fetch('/api/attempts', { signal: controller.signal });
        if (!res.ok) throw new Error();
        setAttempts((await res.json()) as Attempt[]);
      } catch {
        if (controller.signal.aborted) return;
        setError('Could not load attempts');
      }
      setIsLoading(false);
    };

    void load();
    return () => controller.abort();
  }, []);

  return { attempts, isLoading, error };
};
