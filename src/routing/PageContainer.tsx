import type { ReactNode } from 'react';

export const PageContainer = ({ children }: { children: ReactNode }) => (
  <main className="flex flex-col flex-1 mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full max-w-7xl">
    {children}
  </main>
);
