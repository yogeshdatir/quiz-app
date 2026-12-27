import type { RouteObject } from 'react-router';
import { RootLayout } from './RootLayout';
import { LibraryPage } from '../pages/LibraryPage';
import QuizPage from '../pages/QuizPage';

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <LibraryPage />,
      },
      {
        path: 'quiz/:quizId',
        element: <QuizPage />,
      },
      {
        path: '*',
        element: <div>Not Found</div>,
      },
    ],
  },
];
