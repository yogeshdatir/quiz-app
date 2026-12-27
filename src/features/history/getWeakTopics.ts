import type { Attempt, Quiz, TopicMiss } from '@/types';

export const getWeakTopics = (
  quizzes: Quiz[],
  attempts: Attempt[],
): TopicMiss[] => {
  const quizById = new Map(quizzes.map((quiz) => [quiz.id, quiz]));
  const stats = new Map<string, TopicMiss>();

  for (const attempt of attempts.filter((a) => a.mode === 'full')) {
    for (const q of quizById.get(attempt.quizId)?.questions ?? []) {
      const stat = stats.get(q.topic) ?? {
        topic: q.topic,
        misses: 0,
        asked: 0,
      };
      stat.asked += 1;
      if (attempt.answers[q.id] !== q.correctOptionValue) stat.misses += 1;
      stats.set(q.topic, stat);
    }
  }

  return [...stats.values()]
    .filter((s) => s.misses > 0)
    .sort(
      (a, b) => b.misses / b.asked - a.misses / a.asked || b.asked - a.asked,
    )
    .slice(0, 5);
};
