import { useCallback, useEffect, useState } from 'react';
import type { QuizSession } from '@/types';

export const usePersistedSession = (
  quizId: string,
  create: () => QuizSession,
) => {
  const key = `quiz-session:${quizId}`;

  const [session, setSession] = useState<QuizSession>(() => {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as QuizSession) : create();
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(session));
  }, [key, session]);

  const clearSession = useCallback(
    (): void => localStorage.removeItem(key),
    [key],
  );

  return { session, setSession, clearSession };
};
