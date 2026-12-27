import { Button } from '@/components/ui/button';
import QuizSummaryCard from '@/features/library/QuizSummaryCard';
import type { QuizSummary } from '@/types';

export function LibraryPage() {
  const quizSummaries: QuizSummary[] = [
    {
      id: '1',
      title: 'React Test 1',
      questionCount: 12,
      minutes: 15,
      attemptCount: 0,
      firstScore: null,
      bestScore: 9,
      lastAttemptAt: null,
    },
    {
      id: '2',
      title: 'React Test 2',
      questionCount: 10,
      minutes: 20,
      attemptCount: 0,
      firstScore: null,
      bestScore: 8,
      lastAttemptAt: null,
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-bold text-4xl">Library</h1>
      <div>
        <Button>Import/re-sync</Button>
      </div>
      <div className="flex flex-col gap-4">
        {quizSummaries.map((quizSummary) => (
          <QuizSummaryCard key={quizSummary.id} quizSummary={quizSummary} />
        ))}
      </div>
    </div>
  );
}
