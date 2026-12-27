import { Label } from '@/components/ui/label';
import { RadioGroupItem } from '@/components/ui/radio-group';
import { Markdown } from './Markdown';

type QuizOptionProps = { value: string; id: string; label: string };

const QuizOption = ({ value, id, label }: QuizOptionProps) => (
  <Label
    htmlFor={id}
    className="flex items-center gap-3 hover:bg-accent p-3 border rounded-md cursor-pointer"
  >
    <RadioGroupItem value={value} id={id} />
    <Markdown inline>{label}</Markdown>
  </Label>
);

export default QuizOption;
