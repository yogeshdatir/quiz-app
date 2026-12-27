import { Link } from 'react-router';
import { getStatus, STATUS_STYLES } from '@/features/results/status';
import type { QuizSummary } from '@/types';

type Props = { quizSummary: QuizSummary; disabled: boolean };

const QuizSummaryCard = ({ quizSummary, disabled }: Props) => {
  const { id, title, questionCount, minutes, firstScore, bestScore } =
    quizSummary;
  const style =
    bestScore === null
      ? null
      : STATUS_STYLES[getStatus(bestScore, questionCount, 'full')];

  return (
    <div
      className={`flex items-center justify-between rounded-md border border-l-4 p-4 ${style?.border ?? ''}`}
    >
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-muted-foreground text-sm">
          {questionCount} questions · {minutes} min
        </p>
        <p className={`text-sm ${style?.text ?? 'text-muted-foreground'}`}>
          {style
            ? `${style.label} · First ${firstScore} · Best ${bestScore}`
            : 'Not attempted'}
        </p>
      </div>
      {disabled ? (
        <span
          aria-disabled="true"
          className="opacity-50 px-4 py-2 border rounded-md"
        >
          Start
        </span>
      ) : (
        <Link
          to={`/quiz/${id}`}
          className="inline-block hover:bg-accent px-4 py-2 border rounded-md transition-colors hover:text-accent-foreground"
        >
          Start
        </Link>
      )}
    </div>
  );
};

export default QuizSummaryCard;
