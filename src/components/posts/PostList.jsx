import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePosts } from '../../context/PostsContext';

const PostList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  
  const postsPerPage = 10;
  const { posts, loading, error, fetchPosts, deletePost } = usePosts();
  const navigate = useNavigate();

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const result = await fetchPosts(postsPerPage, (currentPage - 1) * postsPerPage, searchTerm);
        setTotalPosts(result.total);
      } catch (err) {
        console.error('Failed to load posts:', err);
      }
    };
    
    loadPosts();
  }, [currentPage, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleDelete = async (e, postId) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Delete post?')) {
      try {
        await deletePost(postId);
        setTotalPosts(prev => prev - 1);
      } catch (err) {
        console.error('Failed to delete post:', err);
      }
    }
  };

  const handleEdit = (e, postId) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/posts/${postId}/edit`);
  };

  const totalPages = Math.ceil(totalPosts / postsPerPage);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-24 transition-colors duration-300">
      {/* Search & Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 border-b border-gray-50 dark:border-gray-950 pb-16">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-white mb-4">The Feed</h1>
          <p className="text-sm font-medium text-gray-400 dark:text-gray-600">
            A quiet collection of thoughts and insights. Updated in real-time.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full sm:w-64 px-4 py-3 bg-[var(--bg-muted)] border border-transparent focus:border-zinc-200 dark:focus:border-zinc-800 rounded-lg transition-all outline-none text-sm font-medium text-zinc-900 dark:text-zinc-100 placeholder-zinc-300 dark:placeholder-zinc-700"
          />
          <Link
            to="/posts/create"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold text-sm rounded-lg hover:bg-black transition-colors text-center"
          >
            Create
          </Link>
        </div>
      </div>

      {error && <div className="p-4 bg-red-50 text-red-600 rounded-lg mb-8 text-xs font-bold uppercase tracking-widest">{error}</div>}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-64 bg-gray-50 dark:bg-gray-950 rounded-lg" />
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-48">
          <p className="text-sm font-medium text-gray-300 dark:text-gray-800 uppercase tracking-widest italic">Nothing here.</p>
        </div>
      ) : (
        <>
          <div className="grid gap-12 md:grid-cols-2">
            {posts.map((post) => (
              <Link 
                key={post.id} 
                to={`/posts/${post.id}`}
                className="group block bg-[var(--bg-card)] border border-gray-100 dark:border-gray-900 rounded-2xl p-8 hover:border-gray-200 dark:hover:border-gray-800 transition-all active:scale-[0.98] shadow-sm hover:shadow-md dark:shadow-none"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-center space-x-2 mb-6">
                    <span className="text-[10px] font-bold text-gray-300 dark:text-gray-700 tracking-widest uppercase">Post {post.id}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-100 dark:bg-gray-950"></span>
                    <span className="text-[10px] font-bold text-gray-300 dark:text-gray-700 tracking-widest uppercase">Author {post.userId}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-black dark:text-white mb-4 line-clamp-2 transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {post.title}
                  </h2>
                  <p className="text-sm font-medium text-gray-400 dark:text-gray-600 line-clamp-3 mb-8 leading-relaxed">
                    {post.body}
                  </p>

                  <div className="mt-auto pt-6 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex space-x-6">
                      <button 
                        onClick={(e) => handleEdit(e, post.id)} 
                        className="text-[10px] font-bold text-gray-400 hover:text-black dark:hover:text-white uppercase tracking-widest"
                      >
                        Edit
                      </button>
                      <button 
                         onClick={(e) => handleDelete(e, post.id)} 
                         className="text-[10px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest"
                      >
                        Drop
                      </button>
                    </div>
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Read &rarr;</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Flat Numeric Pagination Section */}
          {totalPages > 1 && (
            <div className="mt-32 flex justify-center items-center gap-12 text-[10px] font-bold uppercase tracking-widest transition-colors">
               <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="text-zinc-300 dark:text-zinc-700 hover:text-black dark:hover:text-white disabled:opacity-0 transition-colors"
                >
                  Prev
                </button>
                
                <div className="flex items-center gap-8">
                  {[...Array(totalPages)].map((_, index) => (
                    <button
                      key={index + 1}
                      onClick={() => setCurrentPage(index + 1)}
                      className={`transition-all ${
                        currentPage === index + 1
                          ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400'
                          : 'text-zinc-300 dark:text-zinc-700 hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="text-zinc-300 dark:text-zinc-700 hover:text-black dark:hover:text-white disabled:opacity-0 transition-colors"
                >
                  Next
                </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostList;
