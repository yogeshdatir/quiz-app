import { importQuizzes } from '@/features/import/importQuizzes';
import { ImportStatusBar } from '@/features/import/ImportStatusBar';
import QuizSummaryCard from '@/features/library/QuizSummaryCard';
import { toQuizSummary } from '@/features/library/toQuizSummary';
import { useAttempts } from '@/features/attempts/useAttempts';

const { quizzes, status } = importQuizzes();

export function LibraryPage() {
  const { attempts, isLoading, error } = useAttempts();

  if (isLoading) return <p>Loading…</p>;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-4xl">Library</h1>
      {error && <p role="alert">{error}</p>}
      <ImportStatusBar status={status} />
      {quizzes.map((quiz) => (
        <QuizSummaryCard
          key={quiz.id}
          quizSummary={toQuizSummary(quiz, attempts)}
        />
      ))}
    </div>
  );
}
