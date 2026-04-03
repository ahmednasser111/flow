import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto py-12 px-6 border-t border-zinc-100 dark:border-zinc-900 bg-[var(--bg)] transition-colors duration-300">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        {/* Modern Brand Mark */}
        <div className="flex items-center space-x-0.5 group">
          <span className="text-sm font-bold tracking-tighter text-zinc-900 dark:text-zinc-100">
            Flow
          </span>
          <span className="text-lg font-black text-indigo-600">.</span>
        </div>

        {/* Minimal Navigation */}
        <div className="flex space-x-12">
          <Link to="/" className="text-[10px] font-bold text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase tracking-widest">Home</Link>
          <Link to="/posts" className="text-[10px] font-bold text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase tracking-widest">Feed</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase tracking-widest">GitHub</a>
        </div>

        {/* Copyright */}
        <div className="text-[10px] font-bold text-zinc-300 dark:text-zinc-800 uppercase tracking-widest">
          &copy; {currentYear} FLOW.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
