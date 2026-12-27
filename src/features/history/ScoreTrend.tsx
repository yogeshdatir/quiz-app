import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { HistoryRow } from './buildHistory';

const config = {
  percent: { label: 'Score %', color: 'var(--chart-1)' },
} satisfies ChartConfig;

export const ScoreTrend = ({ rows }: { rows: HistoryRow[] }) => {
  const data = rows
    .filter(({ attempt }) => attempt.mode === 'full')
    .map(({ score, total }, i) => ({
      attempt: i + 1,
      percent: Math.round((score / total) * 100),
    }));

  return (
    <ChartContainer config={config} className="w-full h-48">
      <LineChart data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="attempt" />
        <YAxis domain={[0, 100]} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line dataKey="percent" stroke="var(--color-percent)" strokeWidth={2} />
      </LineChart>
    </ChartContainer>
  );
};
