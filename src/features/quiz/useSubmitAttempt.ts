import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import type { Attempt, QuizSession } from '@/types';

export const useSubmitAttempt = (
  session: QuizSession,
  clearSession: () => void,
) => {
  const navigate = useNavigate();
  const isSaving = useRef<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (): Promise<void> => {
    if (isSaving.current) return;
    isSaving.current = true;

    const end = session.endsAt ? Date.parse(session.endsAt) : Infinity;
    const attempt: Attempt = {
      id: crypto.randomUUID(),
      quizId: session.quizId,
      mode: session.mode,
      answers: session.answers,
      startedAt: session.startedAt,
      finishedAt: new Date(Math.min(Date.now(), end)).toISOString(),
    };

    try {
      const res = await fetch('/api/attempts', {
        method: 'POST',
        body: JSON.stringify(attempt),
      });
      if (!res.ok) throw new Error();
      clearSession();
      navigate(`/results/${attempt.id}`, { replace: true });
    } catch {
      isSaving.current = false;
      setError('Could not save. Click Submit to retry.');
    }
  }, [session, clearSession, navigate]);

  return { submit, error };
};
