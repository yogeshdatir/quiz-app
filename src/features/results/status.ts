import type { AttemptMode } from '@/types';

export type ResultStatus = 'pass' | 'borderline' | 'fail' | 'practice';

export const getStatus = (
  score: number,
  total: number,
  mode: AttemptMode,
): ResultStatus => {
  if (mode === 'practice') return 'practice';
  const percent: number = (score / total) * 100;
  if (percent >= 70) return 'pass';
  return percent >= 50 ? 'borderline' : 'fail';
};

// full class names, so Tailwind can detect them
export const STATUS_STYLES: Record<
  ResultStatus,
  { label: string; text: string; border: string }
> = {
  pass: { label: 'Pass', text: 'text-green-400', border: 'border-l-green-400' },
  borderline: {
    label: 'Borderline',
    text: 'text-amber-400',
    border: 'border-l-amber-400',
  },
  fail: { label: 'Fail', text: 'text-red-400', border: 'border-l-red-400' },
  practice: {
    label: 'Practice',
    text: 'text-blue-400',
    border: 'border-l-blue-400',
  },
};
