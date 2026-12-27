import { useSearchParams } from 'react-router';
import { useAttempts } from '@/features/attempts/useAttempts';
import { AttemptList } from '@/features/history/AttemptList';
import { buildHistory } from '@/features/history/buildHistory';
import { ScoreTrend } from '@/features/history/ScoreTrend';
import { TestFilter } from '@/features/history/TestFilter';
import { WeakTopics } from '@/features/history/WeakTopics';
import { importQuizzes } from '@/features/import/importQuizzes';
import { SummaryTiles } from '@/features/history/SummaryTiles';

const { quizzes } = importQuizzes();

export function HistoryPage() {
  const { attempts, isLoading, error } = useAttempts();
  const [params, setParams] = useSearchParams();
  const filter = params.get('test') ?? 'all';
  const { rows, weakTopics } = buildHistory(quizzes, attempts, filter);

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-4xl">History</h1>
      <TestFilter
        quizzes={quizzes}
        value={filter}
        onChange={(test) => setParams({ test })}
      />
      {rows.length === 0 ? (
        <p>No attempts yet.</p>
      ) : (
        <>
          <SummaryTiles rows={rows} />
          <ScoreTrend rows={rows} />
          <AttemptList rows={rows} />
          <WeakTopics topics={weakTopics} />
        </>
      )}
    </div>
  );
}
