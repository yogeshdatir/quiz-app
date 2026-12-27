import type { Attempt, Quiz, QuizSummary } from '@/types';

const getScore = (quiz: Quiz, { answers }: Attempt): number =>
  quiz.questions.filter((q) => answers[q.id] === q.correctOptionValue).length;

export const toQuizSummary = (quiz: Quiz, attempts: Attempt[]): QuizSummary => {
  const full = attempts
    .filter((a) => a.quizId === quiz.id && a.mode === 'full')
    .sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));
  const scores = full.map((a) => getScore(quiz, a));

  return {
    id: quiz.id,
    title: quiz.title,
    tech: quiz.tech,
    questionCount: quiz.questions.length,
    minutes: quiz.minutes,
    attemptCount: full.length,
    firstScore: scores[0] ?? null,
    bestScore: scores.length ? Math.max(...scores) : null,
    lastAttemptAt: full.at(-1)?.finishedAt ?? null,
  };
};
