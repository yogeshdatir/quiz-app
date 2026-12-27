import { getStatus, STATUS_STYLES } from '@/features/results/status';
import type { TopicMiss } from '@/types';

const TopicRow = ({ topic, misses, asked }: TopicMiss) => {
  const accuracy: number = Math.round(((asked - misses) / asked) * 100);
  const { text } = STATUS_STYLES[getStatus(asked - misses, asked, 'full')];

  return (
    <li className="flex flex-col gap-2 p-3 border rounded-md">
      <div className="flex justify-between">
        <span className="font-medium">{topic}</span>
        <span className={`tabular-nums ${text}`}>{accuracy}% correct</span>
      </div>
      {/* bg-current takes the status text color */}
      <div aria-hidden="true" className={`h-2 rounded-full bg-muted ${text}`}>
        <div
          className="bg-current rounded-full h-full"
          style={{ width: `${accuracy}%` }}
        />
      </div>
      <p className="text-muted-foreground text-sm">
        Missed {misses} of {asked}
        {asked < 3 && ' · too few to judge'}
      </p>
    </li>
  );
};

export const WeakTopics = ({ topics }: { topics: TopicMiss[] }) => (
  <section className="flex flex-col gap-2">
    <h2 className="font-semibold text-xl">Weak topics</h2>
    {topics.length === 0 ? (
      <p className="text-muted-foreground">No missed topics yet.</p>
    ) : (
      <ul className="gap-2 grid sm:grid-cols-2">
        {topics.map((t) => (
          <TopicRow key={t.topic} {...t} />
        ))}
      </ul>
    )}
  </section>
);
