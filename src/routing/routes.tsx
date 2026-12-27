import { createBrowserRouter } from 'react-router';
import { HistoryPage } from '../pages/HistoryPage';
import { LibraryPage } from '../pages/LibraryPage';
import QuizPage from '../pages/QuizPage';
import { FocusLayout } from './FocusLayout';
import { RootLayout } from './RootLayout';
import { ResultsPage } from '@/pages/ResultsPage';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <LibraryPage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'results/:id', element: <ResultsPage /> },
      { path: '*', element: <div>Not Found</div> },
    ],
  },
  {
    element: <FocusLayout />,
    children: [{ path: 'quiz/:quizId', element: <QuizPage /> }],
  },
]);
