import type { Answers, QuestionId } from '@/types';

export const findNextUnanswered = (
  ids: QuestionId[],
  answers: Answers,
  current: number,
): number | null => {
  for (let step = 1; step < ids.length; step++) {
    const index = (current + step) % ids.length; // wraps to the start
    if (answers[ids[index]] === null) return index;
  }
  return null;
};
