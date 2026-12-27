import type { Attempt, Quiz } from '@/types';

export const getScore = (quiz: Quiz, { answers }: Attempt): number =>
  quiz.questions.filter((q) => answers[q.id] === q.correctOptionValue).length;
