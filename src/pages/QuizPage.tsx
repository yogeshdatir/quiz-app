import { Navigate, useParams } from 'react-router';
import { importQuizzes } from '@/features/import/importQuizzes';
import { QuizRunner } from '@/features/quiz/QuizRunner';

const { quizzes } = importQuizzes();

const QuizPage = () => {
  const { quizId } = useParams<{ quizId: string }>();
  const quiz = quizzes.find((q) => q.id === quizId);

  if (!quiz) return <Navigate to="/" replace />;
  return <QuizRunner key={quiz.id} quiz={quiz} />;
};

export default QuizPage;
