import type { Answers } from './attempt';
import type { OptionValue, QuestionId, QuizId } from './quiz';

type BaseSession = {
  quizId: QuizId;
  questionIds: QuestionId[];
  optionOrder: Record<QuestionId, OptionValue[]>;
  answers: Answers;
  currentIndex: number;
  startedAt: string;
  flagged?: QuestionId[];
};

export type QuizSession =
  | (BaseSession & { mode: 'full'; endsAt: string })
  | (BaseSession & { mode: 'practice'; endsAt: null });
