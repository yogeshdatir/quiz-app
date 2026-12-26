import { cn } from '@/lib/utils';
import { Link, NavLink } from 'react-router';

export function Navbar() {
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'px-3 py-2 transition-colors',
      isActive ? 'font-bold border-b-2 border-white' : '',
    );

  return (
    <header>
      <nav className="flex justify-between items-center bg-gray-800 px-4 py-2 text-white">
        <Link
          to="/"
          style={{
            fontWeight: 'bold',
            fontSize: '1.25rem',
            textDecoration: 'none',
          }}
        >
          Quiz App
        </Link>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <NavLink to="/" className={getNavLinkClass} end>
            Library
          </NavLink>
          <NavLink to="/history" className={getNavLinkClass}>
            History
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
