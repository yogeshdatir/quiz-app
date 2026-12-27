import type { Quiz } from '@/types';

export const getTechOptions = (quizzes: Quiz[]) =>
  [...new Set(quizzes.map((q) => q.tech))]
    .sort()
    .map((tech) => ({ value: tech, label: tech }));

export const filterByTech = (quizzes: Quiz[], tech: string): Quiz[] =>
  tech === 'all' ? quizzes : quizzes.filter((q) => q.tech === tech);
