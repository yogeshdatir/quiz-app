import { useParams } from 'react-router';
import { useAttempts } from '@/features/attempts/useAttempts';
import { importQuizzes } from '@/features/import/importQuizzes';
import { buildResult } from '@/features/results/buildResult';
import { ResultsView } from '@/features/results/ResultsView';

const { quizzes } = importQuizzes();

export function ResultsPage() {
  const { id } = useParams<{ id: string }>();
  const { attempts, isLoading, error } = useAttempts();

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;

  const attempt = attempts.find((a) => a.id === id);
  const quiz = quizzes.find((q) => q.id === attempt?.quizId);
  if (!attempt || !quiz) return <p>Result not found</p>;

  return (
    <ResultsView
      key={attempt.id}
      quiz={quiz}
      result={buildResult(quiz, attempt, attempts)}
    />
  );
}
