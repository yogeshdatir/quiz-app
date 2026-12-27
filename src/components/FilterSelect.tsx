import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export type FilterOption = { value: string; label: string };

type FilterSelectProps = {
  label: string;
  allLabel: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
};

export const FilterSelect = ({
  label,
  allLabel,
  options,
  value,
  onChange,
}: FilterSelectProps) => {
  const items: FilterOption[] = [{ value: 'all', label: allLabel }, ...options];

  return (
    <Select
      items={items}
      value={value}
      onValueChange={(next) => next && onChange(String(next))}
    >
      <SelectTrigger aria-label={label} className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
