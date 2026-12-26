import type { RouteObject } from 'react-router';
import { RootLayout } from './RootLayout';
import { LibraryPage } from '../pages/LibraryPage';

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
        path: '*',
        element: <div>Not Found</div>,
      },
    ],
  },
];
