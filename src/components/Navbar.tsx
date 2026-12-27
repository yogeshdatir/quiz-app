import { cn } from '@/lib/utils';
import { Link, NavLink } from 'react-router';

export function Navbar() {
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'px-3 py-2 hover:text-white/80 transition-colors',
      isActive ? 'font-bold border-b-2 border-white' : '',
    );

  return (
    <nav className="flex justify-between items-center py-2 text-white">
      <Link to="/" className="font-bold text-xl no-underline">
        Quiz App
      </Link>

      <div className="flex items-center gap-4">
        <NavLink to="/" className={getNavLinkClass} end>
          Library
        </NavLink>
        <NavLink to="/history" className={getNavLinkClass}>
          History
        </NavLink>
      </div>
    </nav>
  );
}
