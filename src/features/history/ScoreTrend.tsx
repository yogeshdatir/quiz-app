import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { HistoryRow } from './buildHistory';
import { formatDateTime } from './formatters';
import { renderScoreDot } from './ScoreDot';

const config = {
  percent: { label: 'Score %', color: 'var(--chart-1)' },
} satisfies ChartConfig;

export const ScoreTrend = ({ rows }: { rows: HistoryRow[] }) => {
  const data = rows
    .filter(({ attempt }) => attempt.mode === 'full')
    .map(({ attempt, title, score, total }, i) => ({
      id: attempt.id,
      number: i + 1,
      percent: Math.round((score / total) * 100),
      title: `${title} · ${formatDateTime(attempt.finishedAt)}`,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Score trend</CardTitle>
        <CardDescription>
          Full attempts, oldest first. Green ≥ 70%, amber 50–69%, red below 50%.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="w-full h-56 aspect-auto">
          <AreaChart data={data} margin={{ top: 8, right: 12, left: -16 }}>
            <defs>
              <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-percent)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-percent)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="number" tickLine={false} axisLine={false} />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 50, 70, 100]}
              tickFormatter={(v: number) => `${v}%`}
              tickLine={false}
              axisLine={false}
            />
            <ReferenceLine
              y={70}
              strokeDasharray="4 4"
              stroke="var(--muted-foreground)"
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(_, payload) => payload?.[0]?.payload.title}
                />
              }
            />
            <Area
              dataKey="percent"
              type="monotone"
              stroke="var(--color-percent)"
              strokeWidth={2}
              fill="url(#scoreFill)"
              dot={renderScoreDot}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
