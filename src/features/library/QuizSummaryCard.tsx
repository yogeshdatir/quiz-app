import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { QuizSummary } from '@/pages/LibraryPage';
import { Link } from 'react-router';

interface Props {
  quizSummary: QuizSummary;
}

const QuizSummaryCard = ({ quizSummary }: Props) => {
  return (
    <Card className="p-4">
      <CardContent className="flex flex-row justify-between items-center px-0">
        <div>
          <p>{quizSummary.title}</p>
          <p className="text-muted-foreground text-xs">
            {quizSummary.questionCount} Q · {quizSummary.minutes} min · best{' '}
            {quizSummary.bestScore}
          </p>
        </div>
        <Link to={`/quiz/${quizSummary.id}`}>
          <Button>Start Quiz</Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default QuizSummaryCard;
