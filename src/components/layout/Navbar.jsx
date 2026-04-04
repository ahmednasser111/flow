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
    <nav className="z-50 sticky top-0 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl transition-all duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Modern Logo Signature */}
          <Link to="/" className="group flex items-center space-x-2 transition-transform duration-200 hover:scale-105">
            <div className="flex items-baseline">
              <span className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
                Flow
              </span>
              <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-all duration-300">
                .
              </span>
            </div>
            <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'} group-hover:scale-150 transition-all duration-300`}></div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-white bg-indigo-600 shadow-lg'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <div className="absolute inset-0 rounded-lg bg-indigo-600 opacity-10 blur-sm"></div>
                )}
              </Link>
            ))}
            
            {/* Enhanced Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all duration-200 hover:scale-110 group"
              aria-label="Toggle theme"
            >
              <div className="relative">
                {isDark ? (
                  <svg className="w-5 h-5 text-amber-400 group-hover:text-amber-300 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-9m9 4h-9m5.657-5.657a2 2 0 00-2.828 0l-8.486 8.485a7.967 7.967 0 01-1.693 1.014" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-indigo-500 group-hover:text-indigo-600 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646 9.003 9.003 0 00-8.354 5.646z" />
                  </svg>
                )}
                <div className={`absolute inset-0 rounded-full ${isDark ? 'bg-amber-400/20' : 'bg-indigo-500/20'} blur-md group-hover:scale-150 transition-all duration-300`}></div>
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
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
