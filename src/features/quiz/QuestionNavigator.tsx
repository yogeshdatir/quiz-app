import { Button } from '@/components/ui/button';
import type { Answers, QuestionId } from '@/types';

type QuestionNavigatorProps = {
  questionIds: QuestionId[];
  answers: Answers;
  currentIndex: number;
  onSelect: (index: number) => void;
  flagged: QuestionId[];
};

export const QuestionNavigator = ({
  questionIds,
  answers,
  currentIndex,
  onSelect,
  flagged,
}: QuestionNavigatorProps) => (
  <nav aria-label="Questions" className="flex flex-col gap-2">
    <div className="flex flex-wrap gap-2">
      {questionIds.map((id, index) => {
        const isAnswered = answers[id] !== null;
        const isCurrent = index === currentIndex;
        const isMarked = flagged.includes(id);

        return (
          <Button
            key={id}
            size="icon"
            variant={isAnswered ? 'default' : 'outline'}
            className={
              isCurrent
                ? 'ring-2 ring-ring ring-offset-2 ring-offset-background'
                : ''
            }
            aria-current={isCurrent ? 'step' : undefined}
            aria-label={`Question ${index + 1}, ${isAnswered ? 'answered' : 'unanswered'}${isMarked ? ', marked for review' : ''}`}
            onClick={() => onSelect(index)}
          >
            {index + 1}
            {isMarked && ' ⚑'}
          </Button>
        );
      })}
    </div>
    <p className="text-muted-foreground text-sm">
      Filled = answered · Outline = unanswered · Ring = current · ⚑ = marked for
      review
    </p>
  </nav>
);
