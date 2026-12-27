import type { ImportStatus, Quiz } from '@/types';
import { parseQuiz } from './parseQuiz';

const files = import.meta.glob<string>('/quizzes/tests/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const importQuizzes = (): { quizzes: Quiz[]; status: ImportStatus } => {
  const quizzes: Quiz[] = [];
  const errors: ImportStatus['errors'] = [];

  for (const [path, raw] of Object.entries(files)) {
    const file = path.split('/').pop() ?? path;
    try {
      quizzes.push(parseQuiz(file.replace(/\.md$/, ''), raw));
    } catch (error) {
      errors.push({
        file,
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  quizzes.sort((a, b) =>
    a.id.localeCompare(b.id, undefined, { numeric: true }),
  );

  const questionCount = quizzes.reduce((sum, q) => sum + q.questions.length, 0);
  return {
    quizzes,
    status: { quizCount: quizzes.length, questionCount, errors },
  };
};
