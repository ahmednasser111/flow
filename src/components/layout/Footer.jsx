import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const Footer = () => {
  const { isDark } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          {/* Modern Brand Mark */}
          <div className="flex items-center space-x-2 group">
            <div className="flex items-baseline">
              <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
                Flow
              </span>
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300 transition-all duration-300">
                .
              </span>
            </div>
            <div className={`w-2 h-2 rounded-full ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'} group-hover:scale-150 transition-all duration-300`}></div>
          </div>

          {/* Enhanced Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link 
              to="/" 
              className="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-white hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-all duration-200"
            >
              Home
            </Link>
            <Link 
              to="/posts" 
              className="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-white hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-all duration-200"
            >
              Feed
            </Link>
            <Link 
              to="/posts/create" 
              className="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-white hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-all duration-200"
            >
              Drafts
            </Link>
          </div>

          {/* Enhanced Copyright */}
          <div className="text-sm text-zinc-500 dark:text-zinc-400 transition-colors duration-300">
            <div className="flex items-center space-x-2">
              <span>&copy; {new Date().getFullYear()}</span>
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">FLOW.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
