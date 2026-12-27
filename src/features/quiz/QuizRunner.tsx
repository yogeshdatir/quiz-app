import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';
import { RadioGroup } from '@/components/ui/radio-group';
import type { Quiz } from '@/types';
import { ConfirmDialog } from './ConfirmDialog';
import { findNextUnanswered } from './findNextUnanswered';
import { LeaveGuard } from './LeaveGuard';
import { Markdown } from './Markdown';
import { QuestionNavigator } from './QuestionNavigator';
import QuizOption from './QuizOption';
import { useCountdown } from './useCountDown';
import { usePersistedSession } from './usePersistedSession';
import { useSubmitAttempt } from './useSubmitAttempt';
import { createFullSession, formatTime } from './utils';
import { getTimerColor } from './getTimerColor';
import { useQuizShortcuts } from './useQuizShortcuts';

export const QuizRunner = ({ quiz }: { quiz: Quiz }) => {
  const navigate = useNavigate();
  const { session, setSession, clearSession } = usePersistedSession(
    quiz.id,
    () => createFullSession(quiz),
  );
  const { submit, error } = useSubmitAttempt(session, clearSession);
  const secondsLeft = useCountdown(session.endsAt);
  const [confirm, setConfirm] = useState<'exit' | 'submit' | null>(null);

  useEffect(() => {
    if (secondsLeft === 0) void submit();
  }, [secondsLeft, submit]);

  const { currentIndex, questionIds, answers } = session;
  const questionId = questionIds[currentIndex];
  const question = quiz.questions.find((q) => q.id === questionId);
  const answered = Object.values(answers).filter(
    (value) => value !== null,
  ).length;
  const flagged = session.flagged ?? [];
  const isFlagged = flagged.includes(questionId);
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === questionIds.length - 1;
  const nextUnanswered = findNextUnanswered(questionIds, answers, currentIndex);

  const goTo = (index: number): void =>
    setSession((prev) => ({ ...prev, currentIndex: index }));

  const select = (value: string | null): void =>
    setSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: value },
    }));

  const toggleFlag = (): void =>
    setSession((prev) => ({
      ...prev,
      flagged: isFlagged
        ? flagged.filter((id) => id !== questionId)
        : [...flagged, questionId],
    }));

  const exit = (): void => {
    clearSession();
    navigate('/', { replace: true });
  };

  const handleConfirm = (): void => {
    setConfirm(null);
    if (confirm === 'exit') exit();
    else void submit();
  };

  useQuizShortcuts({
    onChoose: (i) => {
      const value = session.optionOrder[questionId]?.[i];
      if (value) select(value);
    },
    onPrevious: () => currentIndex > 0 && goTo(currentIndex - 1),
    onNext: () =>
      currentIndex < questionIds.length - 1 && goTo(currentIndex + 1),
    onFlag: toggleFlag,
  });

  if (!question)
    return <Button onClick={exit}>Quiz has changed. Exit test</Button>;

  return (
    <div className="flex flex-col flex-1 gap-4 mx-auto w-full max-w-3xl">
      <header className="flex justify-between items-center">
        <Button
          variant="link"
          className="px-0"
          onClick={() => setConfirm('exit')}
        >
          Exit test
        </Button>
        <span
          className={`rounded border-2 p-2 font-mono tabular-nums ${getTimerColor(secondsLeft)}`}
        >
          {secondsLeft === null ? 'Practice' : formatTime(secondsLeft)}
        </span>
      </header>

      <span className="text-muted-foreground">
        Question {currentIndex + 1} of {questionIds.length}
      </span>
      <div className="font-semibold text-lg">
        <Markdown>{question.text}</Markdown>
      </div>

      <RadioGroup
        key={questionId}
        value={answers[questionId] ?? ''}
        onValueChange={select}
        className="flex flex-col gap-3"
      >
        {session.optionOrder[questionId].map((value) => {
          const option = question.options.find((o) => o.value === value);
          if (!option) return null;
          const id = `${questionId}-${value}`;
          return (
            <QuizOption key={id} id={id} value={value} label={option.label} />
          );
        })}
      </RadioGroup>

      <div className="flex justify-between">
        <Button
          variant="link"
          disabled={answers[questionId] === null}
          onClick={() => select(null)}
        >
          Clear selection
        </Button>
        <Button variant="link" aria-pressed={isFlagged} onClick={toggleFlag}>
          {isFlagged ? '⚑ Marked' : 'Mark for review'}
        </Button>
      </div>

      <footer className="flex flex-col gap-3 mt-auto pt-4 border-t">
        <div className="flex justify-between items-center">
          <Button
            className={isFirst ? 'invisible' : ''}
            onClick={() => goTo(currentIndex - 1)}
          >
            Previous
          </Button>
          <p>
            {answered} of {questionIds.length} answered
          </p>
          <Button
            className={isLast ? 'invisible' : ''}
            onClick={() => goTo(currentIndex + 1)}
          >
            Next
          </Button>
        </div>

        <p className="text-muted-foreground text-xs text-center">
          1–4 answer · ← → move · M mark
        </p>

        <QuestionNavigator
          questionIds={questionIds}
          answers={answers}
          flagged={flagged}
          currentIndex={currentIndex}
          onSelect={goTo}
        />
        <div className="flex justify-between items-center">
          <Button
            variant="link"
            className="px-0"
            disabled={nextUnanswered === null}
            onClick={() => nextUnanswered !== null && goTo(nextUnanswered)}
          >
            Next unanswered
          </Button>
          <Button
            variant={isLast ? 'default' : 'outline'}
            onClick={() => setConfirm('submit')}
          >
            Submit
          </Button>
        </div>
        {error && (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        )}
      </footer>

      <ConfirmDialog
        open={confirm !== null}
        title={confirm === 'exit' ? 'Exit the test?' : 'Submit your answers?'}
        description={
          confirm === 'exit'
            ? 'This attempt will not be saved.'
            : `${answered} of ${questionIds.length} answered, ${flagged.length} marked for review.`
        }
        confirmLabel={confirm === 'exit' ? 'Yes, exit' : 'Yes, submit'}
        onConfirm={handleConfirm}
        onCancel={() => setConfirm(null)}
      />
      <LeaveGuard />
    </div>
  );
};
