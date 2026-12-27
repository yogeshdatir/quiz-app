import { Link } from 'react-router';
import type { HistoryRow } from './buildHistory';
import { formatDateTime, formatDuration } from './formatters';
import { getStatus, STATUS_STYLES } from '../results/status';

export const AttemptRow = ({ row }: { row: HistoryRow }) => {
  const { attempt, title, score, total, secondsUsed } = row;

  const { label, text, border } =
    STATUS_STYLES[getStatus(score, total, attempt.mode)];

  return (
    <Link
      to={`/results/${attempt.id}`}
      className={`flex items-center justify-between gap-4 rounded-md border border-l-4 p-3 hover:bg-accent ${border}`}
    >
      <div>
        <p>
          {title}
          {attempt.mode === 'practice' && ' · Practice'}
        </p>
        <p className="text-muted-foreground text-sm">
          {formatDateTime(attempt.finishedAt)}
        </p>
      </div>
      <div className="tabular-nums text-right">
        <p className={`font-semibold ${text}`}>
          {label} · {score}/{total} ({Math.round((score / total) * 100)}%)
        </p>
        <p className="text-muted-foreground text-sm">
          Took {formatDuration(secondsUsed)}
        </p>
      </div>
    </Link>
  );
};
