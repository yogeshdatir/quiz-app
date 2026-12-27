import type { QuizSession } from '@/types';

export const getActiveSession = (): QuizSession | null => {
  const key = Object.keys(localStorage).find((k) =>
    k.startsWith('quiz-session:'),
  );
  return key ? (JSON.parse(localStorage.getItem(key)!) as QuizSession) : null;
};
