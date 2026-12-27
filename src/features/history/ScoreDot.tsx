import { getStatus } from '@/features/results/status';

const FILL = {
  pass: 'var(--color-green-400)',
  borderline: 'var(--color-amber-400)',
  fail: 'var(--color-red-400)',
  practice: 'var(--color-blue-400)',
} as const;

type ScoreDotProps = {
  cx?: number;
  cy?: number;
  payload?: { id: string; percent: number };
};

export const renderScoreDot = ({ cx, cy, payload }: ScoreDotProps) => (
  <circle
    key={payload?.id}
    cx={cx}
    cy={cy}
    r={5}
    fill={FILL[getStatus(payload?.percent ?? 0, 100, 'full')]}
    stroke="var(--background)"
    strokeWidth={2}
  />
);
