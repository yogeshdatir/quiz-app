import { Link } from 'react-router';

export const ResumeBanner = ({
  quizId,
  title,
}: {
  quizId: string;
  title: string;
}) => (
  <div
    role="status"
    className="flex justify-between items-center p-3 border-2 border-amber-400 rounded-md"
  >
    <p>{title} is in progress</p>
    <Link to={`/quiz/${quizId}`} className="px-4 py-2 border rounded-md">
      Resume
    </Link>
  </div>
);
