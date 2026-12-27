import type { Attempt } from './attempt';
import type { OptionValue, Question, QuizId } from './quiz';

export type QuizSummary = {
  id: QuizId;
  title: string;
  tech: string;
  questionCount: number;
  minutes: number;
  attemptCount: number;
  firstScore: number | null;
  bestScore: number | null;
  lastAttemptAt: string | null;
};

export type ImportStatus = {
  quizCount: number;
  questionCount: number;
  errors: { file: string; message: string }[];
};

export type QuestionReview = {
  question: Question;
  selectedOptionId: OptionValue | null;
  isCorrect: boolean;
};

export type AttemptResult = {
  attempt: Attempt;
  score: number;
  total: number;
  secondsUsed: number;
  changeFromLast: number | null;
  reviews: QuestionReview[];
};

export type TopicMiss = { topic: string; misses: number; asked: number };
export type ReviewFilter = 'all' | 'wrong';
export type HistoryFilter = 'all' | QuizId;
