import type { Quiz, QuizSession } from '@/types';

export const createPracticeSession = (
  quiz: Quiz,
  questionIds: string[],
): QuizSession => ({
  quizId: quiz.id,
  questionIds,
  optionOrder: Object.fromEntries(
    quiz.questions.map((q) => [q.id, q.options.map((o) => o.value)]),
  ),
  answers: Object.fromEntries(questionIds.map((id) => [id, null])),
  currentIndex: 0,
  startedAt: new Date().toISOString(),
  mode: 'practice',
  endsAt: null,
});
