import { getStatus } from '@/features/results/status';
import type { HistoryRow } from './buildHistory';

export const SummaryTiles = ({ rows }: { rows: HistoryRow[] }) => {
  const full = rows.filter((r) => r.attempt.mode === 'full');
  const percent = (value: number): string =>
    full.length ? `${Math.round((value / full.length) * 100)}%` : '–';

  const tiles = [
    { label: 'Tests taken', value: String(full.length) },
    {
      label: 'Average score',
      value: percent(full.reduce((sum, r) => sum + r.score / r.total, 0)),
    },
    {
      label: 'Pass rate',
      value: percent(
        full.filter((r) => getStatus(r.score, r.total, 'full') === 'pass')
          .length,
      ),
    },
  ];

  return (
    <dl className="gap-2 grid grid-cols-3">
      {tiles.map(({ label, value }) => (
        <div key={label} className="p-4 border rounded-md">
          <dt className="text-muted-foreground text-sm">{label}</dt>
          <dd className="font-semibold tabular-nums text-2xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
};
