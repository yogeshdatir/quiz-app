import { useSearchParams } from 'react-router';
import { useAttempts } from '@/features/attempts/useAttempts';
import { AttemptList } from '@/features/history/AttemptList';
import { buildHistory } from '@/features/history/buildHistory';
import { ScoreTrend } from '@/features/history/ScoreTrend';
import { WeakTopics } from '@/features/history/WeakTopics';
import { importQuizzes } from '@/features/import/importQuizzes';
import { SummaryTiles } from '@/features/history/SummaryTiles';
import { filterByTech, getTechOptions } from '@/features/filters/techFilters';
import { FilterSelect } from '@/components/FilterSelect';

const { quizzes } = importQuizzes();

export function HistoryPage() {
  const { attempts, isLoading, error } = useAttempts();
  const [params, setParams] = useSearchParams();
  const tech = params.get('tech') ?? 'all';
  const test = params.get('test') ?? 'all';
  const techQuizzes = filterByTech(quizzes, tech);
  const { rows, weakTopics } = buildHistory(techQuizzes, attempts, test);

  if (isLoading) return <p>Loading…</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-4xl">History</h1>
      <div className="flex flex-wrap gap-2">
        <FilterSelect
          label="Tech"
          allLabel="All tech"
          options={getTechOptions(quizzes)}
          value={tech}
          onChange={(next) => setParams({ tech: next })} // also resets the test
        />
        <FilterSelect
          label="Test"
          allLabel="All tests"
          options={techQuizzes.map(({ id, title }) => ({
            value: id,
            label: title,
          }))}
          value={test}
          onChange={(next) => setParams({ tech, test: next })}
        />
      </div>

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
