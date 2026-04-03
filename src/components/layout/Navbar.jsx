import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const { toggleTheme, isDark } = useTheme();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Feed', path: '/posts' },
    { name: 'Draft', path: '/posts/create' },
  ];

  return (
    <nav className="z-50 border-b border-zinc-100 dark:border-zinc-900 bg-[var(--bg)] transition-colors duration-300 sticky top-0">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          {/* Modern Logo Signature */}
          <Link to="/" className="group flex items-center space-x-0.5">
            <span className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-100 transition-colors">
              Flow
            </span>
            <span className="text-2xl font-black text-indigo-600 group-hover:animate-pulse">
              .
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Minimal Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-zinc-300 dark:text-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              aria-label="Toggle theme"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isDark ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-zinc-400 dark:text-zinc-500 focus:outline-none"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Feed */}
      {isMenuOpen && (
        <div className="md:hidden bg-[var(--bg)] border-t border-zinc-100 dark:border-zinc-900 pb-6 pt-2">
          <div className="px-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-zinc-400 dark:text-zinc-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={toggleTheme}
              className="text-sm font-medium text-zinc-400 dark:text-zinc-600"
            >
              Toggle {isDark ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
