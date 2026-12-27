import { Link } from 'react-router';
import type { HistoryRow } from './buildHistory';
import { formatTime } from '../quiz/utils';

const dateFormat = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export const AttemptList = ({ rows }: { rows: HistoryRow[] }) => (
  <ul className="flex flex-col gap-2">
    {[...rows]
      .reverse()
      .map(({ attempt, title, score, total, secondsUsed }) => (
        <li key={attempt.id}>
          <Link
            to={`/results/${attempt.id}`}
            className="flex justify-between p-3 border rounded-md"
          >
            <span>
              {dateFormat.format(new Date(attempt.finishedAt))} · {title}
              {attempt.mode === 'practice' && ' · Practice'}
            </span>
            <span>
              {score}/{total} · {formatTime(secondsUsed)}
            </span>
          </Link>
        </li>
      ))}
  </ul>
);
