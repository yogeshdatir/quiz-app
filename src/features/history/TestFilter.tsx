import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { HistoryFilter, Quiz } from '@/types';

type TestFilterProps = {
  quizzes: Quiz[];
  value: HistoryFilter;
  onChange: (value: HistoryFilter) => void;
};

export const TestFilter = ({ quizzes, value, onChange }: TestFilterProps) => {
  // Base UI uses `items` to show the label, not the raw ID
  const items = [
    { value: 'all', label: 'All tests' },
    ...quizzes.map(({ id, title }) => ({ value: id, label: title })),
  ];

  return (
    <Select
      items={items}
      value={value}
      onValueChange={(next) => next && onChange(next as HistoryFilter)}
    >
      <SelectTrigger aria-label="Filter by test" className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
