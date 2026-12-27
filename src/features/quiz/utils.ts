import type { Answers, Quiz, QuizSession } from '@/types';

export const createFullSession = (quiz: Quiz): QuizSession => {
  const now: number = Date.now();
  const questionIds: string[] = quiz.questions.map(({ id }) => id);
  const answers: Answers = Object.fromEntries(
    questionIds.map((id) => [id, null]),
  );

  const optionOrder =
    quiz.questions.reduce(
      (acc, question) => {
        acc[question.id] = question.options.map((option) => option.value);
        return acc;
      },
      {} as QuizSession['optionOrder'],
    ) ?? {};

  return {
    quizId: quiz.id,
    questionIds,
    optionOrder,
    answers,
    currentIndex: 0,
    startedAt: new Date(now).toISOString(),
    mode: 'full',
    endsAt: new Date(now + quiz.minutes * 60_000).toISOString(),
  };
};

export const formatTime = (totalSeconds: number): string => {
  const minutes: number = Math.floor(totalSeconds / 60);
  const seconds: number = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
};
