import { getScore } from '@/features/attempts/getScore';
import type { Attempt, HistoryFilter, Quiz, TopicMiss } from '@/types';

export type HistoryRow = {
  attempt: Attempt;
  title: string;
  score: number;
  total: number;
  secondsUsed: number;
};

export const buildHistory = (
  quizzes: Quiz[],
  attempts: Attempt[],
  filter: HistoryFilter,
) => {
  const quizById = new Map(quizzes.map((quiz) => [quiz.id, quiz]));
  const rows: HistoryRow[] = [];
  const misses = new Map<string, number>();

  const selected = attempts
    .filter((a) => filter === 'all' || a.quizId === filter)
    .sort((a, b) => a.finishedAt.localeCompare(b.finishedAt));

  for (const attempt of selected) {
    const quiz = quizById.get(attempt.quizId);
    if (!quiz) continue; // quiz file was removed or renamed

    rows.push({
      attempt,
      title: quiz.title,
      score: getScore(quiz, attempt),
      total:
        attempt.mode === 'full'
          ? quiz.questions.length
          : Object.keys(attempt.answers).length,
      secondsUsed: Math.round(
        (Date.parse(attempt.finishedAt) - Date.parse(attempt.startedAt)) / 1000,
      ),
    });

    if (attempt.mode !== 'full') continue;
    for (const q of quiz.questions) {
      if (attempt.answers[q.id] !== q.correctOptionValue) {
        misses.set(q.topic, (misses.get(q.topic) ?? 0) + 1);
      }
    }
  }

  const weakTopics: TopicMiss[] = [...misses]
    .map(([topic, count]) => ({ topic, misses: count }))
    .sort((a, b) => b.misses - a.misses)
    .slice(0, 5);

  return { rows, weakTopics };
};
