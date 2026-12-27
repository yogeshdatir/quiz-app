import type { Quiz } from '@/types';

export const mockQuizzes: Quiz[] = [
  {
    id: 'quiz-1',
    title: 'React Quiz 1',
    minutes: 15,
    questions: [
      {
        id: 'question-1',
        topic: 'React Basics',
        text: 'What is React?',
        options: [
          {
            value: 'option-1',
            label: 'A JavaScript library for building user interfaces',
          },
          { value: 'option-2', label: 'A CSS framework' },
          { value: 'option-3', label: 'A database management system' },
          { value: 'option-4', label: 'A programming language' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'React is a JavaScript library for building user interfaces.',
      },
      {
        id: 'question-2',
        topic: 'React Basics',
        text: 'What is JSX in React?',
        options: [
          { value: 'option-1', label: 'A syntax extension for JavaScript' },
          { value: 'option-2', label: 'A CSS preprocessor' },
          { value: 'option-3', label: 'A database query language' },
          { value: 'option-4', label: 'A testing framework' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'JSX is a syntax extension for JavaScript that allows you to write HTML-like code within React components.',
      },
      {
        id: 'question-3',
        topic: 'React Basics',
        text: 'What is the purpose of the useState hook in React?',
        options: [
          { value: 'option-1', label: 'To manage component state' },
          { value: 'option-2', label: 'To perform side effects' },
          { value: 'option-3', label: 'To create context providers' },
          { value: 'option-4', label: 'To define prop types' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'The useState hook is used to manage state in function components.',
      },
    ],
  },
  {
    id: 'quiz-2',
    title: 'React Quiz 2',
    minutes: 15,
    questions: [
      {
        id: 'question-1',
        topic: 'Performance',
        text: 'What is the recommended way to optimize performance in React?',
        options: [
          { value: 'option-1', label: 'Use React.memo and useCallback' },
          {
            value: 'option-2',
            label: 'Avoid using React.memo and useCallback',
          },
          { value: 'option-3', label: 'Use setTimeout for all state updates' },
          { value: 'option-4', label: 'Directly manipulate the DOM' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'Using React.memo and useCallback helps optimize performance by preventing unnecessary re-renders.',
      },
      {
        id: 'question-2',
        topic: 'Performance',
        text: 'What is the purpose of the React Profiler?',
        options: [
          {
            value: 'option-1',
            label: 'To measure the performance of React components',
          },
          { value: 'option-2', label: 'To manage component state' },
          { value: 'option-3', label: 'To create context providers' },
          { value: 'option-4', label: 'To define prop types' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'The React Profiler is used to measure the performance of React components and identify performance bottlenecks.',
      },
      {
        id: 'question-3',
        topic: 'Performance',
        text: 'What is the purpose of the useMemo hook in React?',
        options: [
          { value: 'option-1', label: 'To memoize expensive calculations' },
          { value: 'option-2', label: 'To manage component state' },
          { value: 'option-3', label: 'To create context providers' },
          { value: 'option-4', label: 'To define prop types' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'The useMemo hook is used to memoize expensive calculations and optimize performance by preventing unnecessary recalculations.',
      },
    ],
  },
  {
    id: 'quiz-3',
    title: 'React Quiz 3',
    minutes: 15,
    questions: [
      {
        id: 'question-1',
        topic: 'React Hooks',
        text: 'What is the purpose of the useEffect hook in React?',
        options: [
          {
            value: 'option-1',
            label: 'To perform side effects in function components',
          },
          { value: 'option-2', label: 'To manage component state' },
          { value: 'option-3', label: 'To create context providers' },
          { value: 'option-4', label: 'To define prop types' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'The useEffect hook is used to perform side effects in function components, such as fetching data or subscribing to events.',
      },
      {
        id: 'question-2',
        topic: 'React Hooks',
        text: 'What is the purpose of the useCallback hook in React?',
        options: [
          {
            value: 'option-1',
            label: 'To memoize callback functions',
          },
          { value: 'option-2', label: 'To manage component state' },
          { value: 'option-3', label: 'To create context providers' },
          { value: 'option-4', label: 'To define prop types' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'The useCallback hook is used to memoize callback functions and prevent unnecessary re-creations of functions on each render.',
      },
      {
        id: 'question-3',
        topic: 'React Hooks',
        text: 'What is the purpose of the useRef hook in React?',
        options: [
          {
            value: 'option-1',
            label: 'To create a mutable reference that persists across renders',
          },
          { value: 'option-2', label: 'To manage component state' },
          { value: 'option-3', label: 'To create context providers' },
          { value: 'option-4', label: 'To define prop types' },
        ],
        correctOptionValue: 'option-1',
        explanation:
          'The useRef hook is used to create a mutable reference that persists across renders, commonly used to access DOM elements or store mutable values.',
      },
    ],
  },
];
