import type { TopicMiss } from '@/types';

export const WeakTopics = ({ topics }: { topics: TopicMiss[] }) => (
  <section>
    <h2 className="font-semibold text-xl">Weak topics</h2>
    <ul>
      {topics.map(({ topic, misses }) => (
        <li key={topic} className="flex justify-between">
          <span>{topic}</span>
          <span>{misses} misses</span>
        </li>
      ))}
    </ul>
  </section>
);
