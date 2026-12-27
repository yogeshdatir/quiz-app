import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { formatTime } from '@/features/quiz/utils';
import type { AttemptResult, Quiz, ReviewFilter } from '@/types';
import { createPracticeSession } from './createPracticeSession';
import { ReviewItem } from './ReviewItem';

export const ResultsView = ({
  quiz,
  result,
}: {
  quiz: Quiz;
  result: AttemptResult;
}) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [open, setOpen] = useState<string[]>([]);

  const { score, total, secondsUsed, changeFromLast, reviews, attempt } =
    result;
  const wrong = reviews.filter((r) => !r.isCorrect);
  const visible = filter === 'all' ? reviews : wrong;

  const practise = (): void => {
    const key = `quiz-session:${quiz.id}`;
    // don't overwrite a test that's already in progress
    if (!localStorage.getItem(key)) {
      const session = createPracticeSession(
        quiz,
        wrong.map((r) => r.question.id),
      );
      localStorage.setItem(key, JSON.stringify(session));
    }
    navigate(`/quiz/${quiz.id}`);
  };

  return (
    <div className="flex flex-col flex-1 gap-4 mx-auto w-full max-w-3xl">
      <h1 className="font-bold text-4xl">
        {quiz.title} {attempt.mode === 'practice' && '· Practice'}
      </h1>
      <p className="font-semibold text-3xl">
        {score} / {total}
      </p>
      <p className="text-muted-foreground">
        {Math.round((score / total) * 100)}% · {formatTime(secondsUsed)} used
        {changeFromLast !== null &&
          ` · ${changeFromLast >= 0 ? '+' : ''}${changeFromLast} vs last`}
      </p>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          All ({reviews.length})
        </Button>
        <Button
          variant={filter === 'wrong' ? 'default' : 'outline'}
          onClick={() => setFilter('wrong')}
        >
          Wrong ({wrong.length})
        </Button>
        <Button
          variant="ghost"
          onClick={() =>
            setOpen(open.length ? [] : visible.map((r) => r.question.id))
          }
        >
          {open.length ? 'Collapse all' : 'Expand all'}
        </Button>
      </div>

      <Accordion multiple value={open} onValueChange={setOpen}>
        {visible.map((review) => (
          <ReviewItem
            key={review.question.id}
            review={review}
            number={reviews.indexOf(review) + 1}
          />
        ))}
      </Accordion>

      <div className="flex flex-wrap justify-between gap-2">
        <Button variant="outline" onClick={() => navigate('/')}>
          Done
        </Button>
        <div className="flex gap-2">
          {wrong.length > 0 && (
            <Button variant="outline" onClick={practise}>
              Practice wrong ({wrong.length})
            </Button>
          )}
          <Link
            to={`/quiz/${quiz.id}`}
            className="flex justify-center items-center hover:bg-accent px-4 py-2 border rounded-md h-9 transition-colors hover:text-accent-foreground"
          >
            Retake full test
          </Link>
        </div>
      </div>
    </div>
  );
};
