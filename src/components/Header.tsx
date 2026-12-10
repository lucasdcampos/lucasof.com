import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

const links = [
  { name: 'Blog', href: '/blog' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 pt-6 text-[0.9375rem] sm:pt-10 sm:text-[1.0625rem]">
      <Link to="/" className="py-2 font-semibold">
        lucasof
      </Link>

      <nav className="flex items-center gap-3.5 sm:gap-6">
        {links.map(({ name, href }) => {
          // A post belongs to the blog, even though its URL is /post/...
          const inPost = href === '/blog' && pathname.startsWith('/post/');
          return (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                `py-2 ${isActive || inPost ? 'text-fg' : 'text-muted hover:text-fg'}`
              }
            >
              {name}
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="-mx-2.5 p-2.5 text-muted hover:text-fg"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="9" cy="9" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 1.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
