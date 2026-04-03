import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="flex-grow flex flex-col justify-center items-center bg-[var(--bg)] transition-colors duration-500 py-24 px-6 md:py-48">
      <div className="max-w-xl w-full text-center space-y-12">
        {/* Simple Heading */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-black dark:text-white mb-2">
          Better Posts.
          <span className="block text-gray-300 dark:text-gray-800">Better Flow.</span>
        </h1>
        
        {/* Simple Paragraph */}
        <p className="text-lg font-medium text-gray-400 dark:text-gray-600 max-w-sm mx-auto leading-relaxed">
          The ultimate workspace for drafting ideas and sharing insights. Built for speed, styled for silence.
        </p>

        {/* Flat Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            to="/posts"
            className="px-8 py-3 bg-indigo-600 text-white font-semibold text-sm rounded-lg hover:bg-black transition-colors shadow-2xl shadow-indigo-100 dark:shadow-none"
          >
            Explore Feed
          </Link>
          <Link
            to="/posts/create"
            className="px-8 py-3 bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-300 font-semibold text-sm rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Create Draft
          </Link>
        </div>
      </div>

      {/* Flat Feature Grid */}
      <div className="max-w-5xl w-full mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-gray-50 dark:border-gray-900 pt-16">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-black dark:text-white uppercase tracking-widest">Instant</h3>
          <p className="text-sm font-medium text-gray-400 dark:text-gray-600 leading-relaxed">
            Ultra-fast performance with zero friction.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-black dark:text-white uppercase tracking-widest">Premium</h3>
          <p className="text-sm font-medium text-gray-400 dark:text-gray-600 leading-relaxed">
            Minimalist layouts that adapt to any screen.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold text-black dark:text-white uppercase tracking-widest">Focused</h3>
          <p className="text-sm font-medium text-gray-400 dark:text-gray-600 leading-relaxed">
            Beautiful typography for a pure reading experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
