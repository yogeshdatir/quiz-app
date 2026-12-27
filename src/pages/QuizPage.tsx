import { formatTime } from '@/features/quiz/utils';
import { useQuizContext } from '@/context/QuizContext';
import { useEffect, useCallback } from 'react';
import { createFullSession } from '@/features/quiz/utils';
import { useCountdown } from '@/features/quiz/useCountDown';
import { RadioGroup } from '@/components/ui/radio-group';
import QuizOption from '@/features/quiz/QuizOption';
import { Button } from '@/components/ui/button';
import { usePersistedSession } from '@/features/quiz/usePersistedSession';

const QuizPage = () => {
  const { currentQuizIndex, quizzes } = useQuizContext().quizState;

  const currentQuiz = quizzes[currentQuizIndex] ?? undefined;

  const { session, setSession, clearSession } = usePersistedSession(
    currentQuiz.id,
    () => createFullSession(currentQuiz),
  );

  const handleSubmit = useCallback(() => {
    // Implement your submit logic here
    clearSession();
  }, [clearSession]);

  const secondsLeft = useCountdown(session.endsAt);

  useEffect(() => {
    if (secondsLeft === 0) handleSubmit();
  }, [secondsLeft, handleSubmit]);

  return (
    <div className="flex flex-col flex-1">
      <div className="flex justify-between items-center pb-[10%]">
        <span className="text-muted-foreground">
          Question {session.currentIndex + 1} of {session.questionIds.length}
        </span>
        <span className="p-2 border-2 border-gray-400 rounded font-mono">
          {
            <span>
              {secondsLeft === null ? 'Practice' : formatTime(secondsLeft)}
            </span>
          }
        </span>
      </div>
      <div className="flex flex-col gap-6 pb-[5%]">
        <h3 className="mb-4 font-semibold text-lg">
          {currentQuiz?.questions[session.currentIndex].text}
        </h3>
        <RadioGroup
          key={session.currentIndex}
          value={session.answers[session.currentIndex] ?? ''}
          onValueChange={(value) =>
            setSession({
              ...session,
              answers: {
                ...session.answers,
                [session.currentIndex]: value,
              },
            })
          }
          defaultValue={session.answers[session.currentIndex] ?? ''}
          className="flex flex-col gap-6"
        >
          {currentQuiz?.questions[session.currentIndex].options.map(
            (option) => (
              <QuizOption
                key={option.value}
                value={option.value}
                id={option.value}
                label={option.label}
              />
            ),
          )}
        </RadioGroup>
      </div>
      <div className="flex justify-between items-center">
        <Button
          disabled={session.currentIndex === 0}
          onClick={() =>
            setSession({
              ...session,
              currentIndex: session.currentIndex - 1,
            })
          }
        >
          Previous
        </Button>
        <p>
          {session.currentIndex + 1} of {session.questionIds.length} answered
        </p>
        <Button
          disabled={session.currentIndex === session.questionIds.length - 1}
          onClick={() =>
            setSession({
              ...session,
              currentIndex: session.currentIndex + 1,
            })
          }
        >
          Next
        </Button>
      </div>
      <div className="flex justify-between items-center mt-auto">
        <Button>Exit test</Button>
        <Button>Submit</Button>
      </div>
    </div>
  );
};

export default QuizPage;
