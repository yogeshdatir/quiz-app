import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';

export function RootLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Full-width header background with centered inner container */}
      <header className="border-b">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <Navbar />
        </div>
      </header>

      {/* Responsive main content container */}
      <main className="flex flex-col flex-1 mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full max-w-7xl">
        <Outlet />
      </main>
    </div>
  );
}
