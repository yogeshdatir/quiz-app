import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Markdown } from '@/features/quiz/Markdown';
import type { QuestionReview } from '@/types';

export const ReviewItem = ({
  review,
  number,
}: {
  review: QuestionReview;
  number: number;
}) => {
  const { question, selectedOptionId, isCorrect } = review;
  const status = isCorrect
    ? '✓ Correct'
    : selectedOptionId === null
      ? '– Skipped'
      : '✗ Wrong';

  return (
    <AccordionItem value={question.id}>
      <AccordionTrigger>
        Q{number} · {question.topic} · {status}
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-3">
        <Markdown>{question.text}</Markdown>
        <ul className="flex flex-col gap-2">
          {question.options.map(({ value, label }) => (
            <li key={value} className="p-2 border rounded-md">
              <Markdown inline>{label}</Markdown>
              {value === question.correctOptionValue && (
                <strong> · Correct answer</strong>
              )}
              {value === selectedOptionId && <em> · Your answer</em>}
            </li>
          ))}
        </ul>
        <div className="text-muted-foreground">
          <Markdown>{question.explanation}</Markdown>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
