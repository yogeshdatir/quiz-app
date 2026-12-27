import { importQuizzes } from '@/features/import/importQuizzes';
import { ImportStatusBar } from '@/features/import/ImportStatusBar';
import QuizSummaryCard from '@/features/library/QuizSummaryCard';
import { toQuizSummary } from '@/features/library/toQuizSummary';
import { useAttempts } from '@/features/attempts/useAttempts';
import { getActiveSession } from '@/features/library/getActiveSession';
import { useState } from 'react';
import { ResumeBanner } from '@/features/library/ResumeBanner';
import { useSearchParams } from 'react-router';
import { FilterSelect } from '@/components/FilterSelect';
import { filterByTech, getTechOptions } from '@/features/filters/techFilters';

const { quizzes, status } = importQuizzes();

export function LibraryPage() {
  const { attempts, isLoading, error } = useAttempts();
  const [active] = useState(getActiveSession);
  const activeQuiz = quizzes.find((q) => q.id === active?.quizId);
  const [params, setParams] = useSearchParams();
  const tech = params.get('tech') ?? 'all';

  if (isLoading) return <p>Loading…</p>;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-4xl">Library</h1>
      {error && <p role="alert">{error}</p>}
      <ImportStatusBar status={status} />

      {activeQuiz && (
        <ResumeBanner quizId={activeQuiz.id} title={activeQuiz.title} />
      )}

      <FilterSelect
        label="Tech"
        allLabel="All tech"
        options={getTechOptions(quizzes)}
        value={tech}
        onChange={(next) => setParams({ tech: next })}
      />

      {filterByTech(quizzes, tech).map((quiz) => (
        <QuizSummaryCard
          key={quiz.id}
          quizSummary={toQuizSummary(quiz, attempts)}
          disabled={!!activeQuiz && activeQuiz.id !== quiz.id}
        />
      ))}
    </div>
  );
}
