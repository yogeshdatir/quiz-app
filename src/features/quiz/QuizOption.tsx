import { RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

interface Props {
  value: string;
  id: string;
  label: string;
}

const QuizOption = ({ value, id, label }: Props) => {
  return (
    <Label
      htmlFor={id}
      className="flex items-center gap-3 hover:bg-accent p-3 border rounded-md cursor-pointer"
    >
      <RadioGroupItem value={value} id={id} />
      <span>{label}</span>
    </Label>
  );
};

export default QuizOption;
