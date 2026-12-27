import { parse } from 'yaml';
import type { Question, Quiz } from '@/types';

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/;
const OPTION = /^- \[( |x)\] (.+)$/;

const splitQuestions = (body: string): string[][] => {
  const blocks: string[][] = [];
  let inFence = false;

  for (const line of body.split('\n')) {
    if (line.startsWith('```')) inFence = !inFence;
    if (!inFence && line.startsWith('## ')) blocks.push([]);
    else blocks.at(-1)?.push(line);
  }
  return blocks;
};

const parseQuestion = (lines: string[], index: number): Question => {
  const id = `q${index + 1}`;
  const text: string[] = [];
  const explanation: string[] = [];
  const options: Question['options'] = [];
  const correct: string[] = [];
  let topic = 'General';
  let inFence = false;

  for (const line of lines) {
    if (line.startsWith('```')) inFence = !inFence;
    const option = inFence ? null : OPTION.exec(line);

    if (option) {
      const optionValue = String.fromCharCode(97 + options.length); // a, b, c...
      options.push({ value: optionValue, label: option[2] });
      if (option[1] === 'x') correct.push(optionValue);
    } else if (!inFence && options.length && line.startsWith('>')) {
      explanation.push(line.replace(/^> ?/, ''));
    } else if (!inFence && !text.join('').trim() && line.startsWith('topic:')) {
      topic = line.slice('topic:'.length).trim();
    } else if (!options.length) {
      text.push(line);
    }
  }

  if (!text.join('').trim()) throw new Error(`${id} has no question text`);
  if (options.length < 2) throw new Error(`${id} needs at least 2 options`);
  if (correct.length !== 1)
    throw new Error(`${id} needs exactly 1 correct option`);

  return {
    id,
    topic,
    text: text.join('\n').trim(),
    options,
    correctOptionValue: correct[0],
    explanation: explanation.join('\n').trim(),
  };
};

export const parseQuiz = (id: string, raw: string): Quiz => {
  const match = FRONTMATTER.exec(raw.replace(/\r\n/g, '\n'));
  if (!match) throw new Error('Missing frontmatter');

  const meta = parse(match[1]) as {
    title?: unknown;
    minutes?: unknown;
    tech?: unknown;
  } | null;
  const title = meta?.title;
  const minutes = meta?.minutes;
  if (typeof title !== 'string') throw new Error('Missing title');
  if (typeof minutes !== 'number' || minutes <= 0)
    throw new Error('Invalid minutes');

  const questions = splitQuestions(match[2]).map(parseQuestion);
  if (!questions.length) throw new Error('No questions found');

  const tech = typeof meta?.tech === 'string' ? meta.tech : 'General';
  return { id, title, tech, minutes, questions };
};
