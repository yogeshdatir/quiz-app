import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import type { HistoryFilter, Quiz } from '@/types';

type TestFilterProps = {
  quizzes: Quiz[];
  value: HistoryFilter;
  onChange: (value: HistoryFilter) => void;
};

export const TestFilter = ({ quizzes, value, onChange }: TestFilterProps) => (
  <NativeSelect
    aria-label="Test"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    <NativeSelectOption value="all">All tests</NativeSelectOption>
    {quizzes.map(({ id, title }) => (
      <NativeSelectOption key={id} value={id}>
        {title}
      </NativeSelectOption>
    ))}
  </NativeSelect>
);
