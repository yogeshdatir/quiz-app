import { getScore } from '@/features/attempts/getScore';
import type { Attempt, AttemptResult, Quiz } from '@/types';

export const buildResult = (
  quiz: Quiz,
  attempt: Attempt,
  all: Attempt[],
): AttemptResult => {
  const reviews = quiz.questions
    .filter((question) => question.id in attempt.answers) // practice has a subset
    .map((question) => {
      const selected = attempt.answers[question.id];
      return {
        question,
        selectedOptionId: selected,
        isCorrect: selected === question.correctOptionValue,
      };
    });

  const score = getScore(quiz, attempt);
  const previous = all
    .filter(
      (a) =>
        a.quizId === quiz.id &&
        a.mode === 'full' &&
        a.finishedAt < attempt.finishedAt,
    )
    .sort((a, b) => a.finishedAt.localeCompare(b.finishedAt))
    .at(-1);

  return {
    attempt,
    score,
    total: reviews.length,
    secondsUsed: Math.round(
      (Date.parse(attempt.finishedAt) - Date.parse(attempt.startedAt)) / 1000,
    ),
    changeFromLast:
      attempt.mode === 'full' && previous
        ? score - getScore(quiz, previous)
        : null,
    reviews,
  };
};
