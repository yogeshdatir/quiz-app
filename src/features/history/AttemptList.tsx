import { AttemptRow } from './AttemptRow';
import type { HistoryRow } from './buildHistory';

export const AttemptList = ({ rows }: { rows: HistoryRow[] }) => (
  <ul className="flex flex-col gap-2">
    {[...rows].reverse().map((row) => (
      <li key={row.attempt.id}>
        <AttemptRow row={row} />
      </li>
    ))}
  </ul>
);
