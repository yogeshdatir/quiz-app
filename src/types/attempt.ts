import type { OptionValue, QuestionId, QuizId } from './quiz';

export type AttemptMode = 'full' | 'practice';
export type Answers = Record<QuestionId, OptionValue | null>; // null = skipped

export type Attempt = {
  id: string;
  quizId: QuizId;
  mode: AttemptMode;
  answers: Answers;
  startedAt: string; // ISO date
  finishedAt: string;
};
