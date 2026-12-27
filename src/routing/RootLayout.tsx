import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { PageContainer } from './PageContainer';

export function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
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
