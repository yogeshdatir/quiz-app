import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { PageContainer } from './PageContainer';

export function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="top-0 z-50 sticky bg-background/95 supports-backdrop-filter:bg-background/60 backdrop-blur border-b">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Navbar />
        </div>
      </header>
      <PageContainer>
        <Outlet />
      </PageContainer>
    </div>
  );
}
